# Folio

## Open the editor

Folio needs Python 3.10 or newer and no additional packages. Each launcher starts a local server and opens the editor in your default browser.

| System | How to start |
| --- | --- |
| Windows | Double-click **Start Folio - Windows.cmd**. |
| macOS | In Terminal, open this folder and run `sh "Start Folio - macOS.command"`. To enable double-clicking in Finder, run `chmod +x "Start Folio - macOS.command"` once. |
| Linux | In a terminal, open this folder and run `sh "Start Folio - Linux.sh"`. |

Keep the terminal open while editing. Wait for **Saved locally** before closing it. You can also run `python server.py` on Windows or `python3 server.py` on macOS and Linux. Opening `index.html` directly starts a blank draft without access to your saved profile.

## Edit a profile

- Under **Personal info**, use **Location** for a short public location and **Application address** for a full mailing address. ZIP and postal codes are text, so leading zeros are preserved.
- Each work experience and project has **Sample bullet points** for the core contributions and **Extra facts** for supporting details. Press Enter for another point or Shift + Enter for a line break. Choose **Tag skills** on each point to select existing skills or add new ones.
- **Skills** includes both skills you enter directly and new skills added while tagging. Removing a tag leaves the skill available for reuse. Renaming a skill updates its tags everywhere. Removing a skill that is in use asks for confirmation before clearing those tags.
- In **Resume settings**, drag rows up or down, use the arrow buttons, or focus a row and press Shift + Up or Down. This changes the preferred resume order. The six editor tabs stay fixed.
- Choose which header details and education fields to include. The full mailing address, GPA, and agent-selected coursework start off. City and state, LinkedIn, GitHub, personal website and phone start on. When both address choices are on, the full address appears once.
- **Preview** follows the saved order and field choices. It displays the available coursework and activities when coursework is enabled. It shows both kinds of points so you can review the source material.

## Using the folder with Dot

Attach the folder after saving. The editor does not need to be running for an agent to read the files.

- `profile.json` contains `personal`, `education`, `workExperience`, `projects` and `skills`. The `sectionOrder` array holds the preferred resume order. The `resumeSettings.header` and `resumeSettings.education` flags control optional fields. Turning a field off keeps the underlying data in the folder.
- Each job and project has `sampleBullets` and `extraFacts` arrays. Each item contains `text` and a list of `skills`. An entry’s `skills` array is the unique union of both sets of tags. The top-level list can also include skills without supporting examples.
- Older profiles upgrade automatically on launch. Existing description lines become sample bullets. Older entry-level skills with no link to a specific point appear on an empty fact for review.
- Dates use YYYY-MM. When `current` is true, the end date is open. Blank or missing fields are unknown.
- `templates/` holds optional LaTeX source files. Add them through the editor or copy them into this directory. Folio does not compile them.

The profile is stored as plain text. Review the folder before sharing it. If you want a backup, copy the folder to a private location.

## Future tailoring

The intended workflow is for an agent to use sample bullets to understand a role or project's main contributions, then find relevant supporting facts and skill tags for a job description. This should help it write specific bullets grounded in the supplied evidence. The detailed matching and writing rules are still open. The editor does not contact agents, generate resumes, or apply for jobs.
