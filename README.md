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

- Choose a **Template** in the landscape banner. Charter is included. The picker lists the .tex files in `templates/` and saves the filename in `resumeSettings.template`. To add another layout, adapt a copy of Charter under a new filename, then reload Folio.
- Open **Default resume** to upload, view or update a PDF up to 10 MB. Folio keeps one local copy as `default-resume.pdf`. Editing your profile or changing templates leaves this file unchanged. Check the PDF itself before sharing it.
- Under **Personal info**, use **Location** for a short public location and **Application address** for a full mailing address. ZIP and postal codes are text, so leading zeros are preserved.
- **Work authorization** records U.S. work eligibility and the need for sponsorship now or in the future separately. Both start unanswered. Answers are stored in `profile.json` under `workAuthorization` and are excluded from Preview and rendered resumes.
- **EEO information** is optional. Choose **Prefer not to disclose** for individual questions or **Decline all** for the whole section. **Unanswered** clears a saved response. Answers are stored in plain text under `eeo` in `profile.json` and are visible if you share the file. Folio excludes them from Preview and generated resumes.
- Each work experience and project has **Sample bullet points** for the core contributions and **Extra facts** for supporting details. Press Enter for another point or Shift + Enter for a line break. Choose **Tag skills** on each point to select existing skills or add new ones.
- **Skills** includes both skills you enter directly and new skills added while tagging. Removing a tag leaves the skill available for reuse. Renaming a skill updates its tags everywhere. Removing a skill that is in use asks for confirmation before clearing those tags.
- In **Resume settings**, drag rows up or down, use the arrow buttons, or focus a row and press Shift + Up or Down. This changes the preferred resume order. The seven editor tabs stay fixed.
- Choose which header details and education fields to include. The full mailing address, GPA, and agent-selected coursework start off. City and state, LinkedIn, GitHub, personal website and phone start on. When both address choices are on, the full address appears once.
- **Preview** follows the saved order and field choices. It displays the available coursework and activities when coursework is enabled. It shows both kinds of points so you can review the source material.

## Application history

Open **Application history** to see confirmed submissions and promising roles paused for your input. Use **Open** to visit a posting. Times appear in your browser's local time zone, newest first. The page reads `application-history.json` on opening, on focus and every 15 seconds while visible. **Refresh** checks the local file immediately.

The history starts empty and is separate from your resume. Your agent can update it after each application, or reconcile recent applications when you request a catch-up and the device is accessible. See [AGENTS.md](AGENTS.md) for the file format, confirmation rules and merge command. A remote agent needs access to the live folder to write back. Sharing a snapshot alone does not connect the agent to your device. The history and local inbox files are Git-ignored but visible if you share the entire folder.

## Using the folder with Dot

Attach the folder after saving. The editor does not need to be running for an agent to read the files. Include the local `profile.json` and `default-resume.pdf` explicitly if your file-sharing tool skips Git-ignored files.

**Choosing a resume.** Strongly prefer the existing PDF named by `resumeSettings.defaultResume.file` when the job has few meaningful keywords (`preferForFewKeywords`) or the requirements are broad (`preferForBroadRoles`). Use it unchanged when the corresponding flag is true and the PDF is available and current. If it is missing or unsuitable, flag that to the user. For specific requirements, use the selected template and draw on relevant evidence. Folio records these preferences for the agent. It does not submit applications.

- `profile.json` contains `personal`, `education`, `workExperience`, `projects` and `skills`. The `sectionOrder` array holds the preferred resume order. The `resumeSettings.header` and `resumeSettings.education` flags control optional fields. Turning a field off keeps the underlying data in the folder.
- Use `eeo` only for matching voluntary application questions. Leave unanswered fields blank, honor explicit non-disclosure choices, and never infer answers from other profile data. Exclude this section from resume tailoring and working copies.
- Each job and project has `sampleBullets` and `extraFacts` arrays. Each item contains `text` and a list of `skills`. An entry’s `skills` array is the unique union of both sets of tags. The top-level list can also include skills without supporting examples.
- Older profiles upgrade automatically on launch. Existing description lines become sample bullets. Older entry-level skills with no link to a specific point appear on an empty fact for review.
- Dates use YYYY-MM. When `current` is true, the end date is open. Blank or missing fields are unknown.
- `templates/Charter.tex` keeps the original US Letter format, Charter type, ruled headings, compact lists and aligned dates. It uses a single text flow with selectable links. The template contains no candidate history or contact details.

The profile is stored as plain text. Review the folder before sharing it. If you want a backup, copy the folder to a private location.

## Render a selected resume

Use a working copy of the profile for each job. Keep the master profile and default PDF intact. The renderer formats the supplied content and does no job matching.

1. In a copy such as `generated/selected.json`, keep the relevant jobs, projects and skills. Add a `selectedBullets` array of plain strings to each job or project. If omitted, all its nonempty sample bullets print. Extra facts and skill tags stay out of the document.
2. Optionally add a top-level `skillGroups` object mapping group labels to lists of skills. Otherwise the renderer uses the flat skills list. Set an education entry's `selectedCoursework` to an array of course names if coursework is enabled. The header always comes first. The remaining sections follow `sectionOrder` and the header and education flags apply.
3. Run the commands below from this folder. Use `python3` on macOS or Linux. Only PDF compilation needs a TeX installation. Omitting `--profile` renders the whole profile for inspection, which can exceed one page.

```sh
python render_resume.py --profile generated/selected.json
tectonic --untrusted generated/resume.tex
```

The result is `generated/resume.pdf`. Tectonic uses XCharter. A pdfLaTeX branch uses Charter and Unicode glyph maps. Custom templates must keep both Folio markers and the LaTeX commands used by the renderer. Compile only trusted templates.

Check page count, line breaks, contact links, and extracted text before use. If the target is one page, shorten the selected content rather than shrinking the type. The `generated/` folder, default PDF and profile are excluded from Git but remain visible when you share the full folder.

## Future tailoring

Use sample bullets to understand a role or project's main contributions, then find relevant supporting facts and skill tags for a job description. Write specific bullets grounded in that evidence. Detailed matching and writing rules are still open.
