"""Merge confirmed application events into Folio's local history. See AGENTS.md."""
import argparse
import json
import os
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit

HISTORY = Path(__file__).resolve().with_name("application-history.json")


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
        required.update({"pausedAt", "reason"})
        optional.update({"nextStep", "fit"})
    else:
        required.add("submittedAt")
    if required - record.keys() or record.keys() - required - optional:
        raise ValueError("Missing or unexpected fields. Check the format in AGENTS.md")
    if not all(isinstance(v, str) and v.strip() and v == v.strip() for v in record.values()):
        raise ValueError("All supplied fields must be nonempty strings with no outer whitespace")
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


def merge(events):
    if not isinstance(events, list):
        events = [events]
    for event in events:
        validate(event)
    lock = HISTORY.with_suffix(".lock")
    temp = HISTORY.with_suffix(".tmp")
    try:
        lock.touch(exist_ok=False)
    except FileExistsError as exc:
        raise ValueError("History is locked. Retry after the other writer finishes.") from exc
    try:
        previous = read_history()
        records = {r["id"]: r for r in previous}
        for event in events:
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
            temp.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            os.replace(temp, HISTORY)
        return result
    finally:
        lock.unlink(missing_ok=True)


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
