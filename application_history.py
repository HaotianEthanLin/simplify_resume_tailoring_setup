"""Merge confirmed application events into Folio's local history. See AGENTS.md."""
import argparse
import hashlib
import json
import os
import re
import sys
from contextlib import contextmanager
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit

HISTORY = Path(__file__).resolve().with_name("application-history.json")


class HistoryConflict(ValueError):
    """A writer is busy or the user is editing a stale pause."""


def event_time(record):
    key = "submittedAt" if record["status"] == "submitted" else "pausedAt"
    value = record.get(key)
    # Keep the wire format readable by Python 3.10 and browser Date.
    if not isinstance(value, str) or not re.fullmatch(
            r"\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d{3}(?:\d{3})?)?)?(?:Z|[+-]\d\d:\d\d)", value):
        raise ValueError(f"Provide {key} with a date, time, and UTC offset")
    try:
        return datetime.fromisoformat(value.replace("Z", "+00:00")).astimezone(timezone.utc)
    except (ValueError, OverflowError) as exc:
        raise ValueError(f"Invalid {key}. Include a time zone, e.g. 2026-08-03T19:10:00Z") from exc


def validate(record):
    if not isinstance(record, dict) or record.get("status") not in ("submitted", "paused"):
        raise ValueError("Expected an application with status submitted or paused")
    required = {"id", "title", "url", "status"}
    optional = {"company"}
    if record["status"] == "paused":
        required.add("pausedAt")
        optional.update({"reason", "nextStep", "fit"})
    else:
        required.add("submittedAt")
    if required - record.keys() or record.keys() - required - optional:
        raise ValueError("Missing or unexpected fields. Check the format in AGENTS.md")
    for key, value in record.items():
        if not isinstance(value, str) or value != value.strip() or (not value and key != "reason"):
            raise ValueError(f"Provide {key} as a trimmed string. Only reason may be empty.")
    url = record["url"]
    parts = urlsplit(url)
    if (parts.scheme not in ("https", "http") or not parts.hostname
            or parts.username is not None or "\\" in url or any(c.isspace() for c in url)):
        raise ValueError("Provide a public HTTP(S) application link without credentials")
    event_time(record)


def read_history():
    try:
        records = json.loads(HISTORY.read_bytes())
    except FileNotFoundError:
        return []
    if not isinstance(records, list):
        raise ValueError("History must be a JSON array")
    ids = set()
    for record in records:
        validate(record)
        if record["id"] in ids:
            raise ValueError("Duplicate ID in local history")
        ids.add(record["id"])
    return sorted(records, key=event_time, reverse=True)


@contextmanager
def locked_history():
    lock = HISTORY.with_suffix(".lock")
    try:
        lock.touch(exist_ok=False)
    except FileExistsError as exc:
        raise HistoryConflict("History is locked. Retry after the other writer finishes.") from exc
    try:
        yield read_history()
    finally:
        lock.unlink(missing_ok=True)


def write_json(path, data):
    temp = path.with_suffix(".tmp")
    try:
        temp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        os.replace(temp, path)
    finally:
        temp.unlink(missing_ok=True)


def dismissed_ids():
    try:
        values = json.loads(HISTORY.with_name("dismissed-pauses.json").read_bytes())
    except FileNotFoundError:
        return set()
    if not isinstance(values, list) or not all(isinstance(v, str) and re.fullmatch("[0-9a-f]{64}", v) for v in values):
        raise ValueError("Invalid dismissed-pauses.json")
    return set(values)


def fingerprint(record):
    return hashlib.sha256(record["id"].encode()).hexdigest()


def edit_pause(expected, action, submitted_at=None):
    validate(expected)
    if expected["status"] != "paused" or action not in ("submit", "dismiss"):
        raise ValueError("Only paused applications can be edited")
    with locked_history() as records:
        if expected not in records:
            raise HistoryConflict("The paused application changed. Refresh and review it again.")
        records.remove(expected)
        if action == "submit":
            submitted = {k: expected[k] for k in ("id", "title", "company", "url") if k in expected}
            submitted.update(status="submitted", submittedAt=submitted_at)
            validate(submitted)
            if event_time(submitted) > datetime.now(timezone.utc):
                raise ValueError("Submission time cannot be in the future")
            records.append(submitted)
            records.sort(key=event_time, reverse=True)
        else:
            # Block replay of a dismissed pause without retaining the job details.
            dismissed = dismissed_ids()
            dismissed.add(fingerprint(expected))
            write_json(HISTORY.with_name("dismissed-pauses.json"), sorted(dismissed))
        write_json(HISTORY, records)
        return records


def merge(events):
    if not isinstance(events, list):
        events = [events]
    for event in events:
        validate(event)
    with locked_history() as previous:
        dismissed = dismissed_ids()
        records = {r["id"]: r for r in previous}
        for event in events:
            if event["status"] == "paused" and fingerprint(event) in dismissed:
                continue
            key = event["id"]
            old = records.get(key)
            if old:
                # A delayed offline update must never undo a confirmed submission.
                if old["status"] == "submitted":
                    if event["status"] == "submitted" and event_time(old) != event_time(event):
                        raise ValueError(f"Conflicting submission times for {key}. Verify before merging.")
                    continue
                if event["status"] == "paused" and event_time(event) < event_time(old):
                    continue
            records[key] = event
        if len({r["url"] for r in records.values()}) != len(records):
            raise ValueError("One URL has multiple IDs. Check for a duplicate before merging.")
        result = sorted(records.values(), key=event_time, reverse=True)
        if result != previous or not HISTORY.exists():
            write_json(HISTORY, result)
        return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("batch", help="JSON file with one event or a list of events, or - for stdin")
    args = parser.parse_args()
    try:
        raw = sys.stdin.buffer.read() if args.batch == "-" else Path(args.batch).read_bytes()
        records = merge(json.loads(raw))
        submitted = sum(r["status"] == "submitted" for r in records)
        print(f"Local history now contains {submitted} submitted and {len(records) - submitted} paused.")
    except (OSError, ValueError) as error:
        parser.exit(1, f"History update failed. {error}\n")


if __name__ == "__main__":
    main()
