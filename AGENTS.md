# Folio application agent guide

This guide applies when a user asks an agent to apply for jobs or update application history. It does not authorize submitting an application, sending documents, or contacting an employer by itself.

## Before applying

- Read the current local `application-history.json`. A missing file means there is no local record yet. Check any authorized pending records too. Match the employer and requisition ID or canonical posting URL before applying. Never resubmit a confirmed application to refresh history.
- For resume selection and tailoring, follow the saved preferences described in [README.md](README.md). Keep the master profile and default PDF unchanged.
- Read `profile.json` only as needed. In `workAuthorization`, `authorizedInUS` answers the U.S. work eligibility question and `requiresSponsorshipNowOrInFuture` answers the combined sponsorship question. Each value is a boolean. Missing means unanswered. Never infer one from the other, or infer present versus future timing from a combined yes. If a required question cannot be answered accurately, pause.
- Use EEO responses only for matching voluntary questions. Honor non-disclosure and never infer missing values. Exclude work authorization and EEO answers from resumes, tailoring inputs and history notes.

## When to write

**After an application.** As soon as a submission is confirmed, record it with the actual submission time. A confirmation page, receipt or application portal status can establish submission. Clicking Apply, saving a draft or seeing a timeout does not establish submission.

**When paused.** Save a promising match when user input, approval, a required answer or another blocker prevents completion. Give a short reason, a concrete next step and a factual explanation of the fit. For an uncertain outcome, pause and request verification before retrying. Do not store sensitive answers in the reason. Omit rejected search results and unrelated roles.

**Offline or delayed updates.** An attached folder may be a snapshot. If you cannot write to the user's live Folio folder, do not report a successful sync. Keep a minimal batch in authorized persistent storage if available, or return a JSON batch to the user. On a user-requested catch-up when the device is online, read the latest local file, reconcile pending events with authorized confirmations and portal records for the requested period, then merge verified events. Preserve the original event times. If a time or status cannot be verified, flag it for review. Never perform new submissions as part of a history sync.

## Record format

Each event is a JSON object. Use the same stable `id` across retries, devices and status changes, preferably an employer slug plus a requisition ID. Use a public, job-specific HTTP(S) application link without credentials, session tokens or tracking parameters. Use ISO 8601 times with a UTC offset or Z. Do not invent a time zone.

Examples below are fictional. Never import them into a real history.

```json
[
  {
    "id": "example-eng-123",
    "status": "submitted",
    "company": "Example",
    "title": "Backend Engineer",
    "url": "https://example.org/jobs/eng-123",
    "submittedAt": "2026-08-03T10:15:00-07:00"
  },
  {
    "id": "example-eng-456",
    "status": "paused",
    "company": "Example",
    "title": "Platform Engineer",
    "url": "https://example.org/jobs/eng-456",
    "pausedAt": "2026-08-03T18:30:00Z",
    "reason": "Approval needed",
    "nextStep": "Review the required relocation question.",
    "fit": "The role emphasizes Kubernetes and Python, both supported by the profile."
  }
]
```

`company`, `nextStep` and `fit` are optional. All other fields shown are required for their status. Omit unknown optional fields. Do not add extra fields. To resolve a pause, send a submitted record with the same ID and the confirmed submission time. Omit the pause-specific fields.

## Write to the local folder

Run the helper from the actual Folio folder with Python 3.10 or newer. The editor can be closed. Write a single object or a JSON array as UTF-8 to `history-inbox.json`, or supply the JSON on standard input using `-` in place of the path.

```sh
python application_history.py history-inbox.json
```

On macOS and Linux use `python3`. Use the helper instead of replacing the entire history file. It validates the batch and merges it into `application-history.json` in newest-first order. A confirmed submission supersedes its paused record. Replays do not duplicate entries, and stale pauses cannot undo a submission. A duplicate URL under different IDs or conflicting submission times requires reconciliation before retrying. If another writer holds the lock, retry when it finishes.

Verify the exit status and reread the affected IDs, statuses, links and timestamps in the local file. Report the events added or resolved and any outstanding issues. Only mark pending events synced after verification. Keep private data out of Git. The browser's Refresh button rereads the local file only. It does not contact job portals or a remote agent.

