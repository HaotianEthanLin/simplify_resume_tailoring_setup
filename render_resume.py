"""Typeset selected profile content. No job matching, uploads, or changes to profile.json."""
import argparse
import json
import re
from pathlib import Path
from urllib.parse import urlsplit

from server import PROFILE, ROOT, TEMPLATES, template_name

ESCAPES = {
    "\\": r"\textbackslash{}", "{": r"\{", "}": r"\}", "&": r"\&",
    "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
    "~": r"\textasciitilde{}", "^": r"\textasciicircum{}",
    "\u2011": "-", "\u2013": "--", "\u2014": "---", "\u00a0": " ",
}


def tex(value):
    return "".join(ESCAPES.get(c, c) for c in " ".join(value.split()))


def link(value):
    value = value.strip()
    if not value:
        return ""
    url = value if "://" in value else "https://" + value
    parsed = urlsplit(url)
    if (parsed.scheme not in ("http", "https") or not parsed.netloc
            or re.search(r"[\\{}\s^]", url)):
        raise ValueError("Expected an HTTP(S) link without spaces or TeX commands")
    label = re.sub(r"^https?://(www\.)?", "", url).rstrip("/")
    return r"\href{" + tex(url) + "}{" + tex(label) + "}"


def date_range(item):
    def month(date):
        if not date:
            return ""
        year, number = date.split("-")
        months = "Jan. Feb. Mar. Apr. May Jun. Jul. Aug. Sep. Oct. Nov. Dec.".split()
        if not re.fullmatch(r"\d{4}", year) or not 1 <= int(number) <= 12:
            raise ValueError("Expected YYYY-MM")
        return months[int(number) - 1] + " " + year

    start = month(item.get("startDate"))
    end = "Present" if item.get("current") else month(item.get("endDate"))
    return r" \textendash{} ".join(dict.fromkeys(filter(None, (start, end))))


def contact(person, flags):
    city = ", ".join(filter(None, (person.get("city"), person.get("state"))))
    full = ", ".join(person[k] for k in ("addressLine1", "addressLine2", "city", "state",
                                          "postalCode", "country") if person.get(k))
    location = full if flags["fullAddress"] and full else ""
    if not location and flags["cityState"]:
        location = city or person.get("location", "")
    contacts = [tex(person.get("email", "")), tex(location)]
    if flags["phone"]:
        contacts.append(tex(person.get("phone", "")))
    links = [link(person.get(k, "")) for k in ("website", "linkedIn", "github") if flags[k]]
    yield r"\begingroup\centering"
    yield r"\ResumeName{" + tex(person["fullName"]) + "}"
    for values in (contacts, links):
        line = r"\ContactSep{} ".join(filter(None, values))
        if line:
            yield r"\ContactLine{" + line + "}"
    yield r"\par\endgroup"


def section_lines(key, data):
    if key == "skills":
        groups = data.get("skillGroups")
        if groups is None:
            if data["skills"]:
                yield tex(", ".join(data["skills"])) + r"\par"
        else:
            for label, skills in groups.items():
                if skills:
                    yield r"\SkillLine{" + tex(label) + "}{" + tex(", ".join(skills)) + "}"
        return
    for item in data[key]:
        dates = date_range(item)
        if key == "education":
            prefs = data["resumeSettings"]["education"]
            degree = " in ".join(filter(None, (item.get("degree"), item.get("fieldOfStudy"))))
            suffix = ", " + degree if degree else ""
            if prefs["gpa"] and item.get("gpa"):
                suffix += ", GPA " + item["gpa"]
            yield r"\School{" + tex(item["institution"]) + "}{" + tex(suffix) + "}{" + dates + "}"
            if prefs["coursework"] and item.get("selectedCoursework"):
                yield "Coursework: " + tex(", ".join(item["selectedCoursework"])) + r"\par"
            yield r"\smallskip"
            continue
        work = key == "workExperience"
        title = item.get("company" if work else "name", "")
        role = item.get("title" if work else "role", "")
        yield r"\EntryTitle{" + tex(title) + "}{" + dates + "}"
        if role or item.get("location"):
            yield r"\EntryRole{" + tex(role) + "}{" + tex(item.get("location", "")) + "}"
        # Selection happens upstream. Never print raw facts or internal skill tags.
        bullets = item.get("selectedBullets")
        if bullets is None:
            bullets = [point["text"] for point in item["sampleBullets"]]
        bullets = [tex(text) for text in bullets if text.strip()]
        if bullets:
            yield r"\begin{highlights}"
            for text in bullets:
                yield r"\item " + text
            yield r"\end{highlights}"
        yield r"\smallskip"


def render(data):
    prefs = data["resumeSettings"]
    name = prefs["template"]
    if not template_name(name) or (TEMPLATES / name).is_symlink():
        raise ValueError("Invalid template filename")
    source = (TEMPLATES / name).read_text(encoding="utf-8")
    if any(source.count(marker) != 1 for marker in ("% FOLIO:METADATA", "% FOLIO:BODY")):
        raise ValueError("Expected a Folio template with metadata and body markers")
    person = data["personal"]
    author = tex(person.get("fullName", ""))
    if not author:
        raise ValueError("Enter your full name before rendering")
    meta = r"\hypersetup{pdfauthor={" + author + "},pdftitle={" + author + " Resume}}"
    headings = {"education": "Education", "skills": "Skills",
                "workExperience": "Work Experience", "projects": "Projects"}
    body = list(contact(person, prefs["header"]))
    for key in data["sectionOrder"]:
        if key == "personal":
            continue  # The contact header always leads the page.
        lines = list(section_lines(key, data))
        if lines:
            body.extend([r"\section{" + headings[key] + "}", *lines])
    return source.replace("% FOLIO:METADATA", meta).replace("% FOLIO:BODY", "\n".join(body))


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--profile", type=Path, default=PROFILE, help="Profile or selected working copy")
    cli.add_argument("--out", type=Path, default=ROOT / "generated" / "resume.tex")
    args = cli.parse_args()
    if args.out.suffix.lower() != ".tex" or args.out.resolve().is_relative_to(TEMPLATES.resolve()):
        cli.error("Write to a .tex file outside templates/")
    content = render(json.loads(args.profile.read_bytes()))
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(content, encoding="utf-8")
    print(args.out)
