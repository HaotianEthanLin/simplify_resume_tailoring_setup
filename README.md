# Folio

Folio is a local resume editor and a workspace for job applications. Save your experience once, including the details that never fit on a single resume. A personal agent can use that evidence to choose your default PDF or write a tailored one-page resume, apply within your instructions and keep track of submitted and paused applications.

**Folio runs locally.** You control the profile, template, default PDF and application history. Your agent handles job searches and any authorized submissions. Keep your search criteria and automation rules in the agent’s private cloud workspace. Folio has no background application service or built-in cloud sync.

[Open the editor](#open-the-editor) · [Set up an agent](#quick-setup-with-a-personal-agent) · [Track applications](#application-history) · [Render a resume](#render-a-selected-resume) · [Agent instructions](AGENTS.md)

## Open the editor

The editor needs Python 3.10 or newer and no additional packages. Each launcher starts a local server and opens the editor in your default browser.

| System | How to start |
| --- | --- |
| Windows | Double-click **Start Folio - Windows.cmd**. |
| macOS | In Terminal, open this folder and run `sh "Start Folio - macOS.command"`. To enable double-clicking in Finder, run `chmod +x "Start Folio - macOS.command"` once. |
| Linux | In a terminal, open this folder and run `sh "Start Folio - Linux.sh"`. |

Keep the terminal open while editing. Wait for **Saved locally** before closing it. You can also run `python server.py` on Windows or `python3 server.py` on macOS and Linux. Opening `index.html` directly starts a blank draft without access to your saved profile.

## Edit a profile

Use the banner and the first six tabs to prepare your material. The seventh tab shows [application history](#application-history). Wait for **Saved locally** before sharing an updated profile.

- Choose a **Template** in the landscape banner. Charter is included. The picker lists the .tex files in `templates/` and saves the filename in `resumeSettings.template`. To add another layout, adapt a copy of Charter under a new filename, then reload Folio.
- Open **Default resume** to upload, view or update a PDF up to 10 MB. Folio keeps one local copy as `default-resume.pdf`. Editing your profile or changing templates leaves this file unchanged. Check the PDF itself before sharing it.
- Under **Personal info**, use **Location** for a short public location and **Application address** for a full mailing address. ZIP and postal codes are text, so leading zeros are preserved.
- **Work authorization** records U.S. work eligibility and the need for sponsorship now or in the future separately. Both start unanswered. Answers are stored in `profile.json` under `workAuthorization` and are excluded from Preview and rendered resumes.
- **EEO information** is optional. Choose **Prefer not to disclose** for individual questions or **Decline all** for the whole section. **Unanswered** clears a saved response. Answers are stored in plain text under `eeo` in `profile.json` and are visible if you share the file. Folio excludes them from Preview and generated resumes.
- LGBTQ+ identification, sexual orientation and pronouns are independent questions. Choose **Self-describe…** for sexual orientation or pronouns to enter your own wording.
- In **Education**, enter each school, degree, field of study, location and dates. Add GPA, honors, coursework and activities where applicable. Mark an ongoing degree accurately.
- In **Work experience** and **Projects**, enter the organization or project, role and dates. Each entry has **Sample bullet points** for the core contributions and **Extra facts** for supporting details. Press Enter for another point or Shift + Enter for a line break. Choose **Tag skills** on each point to select existing skills or add new ones.
- **Skills** includes both skills you enter directly and new skills added while tagging. Removing a tag leaves the skill available for reuse. Renaming a skill updates its tags everywhere. Removing a skill that is in use asks for confirmation before clearing those tags.
- In **Resume settings**, drag rows up or down, use the arrow buttons, or focus a row and press Shift + Up or Down. This changes the preferred resume order. The seven editor tabs stay fixed.
- Choose which header details and education fields to include. The full mailing address, GPA, and agent-selected coursework start off. City and state, LinkedIn, GitHub, personal website and phone start on. When both address choices are on, the full address appears once.
- **Preview** follows the saved order and field choices. It displays the available coursework and activities when coursework is enabled. It shows both kinds of points so you can review the source material. The compiled PDF determines the final layout.

## Quick setup with a personal agent

### 1. Choose what to share

Start by giving the agent [AGENTS.md](AGENTS.md) and this README. It can walk you through the editor before seeing your personal data. Once saved, the editor can close. Choose the smallest set of additional files needed for the task.

| Task | Access to provide |
| --- | --- |
| Draft a tailored resume | A job description and a reviewed copy of `profile.json` with `eeo`, `workAuthorization` and unused personal details removed. Preserve your resume settings. |
| Generate the PDF | Add `render_resume.py`, `server.py`, `application_history.py` and the selected `templates/*.tex` file in its original directory. The agent needs Python and a TeX compiler. Give it a private output directory. |
| Use the default resume | Include `default-resume.pdf` after reviewing the actual PDF. |
| Apply and track results | Allow access to current history and pending records for duplicate checks. Provide required application answers only as needed. For local updates, allow the history helper to run in the live folder or use the [offline handoff](#application-history). |

**Review shared files first.** The master profile is plain text. Hiding a field in Resume settings leaves its value in the file. Git ignores `profile.json`, `default-resume.pdf`, `generated/`, history and inbox files. Some tools skip them, while uploading an entire folder can expose all of them. Check what arrived. Leave out `.git/`, credentials, backups and unrelated drafts. Keep a private backup of your local folder.

### 2. Start a private workspace

These are suggested workflows. Check the tools and permissions available in your account. An attachment is a snapshot. Refresh it after edits and test local access separately.

| Agent | First steps |
| --- | --- |
| **ChatGPT Dot** | Open [Dots](https://chatgpt.com/dots) on desktop, select your Dot and use **+** to attach the reviewed files. Give it the prompt below. For live write-back, review **Computers → Your computer** on the Dot’s profile and keep the desktop app running during access. [OpenAI setup guide](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) |
| **Meta Muse** | Open [Muse](https://muse.ai/), start a dedicated job-search conversation and give it the approved materials and prompt. Ask Muse to verify which files persist in its cloud workspace and whether it can compile a PDF. [Meta Muse overview](https://ai.meta.com/muse/) |
| **Claude Cowork** | In Claude Desktop, create a Cowork project, add the approved files and reference AGENTS.md in project instructions. Send the setup prompt in the first conversation. Use a desktop session for local file access. [Anthropic setup guide](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork) |
| **Manus** | Start a task with the prompt and approved files in Cloud Computer where available. For local work, use Manus Studio with a dedicated folder. Check the dry run before setting up a schedule. [Manus guide](https://help.manus.im/en/articles/17190150-what-is-new-in-manus-2-0) |
| **Gemini Gems** | In [Gemini](https://gemini.google.com/), choose **Gems → New Gem**, add the drafting rules from AGENTS.md as instructions, add supported files under **Knowledge** and save. Request selected JSON in chat and [render it locally](#render-a-selected-resume). [Google setup guide](https://support.google.com/gemini/answer/15146780?co=GENIE.Platform%3DDesktop-0&hl=en) |

### 3. Copy this first message

> Read AGENTS.md and README.md. Start in setup mode. Tell me which files you can read, what persists across sessions, and whether you have live local access or a snapshot. Walk me through all seven Folio tabs and help me fill gaps without inventing facts.
>
> Ask me about target titles, level, region, remote work, expected pay and minimum, job sources, exclusions, application method, approval limits, schedule, volume, reporting and when to pause. Summarize my answers for confirmation. Remember the agreed rules only in your private cloud instructions or memory. Never save them in the local project. Tell me if you cannot retain them.
>
> Run a single dry run on a posting I provide. Explain the match, choose a resume, show the checked one-page PDF if tailoring or label the output as a draft, and flag any missing answers. Show how you would record the outcome without changing real history. Do not contact employers, upload to job sites, schedule applications or submit anything during setup.

### 4. Verify before enabling automation

Start a fresh session and ask the agent to recall your rules, including the salary floor and submission limits. If it cannot, supply the brief again or configure private cloud instructions for that task. Check that it can access the latest profile and distinguish previous submissions from paused roles. Test history updates in a disposable folder. Once satisfied, explicitly authorize the desired actions and limits. You can also keep the workflow draft-only.

## Application history

**Submitted** and **Paused** each show 20 roles per page, newest first. When more than 20 roles match, use **Previous** and **Next** at the bottom of the list. Each tab remembers its page while you switch between them. Changing a filter returns both tabs to page one.

Use the search bar to match part of a company name or role title, or the beginning of a job link such as `jobs.example.org/engineering`. You can paste a full link too. Search ignores capitalization and the leading `http://` or `https://` in links.

Choose **All time** or the last **1, 3 or 7 days** (rolling 24, 72 or 168 hours). Search and time filters apply together across both tabs. The counts show matching applications. **Clear filters** restores the full history. Submitted uses the submission time and Paused uses the pause time, even for records synced later.

In **Paused**, the **Pause reason** column shows the agent's optional `reason`. It stays blank when the agent omits the field or supplies an empty string. A separate **Notes** column appears when the agent provides a next step or an explanation of fit.

Choose **Edit** on a paused role to update your local history. **Mark as submitted** records a submission you already completed. Check the local date and time, which default to now. Folio moves the role to Submitted and removes all pause details. **Dismiss** followed by **Delete permanently** removes the record. Folio keeps only a fingerprint of the dismissed ID in the Git-ignored `dismissed-pauses.json` to prevent a later sync from restoring that pause. **Cancel** or Escape closes the dialog without changes. None of these actions contacts the employer.

Open **Application history** to see confirmed submissions and promising roles paused for your input. Use **Open** to visit a posting. Times appear in your browser's local time zone, newest first. The page reads `application-history.json` on opening, on focus and every 15 seconds while visible. **Refresh** checks the local file immediately.

The history starts empty and is separate from your resume. Your agent can update it after each application, or reconcile recent applications when you request a catch-up and the device is accessible. See [AGENTS.md](AGENTS.md) for the file format, confirmation rules and merge command. A remote agent needs access to the live folder to write back. Sharing a snapshot alone does not connect the agent to your device. The history and local inbox files are Git-ignored but visible if you share the entire folder.

If the agent cannot reach the live folder, ask it for a JSON batch of verified events. Save the batch as UTF-8 in `history-inbox.json` in this folder and run the following command here. Use `python3` on macOS or Linux.

```sh
python application_history.py history-inbox.json
```

Check the command result and verify the affected records with **Refresh**. Keep the same event ID when a paused application becomes a confirmed submission. Refresh only rereads the local history. For a catch-up, ask the agent to reconcile a specific time period without submitting any new applications.

## How the agent chooses a resume

Strongly prefer the existing PDF named by `resumeSettings.defaultResume.file` when the job has few meaningful keywords (`preferForFewKeywords`) or the requirements are broad (`preferForBroadRoles`). Use it unchanged when the corresponding flag is true and the PDF is available and current. If it is missing or unsuitable, flag that to the user. For specific requirements, use the selected template and draw on relevant evidence. Follow [the writing and page checks](AGENTS.md#5-write-a-convincing-tailored-resume).

Use sample bullets to explain the core work and extra facts to substantiate the details. Show what the candidate did, how and with what result. Use verified metrics where available and concrete outcomes elsewhere. When the strongest matches leave space, add another substantive contribution or project that demonstrates broader ability. Every tailored PDF should fill **exactly one readable page**.

### Profile reference

- `profile.json` contains `personal`, `education`, `workExperience`, `projects` and `skills`. The `sectionOrder` array holds the preferred resume order. The `resumeSettings.header` and `resumeSettings.education` flags control optional fields. Turning a field off keeps the underlying data in the folder.
- Use `workAuthorization.authorizedInUS` and `workAuthorization.requiresSponsorshipNowOrInFuture` only for the corresponding questions. A combined sponsorship answer may leave timing unclear. Ask if necessary.
- Use `eeo` only for matching voluntary application questions. Leave unanswered fields blank, honor explicit non-disclosure choices, and never infer answers from other profile data. Exclude this section from resume tailoring and working copies.
- Each job and project has `sampleBullets` and `extraFacts` arrays. Each item contains `text` and a list of `skills`. An entry’s `skills` array is the unique union of both sets of tags. The top-level list can also include skills without supporting examples.
- Older profiles upgrade automatically on launch. Existing description lines become sample bullets. Older entry-level skills with no link to a specific point appear on an empty fact for review.
- Dates use YYYY-MM. When `current` is true, the end date is open. Blank or missing fields are unknown.
- `templates/Charter.tex` keeps the original US Letter format, Charter type, ruled headings, compact lists and aligned dates. It uses a single text flow with selectable links. The template contains no candidate history or contact details.

## Render a selected resume

The renderer formats supplied content. The agent selects and edits the material, then checks the compiled result. Keep the master profile and default PDF intact.

1. Create a separate folder per role under `generated/`. For this example, save the reviewed working copy as `generated/example-123/selected.json`. Omit `eeo`, `workAuthorization` and unused private fields. Keep `personal.fullName`, the desired contact fields, `sectionOrder`, `resumeSettings` and all section arrays. Use empty arrays for unused sections.
2. Keep the relevant jobs, projects and skills. Set `selectedBullets` to an array of finished bullet strings on **each** retained job or project. If omitted, all its nonempty sample bullets print. The renderer skips raw extra facts and skill tags.
3. Optionally add a top-level `skillGroups` object mapping labels to lists of skills. Otherwise the renderer uses the flat skills list. Set an education entry’s `selectedCoursework` to an array of course names if coursework is enabled. The header always comes first. Other sections follow `sectionOrder` and the header and education flags apply.
4. Run these commands from the Folio folder. Use `python3` on macOS or Linux. Only PDF compilation needs TeX. This example uses Tectonic.

```sh
python render_resume.py --profile generated/example-123/selected.json --out generated/example-123/resume.tex
tectonic --untrusted generated/example-123/resume.tex
```

Open `generated/example-123/resume.pdf`. Verify the page count, line breaks, bottom margin, links and extracted text in reading order. With Poppler installed, `pdfinfo generated/example-123/resume.pdf` reports the page count. Copy the text from a PDF viewer or use a PDF text extractor. Shorten repetitive content if it spills over and add useful evidence if the page is thin. Recompile and inspect after edits. Return a draft if the page cannot be verified.

Without `--out` the renderer writes `generated/resume.tex`, which compiles to `generated/resume.pdf`. Omitting `--profile` renders the whole profile for inspection and may exceed one page. Tectonic uses XCharter. A pdfLaTeX branch uses Charter and Unicode glyph maps. Custom templates must keep both Folio markers and the LaTeX commands used by the renderer. Compile only trusted templates.
