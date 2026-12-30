"""Local-only Folio editor. Run with Python 3.10 or newer."""
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
import threading
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from application_history import HistoryConflict, edit_pause, read_history

ROOT = Path(__file__).resolve().parent
PROFILE = ROOT / "profile.json"
TEMPLATES = ROOT / "templates"
DEFAULT_PDF = ROOT / "default-resume.pdf"
PDF_LIMIT = 10 * 1024 * 1024
LOCK = threading.Lock()
SECTIONS = ["personal", "education", "workExperience", "projects", "skills"]
DEFAULT_SETTINGS = {
    "template": "Charter.tex",
    "defaultResume": {"file": DEFAULT_PDF.name, "preferForBroadRoles": True, "preferForFewKeywords": True},
    "header": {"fullAddress": False, "cityState": True, "linkedIn": True,
               "github": True, "website": True, "phone": True},
    "education": {"gpa": False, "coursework": False},
}
ASSETS = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/index.html": ("index.html", "text/html; charset=utf-8"),
    "/styles.css": ("styles.css", "text/css"),
    "/app.js": ("app.js", "text/javascript; charset=utf-8"),
    "/folio.svg": ("folio.svg", "image/svg+xml"),
    "/landscape.svg": ("landscape.svg", "image/svg+xml"),
}


def version(data):
    return '"' + hashlib.sha256(data).hexdigest() + '"'


def migrate_profile(data):
    """Keep existing profile data when upgrading earlier Folio files."""
    def split(value):
        return [s.strip() for s in re.split(r"[,\r\n]", value) if s.strip()]

    data.setdefault("sectionOrder", SECTIONS.copy())
    skills = data.setdefault("skills", [])
    legacy = data["personal"].pop("skills", "")
    if legacy:
        skills.extend(split(legacy))
    prefs = data.setdefault("resumeSettings", {})
    for key, default in DEFAULT_SETTINGS.items():
        prefs.setdefault(key, default)
    names = {s.lower(): s for s in skills}

    def register(name):
        if name.lower() not in names:
            names[name.lower()] = name
            skills.append(name)
        return names[name.lower()]

    for key, field in (("workExperience", "achievements"), ("projects", "description")):
        for entry in data[key]:
            bullets = entry.setdefault("sampleBullets", [])
            facts = entry.setdefault("extraFacts", [])
            for line in entry.pop(field, "").splitlines():
                if line.strip():
                    bullets.append({"text": line.strip(), "skills": []})
            previous = entry.get("skills", [])
            if isinstance(previous, str):
                previous = split(previous)
            used = set()
            for point in bullets + facts:
                point["skills"] = list(dict.fromkeys(register(s) for s in point["skills"]))
                used.update(point["skills"])
            # Don't guess which older skills belong to a particular sentence.
            unassigned = [s for s in dict.fromkeys(map(register, previous)) if s not in used]
            if unassigned:
                facts.append({"text": "", "skills": unassigned})
            entry["skills"] = list(dict.fromkeys(s for point in bullets + facts for s in point["skills"]))
    return data


def template_name(name):
    return (isinstance(name, str) and name.lower().endswith(".tex")
            and not re.search(r'[\\/:*?"<>|\x00-\x1f]', name) and not name.startswith("."))


def valid_profile(data):
    def skill_list(values):
        return isinstance(values, list) and all(isinstance(v, str) and v.strip() for v in values)

    def record(item):
        return isinstance(item, dict) and all(isinstance(v, (str, bool)) for v in item.values())

    if not isinstance(data, dict) or not record(data.get("personal")) or "skills" in data["personal"]:
        return False
    if "eeo" in data and (not isinstance(data["eeo"], dict)
                          or not all(isinstance(v, str) for v in data["eeo"].values())):
        return False
    auth = data.get("workAuthorization", {})
    if not isinstance(auth, dict) or not all(isinstance(v, bool) for v in auth.values()):
        return False
    order = data.get("sectionOrder")
    if not isinstance(order, list) or len(order) != len(SECTIONS) or not all(k in order for k in SECTIONS):
        return False
    prefs = data.get("resumeSettings")
    if not isinstance(prefs, dict):
        return False
    if not template_name(prefs.get("template")):
        return False
    policy = prefs.get("defaultResume")
    if not isinstance(policy, dict) or policy.get("file") != DEFAULT_PDF.name:
        return False
    for group in ("header", "education", "defaultResume"):
        flags = [k for k, v in DEFAULT_SETTINGS[group].items() if isinstance(v, bool)]
        if not isinstance(prefs.get(group), dict) or not all(isinstance(prefs[group].get(k), bool) for k in flags):
            return False
    if not skill_list(data.get("skills")) or not isinstance(data.get("education"), list):
        return False
    if not all(map(record, data["education"])):
        return False
    library = set(data["skills"])
    for key in ("workExperience", "projects"):
        if not isinstance(data.get(key), list):
            return False
        for entry in data[key]:
            if not isinstance(entry, dict) or not skill_list(entry.get("skills")):
                return False
            if not record({k: v for k, v in entry.items() if k not in ("skills", "sampleBullets", "extraFacts")}):
                return False
            used = set()
            for kind in ("sampleBullets", "extraFacts"):
                if not isinstance(entry.get(kind), list):
                    return False
                for point in entry[kind]:
                    if not isinstance(point, dict) or not isinstance(point.get("text"), str) or not skill_list(point.get("skills")):
                        return False
                    used.update(point["skills"])
            if not used <= library or used != set(entry["skills"]) or len(used) != len(entry["skills"]):
                return False
    return True


def save_profile(data, etag):
    profile = json.loads(data)
    if not valid_profile(profile):
        raise ValueError("Invalid profile")
    encoded = (json.dumps(profile, ensure_ascii=False, indent=2) + "\n").encode()
    with LOCK:
        if version(PROFILE.read_bytes()) != etag:
            return None
        atomic_write(PROFILE, encoded)
    return version(encoded)


def atomic_write(target, data):
    # Replace on the same volume, keeping the previous file intact on failure.
    with tempfile.NamedTemporaryFile(dir=ROOT, delete=False) as tmp:
        path = Path(tmp.name)
    try:
        path.write_bytes(data)
        os.replace(path, target)
    finally:
        path.unlink(missing_ok=True)


def prepare_profile():
    if not PROFILE.exists():
        blank = {"personal": {}, "education": [], "workExperience": [], "projects": []}
        with PROFILE.open("x", encoding="utf-8") as file:
            json.dump(migrate_profile(blank), file, indent=2)
    original = PROFILE.read_bytes()
    data = json.loads(original)
    if valid_profile(data):
        return
    upgraded = migrate_profile(data)
    if not save_profile(json.dumps(upgraded), version(original)):
        raise ValueError("Profile changed during migration")


def resume_info():
    if not DEFAULT_PDF.is_file():
        return None
    stat = DEFAULT_PDF.stat()
    return {"size": stat.st_size, "updated": int(stat.st_mtime * 1000),
            "etag": version(DEFAULT_PDF.read_bytes())}


def save_resume(data, etag):
    # Basic PDF structure checks. Never execute an upload or use its client filename.
    trailer = re.search(rb"startxref\s+(\d+)\s+%%EOF\s*\Z", data[-2048:])
    if not re.match(rb"%PDF-\d\.\d", data) or not trailer:
        raise ValueError("Invalid PDF")
    offset = int(trailer[1])
    if not re.match(rb"(?:xref\b|\d+\s+\d+\s+obj\b)", data[offset:offset + 64]):
        raise ValueError("Invalid cross-reference")
    with LOCK:
        current = resume_info()
        if etag != (current["etag"] if current else '"missing"'):
            return None
        atomic_write(DEFAULT_PDF, data)
        return resume_info()


class Editor(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def reply(self, status, body=b"", mime="application/json", etag=None):
        self.send_response(status)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        if etag:
            self.send_header("ETag", etag)
        self.end_headers()
        self.wfile.write(body)

    def allowed(self, write=False):
        host = "127.0.0.1:" + str(self.server.server_port)
        return (self.headers.get("Host") == host
                and self.headers.get("Sec-Fetch-Site", "none") in ("same-origin", "none")
                and (not write or (self.headers.get("Origin") == "http://" + host
                                    and self.headers.get_content_type() ==
                                    ("application/pdf" if self.path == "/api/resume" else "application/json"))))

    def do_GET(self):
        if not self.allowed():
            return self.reply(403)
        try:
            if self.path in ASSETS:
                name, mime = ASSETS[self.path]
                return self.reply(200, (ROOT / name).read_bytes(), mime)
            if self.path == "/api/profile":
                data = PROFILE.read_bytes()
                return self.reply(200, data, etag=version(data))
            if self.path == "/api/application-history":
                try:
                    history = read_history()
                except ValueError:
                    return self.reply(422)
                return self.reply(200, json.dumps(history).encode())
            if self.path == "/api/resources":
                names = sorted(p.name for p in TEMPLATES.iterdir()
                               if p.is_file() and not p.is_symlink() and template_name(p.name))
                return self.reply(200, json.dumps({"templates": names, "resume": resume_info()}).encode())
            if self.path == "/api/resume" and DEFAULT_PDF.is_file():
                return self.reply(200, DEFAULT_PDF.read_bytes(), "application/pdf")
            self.reply(404)
        except OSError:
            self.reply(500)

    def do_POST(self):
        if not self.allowed(write=True):
            return self.reply(403)
        try:
            size = int(self.headers.get("Content-Length", "0"))
            limit = PDF_LIMIT if self.path == "/api/resume" else 4 * 1024 * 1024
            if not 0 < size <= limit:
                return self.reply(413)
            data = self.rfile.read(size)
            if len(data) != size:
                return self.reply(400)
            if self.path == "/api/profile":
                tag = save_profile(data, self.headers.get("If-Match"))
                return self.reply(204, etag=tag) if tag else self.reply(409)
            if self.path == "/api/application-history":
                change = json.loads(data)
                try:
                    history = edit_pause(change["record"], change["action"], change.get("submittedAt"))
                except HistoryConflict:
                    return self.reply(409)
                return self.reply(200, json.dumps(history).encode())
            if self.path == "/api/resume":
                info = save_resume(data, self.headers.get("If-Match"))
                return self.reply(200, json.dumps(info).encode()) if info else self.reply(409)
            if self.path == "/api/folder":
                if os.name == "nt":
                    os.startfile(ROOT)
                else:
                    opener = "open" if sys.platform == "darwin" else "xdg-open"
                    if subprocess.run([opener, str(ROOT)]).returncode:
                        return self.reply(500)
                return self.reply(204)
            self.reply(404)
        except FileExistsError:
            self.reply(409)
        except (ValueError, KeyError, TypeError):
            self.reply(400)
        except OSError:
            self.reply(500)


if __name__ == "__main__":
    TEMPLATES.mkdir(exist_ok=True)
    try:
        prepare_profile()
    except (KeyError, TypeError, ValueError, AttributeError) as error:
        sys.exit(f"Check profile.json before opening Folio. {error}")
    with ThreadingHTTPServer(("127.0.0.1", 0), Editor) as server:
        url = f"http://127.0.0.1:{server.server_port}/"
        print(f"Folio is running at {url}", flush=True)
        print("Keep this window open while editing. Press Ctrl+C to stop.")
        if "--no-browser" not in sys.argv:
            webbrowser.open(url)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
