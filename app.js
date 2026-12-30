"use strict";

const $ = id => document.getElementById(id);
const icons = {
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5",
  history: "M3 11a9 9 0 1 1 2.5 7M3 5v6h6m3-4v5l3 2",
  refresh: "M20 10A8 8 0 0 0 6 6L3 9m0-6v6h6M4 14a8 8 0 0 0 14 4l3-3m0 6v-6h-6",
  external: "M14 3h7v7m0-7L10 14m0-9H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5",
  pause: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9.5 8v8m5-8v8",
  document: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 12h8M8 16h6",
  upload: "M4 15v5h16v-5M12 16V3m-5 5 5-5 5 5",
  settings: "M3 7h4m5 0h9M3 17h9m5 0h4M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",
  up: "m6 15 6-6 6 6",
  down: "m6 9 6 6 6-6",
  grip: "M9 5h.1M15 5h.1M9 12h.1M15 12h.1M9 19h.1M15 19h.1",
  skills: "m12 2 3.1 6.3 7 1-5.1 5 1.2 7L12 18l-6.2 3.3 1.2-7-5.1-5 7-1Z",
  folder: "M3 18V6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18",
  eye: "M1.5 12Q12 -4 22.5 12 12 28 1.5 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  saved: "M21 11v5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h8M8 11l4 4L21 5",
  template: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M10 12l-2.5 2.5L10 17m4-5 2.5 2.5L14 17",
  chevron: "m9 6 6 6-6 6",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  back: "M20 12H4m7-7-7 7 7 7",
  lock: "M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM8 10V7a4 4 0 0 1 8 0v3M12 15v2",
  close: "m6 6 12 12M6 18 18 6",
  plus: "M5 12h14M12 5v14",
  trash: "M3 6h18M9 6V3h6v3M5 6l1 13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-13M10 10v7m4-7v7",
  person: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1",
  cap: "M1 9 12 4l11 5-11 5L1 9ZM5 11v6q7 6 14 0v-6m4-2v7",
  job: "M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12q9 4 18 0M12 13v2",
  mail: "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-1 1 9 7 9-7",
  phone: "M7 3H4Q2 3 3 8q3 10 13 13 5 1 5-1v-4l-5-2-2 2q-4-2-6-6l2-2-2-5Z",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  globe: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM2.5 12h19M12 2.5q-8 9.5 0 19 8-9.5 0-19Z",
  link: "m10 14 4-4m-1 7-2 2a5 5 0 0 1-7-7l3-3a5 5 0 0 1 6-1m-2 8a5 5 0 0 0 6-1l3-3a5 5 0 0 0-7-7l-2 2",
  download: "M4 15v5h16v-5M12 3v12m-5-5 5 5 5-5",
  alert: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 7v6m0 4v.1",
};

function icon(name) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = '<path d="' + icons[name] + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
  return svg;
}
document.querySelectorAll("[data-icon]").forEach(el => el.replaceWith(icon(el.dataset.icon)));

function element(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

function button(label, symbol, action, className, trailing = false) {
  const btn = element("button", className, label);
  if (trailing) btn.append(icon(symbol));
  else btn.prepend(icon(symbol));
  btn.onclick = action;
  return btn;
}

const personal = [
  ["fullName", "Full name", "Alex Morgan", "person", "text", "name"],
  ["professionalTitle", "Professional title", "Software Engineer", "job", "text", "organization-title"],
  ["email", "Email address", "alex@example.com", "mail", "email", "email"],
  ["phone", "Phone number", "+1 (555) 123-4567", "phone", "tel", "tel"],
  ["location", "Location", "San Francisco, CA", "pin"],
  ["website", "Personal website", "https://yourwebsite.com", "globe", "url", "url"],
  ["summary", "Professional summary", "A brief overview of your background, strengths, and career goals…", "", "area"],
];
const links = [
  ["linkedIn", "LinkedIn", "linkedin.com/in/username", "link"],
  ["github", "GitHub", "github.com/username", "link"],
  ["languages", "Languages", "English (native), French (fluent)…", "", "wide"],
];
const address = [
  ["addressLine1", "Street address", "123 Main Street", "", "text", "address-line1"],
  ["addressLine2", "Apartment, suite, or unit", "Apt 4B", "", "text", "address-line2"],
  ["city", "City", "San Francisco", "", "text", "address-level2"],
  ["state", "State, province, or region", "California", "", "text", "address-level1"],
  ["postalCode", "ZIP or postal code", "94105", "", "text", "postal-code"],
  ["country", "Country", "United States", "", "text", "country-name"],
];
const dates = currentLabel => [
  ["startDate", "Start date", "", "", "month"],
  ["endDate", "End date", "", "", "month"],
  ["current", currentLabel, "", "", "checkbox"],
];
const sections = [
  { key: "personal", title: "Personal info", symbol: "person", fields: [...personal, ...address, ...links] },
  { key: "education", title: "Education", symbol: "cap", item: "Education", add: "Add education", fields: [
    ["institution", "School or university", "University of California, Berkeley", "cap"],
    ["location", "Location", "Berkeley, CA", "pin"],
    ["degree", "Degree", "Bachelor of Science"],
    ["fieldOfStudy", "Field of study", "Computer Science"],
    ...dates("I currently study here"),
    ["gpa", "GPA or grade", "3.8 / 4.0"],
    ["honors", "Honors and awards", "Dean’s List, Merit Scholarship"],
    ["details", "Coursework and activities", "Include relevant courses, research, clubs, or leadership roles…", "", "area"],
  ] },
  { key: "workExperience", title: "Work experience", symbol: "job", item: "Position", add: "Add work experience", fields: [
    ["title", "Job title", "Software Engineer", "job"],
    ["company", "Company", "Acme Inc."],
    ["location", "Location", "San Francisco, CA or Remote", "pin"],
    ["employmentType", "Employment type", "Full-time, internship, freelance…"],
    ...dates("I currently work here"),
  ] },
  { key: "projects", title: "Projects", symbol: "folder", item: "Project", add: "Add project", fields: [
    ["name", "Project name", "Portfolio website", "folder"],
    ["role", "Your role", "Designer and developer"],
    ["website", "Project link", "https://example.com", "globe"],
    ["repository", "Repository", "github.com/username/project", "link"],
    ...dates("This project is ongoing"),
  ] },
  { key: "skills", title: "Skills", symbol: "skills" },
  { key: "settings", title: "Resume settings", symbol: "settings" },
  { key: "history", title: "Application history", symbol: "history" },
];

let standalone = location.protocol === "file:";
let profile, etag, active = 0, dirty = false, saving = false;
let toastTimer;

function status(message, symbol = "saved") {
  $("status").replaceChildren(icon(symbol), element("span", "", message));
  $("status").title = message;
  $("status").setAttribute("aria-label", message);
}

function notify(message) {
  clearTimeout(toastTimer);
  $("toast").textContent = message;
  toastTimer = setTimeout(() => $("toast").textContent = "", 4000);
}

function post(path, data, headers = {}) {
  return fetch("/api/" + path, {
    method: "POST",
    headers: {"Content-Type": "application/json", ...headers},
    body: JSON.stringify(data),
  });
}

function download() {
  const a = element("a");
  a.download = "profile.json";
  a.href = URL.createObjectURL(new Blob([JSON.stringify(profile, null, 2)], {type: "application/json"}));
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}

async function save() {
  dirty = true;
  if (standalone) {
    status("Unsaved draft", "alert");
    return;
  }
  if (saving) return;
  saving = true;
  status("Saving…", "folder");
  try {
    // Edits received during a write are sent together with the new file version.
    while (dirty) {
      dirty = false;
      const response = await post("profile", profile, {"If-Match": etag});
      if (response.status === 409) throw new Error("Another editor changed profile.json. Save a copy of your edits before reloading.");
      if (!response.ok) throw new Error("Check that Folio is running and the folder is writable.");
      etag = response.headers.get("ETag");
    }
    $("warning").hidden = true;
    status("Saved locally");
  } catch (error) {
    dirty = true;
    status("Not saved", "alert");
    $("warning").hidden = false;
    $("warning").replaceChildren("Changes aren’t saved. " + error.message,
      button("Save a copy", "download", download), button("Retry", "saved", save));
  } finally {
    saving = false;
  }
}
window.addEventListener("beforeunload", event => {
  if (dirty || saving) {
    event.preventDefault();
    event.returnValue = true;
  }
});

function confirmRemoval(title, action, message) {
  $("question").textContent = "Remove " + title.toLowerCase() + "?";
  $("message").textContent = message || "This will permanently remove the entry from your profile.";
  const dialog = $("confirm");
  dialog.returnValue = "";
  dialog.onclose = () => {
    if (dialog.returnValue === "ok") action();
  };
  dialog.showModal();
}

function hasContent(record) {
  return Object.values(record).some(value => {
    if (Array.isArray(value)) return value.length > 0;
    return typeof value === "string" ? value.trim() : value;
  });
}

const pointGroups = [
  {key: "sampleBullets", title: "Sample bullet points", item: "bullet",
    help: "Write the core contributions you’d want a resume to capture.",
    hint: "What did you build, change, or achieve?"},
  {key: "extraFacts", title: "Extra facts", item: "fact",
    help: "Save specific details, metrics, or context for tailoring to different jobs.",
    hint: "Add a supporting detail, such as scale, tools, or outcomes."},
];

function usedSkills(entry) {
  return [...new Set([...entry.sampleBullets, ...entry.extraFacts].flatMap(point => point.skills))];
}

function updateReferences(oldName, replacements) {
  for (const entry of [...profile.workExperience, ...profile.projects]) {
    for (const point of [...entry.sampleBullets, ...entry.extraFacts]) {
      point.skills = [...new Set(point.skills.flatMap(s => s === oldName ? replacements : [s]))];
    }
    entry.skills = usedSkills(entry);
  }
}

function pickSkills(point, item, changed) {
  const dialog = $("picker");
  const input = $("skill-search");
  const matches = $("matches");
  $("picker-title").textContent = "Skills for this " + item;
  $("point-text").textContent = point.text || "New skills will also appear in your Skills tab.";
  input.value = "";

  function count() {
    $("tag-count").textContent = point.skills.length + " selected";
  }
  function options() {
    const query = input.value.trim().toLowerCase();
    matches.replaceChildren();
    $("create-skill").disabled = !query;
    for (const skill of profile.skills) {
      if (!skill.toLowerCase().includes(query)) continue;
      const label = element("label", "option");
      const check = element("input");
      check.type = "checkbox";
      check.checked = point.skills.includes(skill);
      check.onchange = () => {
        if (check.checked) point.skills.push(skill);
        else point.skills = point.skills.filter(s => s !== skill);
        changed();
        count();
      };
      label.append(check, skill);
      matches.append(label);
    }
    if (!matches.childElementCount) {
      matches.append(element("p", "skill-help", query ? "Press Enter to add this skill to your library and tag it here." : "Enter your first skill above."));
    }
    count();
  }
  function add() {
    const names = input.value.split(",").map(s => s.trim()).filter(Boolean);
    if (!names.length) return;
    for (const name of names) {
      const existing = profile.skills.find(s => s.toLowerCase() === name.toLowerCase());
      if (!existing) profile.skills.push(name);
      if (!point.skills.includes(existing || name)) point.skills.push(existing || name);
    }
    input.value = "";
    changed();
    options();
    matches.scrollTop = matches.scrollHeight;
    input.focus();
  }
  input.oninput = options;
  input.onkeydown = event => {
    if (!event.isComposing && event.key === "Enter") {
      event.preventDefault();
      add();
    }
  };
  $("create-skill").onclick = add;
  $("done-picker").onclick = $("close-picker").onclick = () => dialog.close();
  options();
  dialog.showModal();
  matches.scrollTop = 0;
}

function evidenceEditor(entry, group, onChange) {
  const container = element("div", "evidence");
  const summary = element("div", "used");
  const tags = element("div", "tags");
  summary.append(element("strong", "", "Skills used"), tags);
  function showSummary() {
    tags.replaceChildren(...entry.skills.map(s => element("span", "tag", s)));
    if (!entry.skills.length) tags.append(element("span", "muted", "Tag a bullet or fact to build this list."));
  }
  entry.skills ||= [];
  for (const {key, title, item, help, hint} of pointGroups) {
    const section = element("section", "points");
    const header = element("div", "row");
    const list = element("ul", "point-list");
    const rows = [...(entry[key] ||= [])];
    function changed() {
      entry[key] = rows.filter(hasContent);
      entry.skills = usedSkills(entry);
      showSummary();
      onChange();
    }
    function insert(index = rows.length) {
      const existing = rows.findIndex(point => !hasContent(point));
      if (existing >= 0) index = existing;
      else {
        rows.splice(index, 0, {text: "", skills: []});
        render();
      }
      list.children[index].querySelector("textarea").focus();
    }
    function render() {
      if (!rows.length) rows.push({text: "", skills: []});
      list.replaceChildren();
      rows.forEach((point, i) => {
        const row = element("li", "point");
        const text = element("textarea");
        text.name = group + "-" + key + "-" + i;
        text.rows = 1;
        text.placeholder = hint;
        text.value = point.text;
        text.setAttribute("aria-label", (item === "bullet" ? "Sample bullet " : "Extra fact ") + (i + 1));
        text.oninput = () => {
          point.text = text.value;
          changed();
        };
        text.onkeydown = event => {
          if (!event.isComposing && event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            insert(i + 1);
          }
        };
        const controls = element("div", "tags");
        function refreshTags() {
          controls.replaceChildren();
          for (const name of point.skills) {
            const chip = button(name, "close", () => {
              point.skills = point.skills.filter(skill => skill !== name);
              refreshTags();
              changed();
            }, "tag", true);
            chip.setAttribute("aria-label", "Untag " + name);
            controls.append(chip);
          }
          controls.append(picker);
        }
        const picker = button("Tag skills", "plus", () => pickSkills(point, item, () => {
          refreshTags();
          changed();
        }), "pick");
        picker.setAttribute("aria-haspopup", "dialog");
        refreshTags();
        const remove = button("", "trash", () => {
          function drop() {
            rows.splice(i, 1);
            changed();
            render();
            list.children[Math.min(i, rows.length - 1)].querySelector("textarea").focus();
          }
          if (hasContent(point)) confirmRemoval(item + " " + (i + 1), drop);
          else drop();
        }, "icon-only remove");
        remove.setAttribute("aria-label", "Remove " + item + " " + (i + 1));
        row.append(text, remove, controls);
        list.append(row);
      });
    }
    header.append(element("h3", "", title), button("Add " + item, "plus", () => insert(), "add-point"));
    section.append(header, element("p", "skill-help", help), list);
    render();
    container.append(section);
  }
  showSummary();
  container.append(summary);
  return container;
}

function skillEditor(record, group, label, example, onChange) {
  const box = element("div", "wide skill-editor");
  const input = element("input");
  input.name = input.id = group + "-skills";
  input.placeholder = "e.g. " + example;
  input.autocomplete = "off";
  input.enterKeyHint = "done";
  const caption = element("label", "field-label", label);
  caption.htmlFor = input.id;
  const form = element("div", "skill-input");
  const submit = button("Add skill", "plus", () => commit(true), "primary");
  const cancel = element("button", "", "Cancel");
  const list = element("ul", "skill-list");
  const hint = element("p", "skill-help", "Press Enter to add a skill. Select a skill to edit it.");
  const values = record.skills || [];
  let editing = -1;

  function render() {
    list.replaceChildren();
    values.forEach((value, index) => {
      const chip = element("li", "skill-chip");
      const edit = element("button", "skill-label", value);
      edit.setAttribute("aria-label", "Edit " + value);
      edit.onclick = () => {
        editing = index;
        submit.textContent = "Update";
        cancel.hidden = false;
        input.value = value;
        input.focus();
        input.select();
      };
      const remove = button("", "close", () => {
        function drop() {
          updateReferences(value, []);
          values.splice(index, 1);
          reset();
          changed();
          input.focus();
        }
        if ([...profile.workExperience, ...profile.projects].some(entry => entry.skills.includes(value))) {
          confirmRemoval("skill", drop, "Removing “" + value + "” will also untag it from all bullets and facts.");
        } else drop();
      }, "skill-remove");
      remove.setAttribute("aria-label", "Remove " + value);
      chip.append(edit, remove);
      list.append(chip);
    });
  }

  function reset() {
    editing = -1;
    input.value = "";
    submit.replaceChildren(icon("plus"), "Add skill");
    cancel.hidden = true;
  }

  function changed() {
    record.skills = values;
    render();
    onChange();
  }

  function commit(refocus) {
    const parts = input.value.split(/[,\n]/).map(s => s.trim()).filter(Boolean);
    if (parts.length) {
      const known = new Set(values.filter((_, i) => i !== editing).map(s => s.toLowerCase()));
      const additions = parts.filter(s => {
        if (known.has(s.toLowerCase())) return false;
        known.add(s.toLowerCase());
        return true;
      });
      if (additions.length) {
        if (editing < 0) values.push(...additions);
        else {
          updateReferences(values[editing], additions);
          values.splice(editing, 1, ...additions);
        }
        changed();
      } else notify("That skill is already on the list.");
    }
    reset();
    if (refocus) input.focus();
  }
  cancel.onclick = () => { reset(); input.focus(); };
  input.onkeydown = event => {
    if (event.isComposing) return;
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      commit(true);
    }
    if (event.key === "Escape") reset();
  };
  input.onpaste = event => {
    const text = event.clipboardData.getData("text");
    if (!/[,\n]/.test(text)) return;
    event.preventDefault();
    input.setRangeText(text.replace(/\r?\n/g, ","), input.selectionStart, input.selectionEnd, "end");
    commit(true);
  };
  form.onfocusout = event => {
    if (!form.contains(event.relatedTarget) && input.value.trim()) commit(false);
  };
  // Keep focus in the input on browsers that don't focus clicked buttons.
  for (const btn of [submit, cancel]) btn.onmousedown = event => event.preventDefault();
  form.append(input, submit, cancel);
  box.append(caption, form, hint, list);
  reset();
  render();
  return box;
}

function makeCard(title, fields, record, group, onChange, onRemove) {
  const card = element("section", "card");
  const row = element("div", "row");
  row.append(element("h2", "", title));
  if (onRemove) {
    const remove = button("", "trash", () => {
      if (hasContent(record)) confirmRemoval(title, onRemove);
      else onRemove();
    }, "icon-only remove");
    remove.title = "Remove " + title.toLowerCase();
    remove.setAttribute("aria-label", remove.title);
    row.append(remove);
  }
  const grid = element("div", "grid");
  card.append(row, grid);
  let endDate;
  for (const [key, label, hint, symbol, type = "text", autocomplete] of fields) {
    const box = type === "checkbox";
    const wrapper = element("label", box ? "check wide" : "field");
    const input = element(type === "area" ? "textarea" : "input");
    input.name = group + "-" + key;
    if (box) {
      input.type = "checkbox";
      input.checked = Boolean(record[key]);
      wrapper.append(input, label);
    } else {
      const caption = element("span", "field-label", label);
      const control = element("span", "control");
      if (type === "area" || type === "wide") wrapper.classList.add("wide");
      else input.type = type;
      if (autocomplete) input.autocomplete = autocomplete;
      input.placeholder = hint;
      input.value = record[key] || "";
      if (key === "endDate") {
        endDate = input;
        input.disabled = Boolean(record.current);
      }
      if (symbol) control.append(icon(symbol));
      control.append(input);
      wrapper.append(caption, control);
    }
    input.oninput = () => {
      record[key] = box ? input.checked : input.value;
      if (box) {
        endDate.disabled = input.checked;
        if (input.checked) record.endDate = endDate.value = "";
      }
      onChange();
    };
    grid.append(wrapper);
  }
  return card;
}

// Application-only answers stay outside the personal fields used by Preview and LaTeX.
function workAuthorizationCard() {
  const card = element("section", "card answer-card");
  const heading = element("h2", "", "Work authorization");
  heading.id = "authorization-title";
  card.setAttribute("aria-labelledby", heading.id);
  const grid = element("div", "grid");
  card.append(heading, element("p", "skill-help",
    "For U.S. application forms only. Leave a question unanswered if you’re unsure."), grid);
  for (const [key, question] of [
    ["authorizedInUS", "Are you legally authorized to work in the U.S.?"],
    ["requiresSponsorshipNowOrInFuture", "Do you need work visa sponsorship now or in the future?"],
  ]) {
    const field = element("label", "field");
    const control = element("span", "control");
    const select = element("select");
    select.name = "workAuthorization-" + key;
    select.autocomplete = "off";
    select.add(new Option("Unanswered", ""));
    select.add(new Option("Yes", "true"));
    select.add(new Option("No", "false"));
    select.value = String(profile.workAuthorization?.[key] ?? "");
    select.onchange = () => {
      const answers = profile.workAuthorization ||= {};
      if (select.value === "") delete answers[key];
      else answers[key] = select.value === "true";
      if (!Object.keys(answers).length) delete profile.workAuthorization;
      save();
    };
    control.append(select, icon("down"));
    field.append(element("span", "field-label", question), control);
    grid.append(field);
  }
  return card;
}

const eeoFields = [
  ["race", "Race", [
    "American Indian or Alaska Native", "Asian", "Black or African American",
    "Middle Eastern or North African", "Native Hawaiian or Other Pacific Islander",
    "White", "Two or more races", "Another race",
  ]],
  ["ethnicity", "Hispanic or Latino ethnicity", ["Hispanic or Latino", "Not Hispanic or Latino"]],
  ["sex", "Sex", ["Female", "Male", "Intersex", "Another designation"]],
  ["genderIdentity", "Gender identity", ["Woman", "Man", "Nonbinary", "Another gender identity"]],
  ["lgbtq", "Do you identify as LGBTQ+?", ["Yes", "No", "Unsure"]],
  ["sexualOrientation", "Sexual orientation", [
    "Asexual", "Bisexual", "Gay", "Heterosexual or straight", "Lesbian", "Pansexual", "Queer", "Questioning",
  ], "Enter your sexual orientation"],
  ["pronouns", "Pronouns", [
    "He/him", "She/her", "They/them", "He/they", "She/they", "Any pronouns", "Use my name",
  ], "Enter your pronouns"],
  ["disabilityStatus", "Disability status", [
    "I have or have had a disability", "I have never had a disability",
  ]],
  ["veteranStatus", "Veteran status", [
    "Not a veteran", "Protected veteran", "Veteran without protected status",
    "Veteran, unsure of protected status",
  ]],
];

function eeoCard() {
  const decline = "Prefer not to disclose";
  const custom = "Self-describe…";
  const card = element("section", "card eeo-card answer-card");
  const row = element("div", "row");
  const heading = element("h2", "", "EEO information");
  heading.id = "eeo-title";
  card.setAttribute("aria-labelledby", heading.id);
  const declineAll = element("button", "", "Decline all");
  declineAll.title = "Set every EEO answer to “Prefer not to disclose”";
  row.append(heading, declineAll);
  const grid = element("div", "grid");
  const inputs = new Map();
  const customInputs = new Map();
  const help = element("p", "skill-help",
    "Optional answers for equal employment opportunity forms. They stay off your resume but are visible to anyone you share profile.json with.");
  card.append(row, help, grid);

  function updateButton() {
    declineAll.disabled = [...inputs.values()].every(select => select.value === decline);
  }
  function storeAnswers() {
    const answers = {};
    for (const [key, select] of inputs) {
      const input = customInputs.get(key);
      if (input) {
        input.hidden = select.value !== custom;
        if (input.hidden) input.value = "";
      }
      const value = input && !input.hidden ? input.value.trim() : select.value;
      if (value) answers[key] = value;
    }
    if (Object.keys(answers).length) profile.eeo = answers;
    else delete profile.eeo;
    updateButton();
    save();
  }
  for (const [key, label, choices, prompt] of eeoFields) {
    const field = element("div", "field");
    const caption = element("label", "field-label", label);
    const control = element("span", "control");
    const select = element("select");
    caption.htmlFor = select.id = select.name = "eeo-" + key;
    select.autocomplete = "off";
    select.add(new Option("Unanswered", ""));
    for (const choice of choices) select.add(new Option(choice, choice));
    if (prompt) select.add(new Option(custom, custom));
    select.add(new Option(decline, decline));
    const saved = profile.eeo?.[key] ?? "";
    select.value = saved;
    select.onchange = storeAnswers;
    inputs.set(key, select);
    control.append(select, icon("down"));
    field.append(caption, control);
    if (prompt) {
      const input = element("input", "eeo-custom");
      input.autocomplete = "off";
      input.placeholder = prompt;
      input.setAttribute("aria-label", prompt);
      if (saved && !select.value) {
        select.value = custom;
        input.value = saved;
      }
      input.hidden = select.value !== custom;
      input.oninput = storeAnswers;
      customInputs.set(key, input);
      field.append(input);
    }
    grid.append(field);
  }
  declineAll.onclick = () => {
    const replacing = [...inputs.values()].some(select => select.value && select.value !== decline);
    if (replacing && !window.confirm("Replace your existing EEO answers with “Prefer not to disclose”?")) return;
    for (const select of inputs.values()) select.value = decline;
    storeAnswers();
  };
  updateButton();
  return card;
}

let stopHistoryUpdates = () => {};

function historyStamp(record) {
  return record.status === "paused" ? record.pausedAt : record.submittedAt;
}

function historyMatches(record, query, prefix) {
  return !query || record.title.toLowerCase().includes(query) ||
    record.company?.toLowerCase().includes(query) ||
    (prefix && record.url.toLowerCase().replace(/^https?:\/\//, "").startsWith(prefix));
}

function historyPanel() {
  const pageSize = 20;
  const pages = {submitted: 1, paused: 1};
  const card = element("section", "card history-card");
  const heading = element("div", "row");
  const refresh = button("Refresh", "refresh", () => load(true));
  refresh.title = "Check the local history file for updates";
  heading.append(element("h2", "", "Application history"), refresh);
  const tabs = element("div", "history-tabs");
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", "Application status");
  const results = element("div", "history-results");
  results.id = "history-results";
  results.setAttribute("role", "tabpanel");
  const notice = element("p", "history-notice");
  notice.setAttribute("role", "status");
  const checked = element("span", "history-time");
  const tools = element("div", "row history-tools");
  tools.append(tabs, checked);
  const filters = element("div", "history-filters");
  filters.setAttribute("role", "search");
  filters.setAttribute("aria-label", "Application history");
  const searchBox = element("div", "control");
  const search = element("input");
  search.type = "search";
  search.placeholder = "Search company, role or link";
  search.setAttribute("aria-label", "Search by company, role title or link prefix");
  search.autocomplete = "off";
  searchBox.append(icon("search"), search);
  const period = element("select");
  period.setAttribute("aria-label", "Filter by application time");
  period.add(new Option("All time", "0"));
  period.add(new Option("Last 24 hours", "1"));
  period.add(new Option("Last 3 days", "3"));
  period.add(new Option("Last 7 days", "7"));
  const reset = button("Clear filters", "close", () => {
    search.value = "";
    period.value = "0";
    applyFilters();
    search.focus();
  });
  search.oninput = applyFilters;
  period.onchange = applyFilters;
  filters.append(searchBox, period, reset);
  const pager = element("nav", "history-pager");
  pager.setAttribute("aria-label", "Application history pages");
  pager.hidden = true;
  const range = element("span", "history-range");
  const previous = button("Previous", "back", () => changePage(-1));
  const pageLabel = element("span", "history-page");
  pageLabel.setAttribute("role", "status");
  const nextPage = button("Next", "arrow", () => changePage(1), "", true);
  pager.append(range, previous, pageLabel, nextPage);
  card.append(heading, tools, filters, notice, results, pager);
  results.tabIndex = -1;
  let mode = "submitted";
  let records = null;
  let lastWindow = [];
  let revision = 0;
  const format = new Intl.DateTimeFormat(undefined, {
    month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short",
  });

  function applyFilters() {
    pages.submitted = pages.paused = 1;
    render();
  }

  function changePage(delta) {
    pages[mode] += delta;
    render();
    results.focus({preventScroll: true});
    tools.scrollIntoView({block: "start"});
  }

  function editPause(item) {
    const dialog = $("edit-pause");
    const submit = $("submit-pause");
    const dismiss = $("dismiss-pause");
    const cancel = $("cancel-pause");
    const error = $("pause-error");
    const time = $("submission-time");
    const now = new Date();
    time.value = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    time.setCustomValidity("");
    time.oninput = () => time.setCustomValidity("");
    $("pause-role").textContent = [item.title, item.company].filter(Boolean).join(" · ");
    $("pause-heading").textContent = "Edit paused application";
    $("pause-fields").hidden = false;
    $("dismiss-warning").hidden = error.hidden = true;
    dismiss.textContent = "Dismiss";
    dismiss.classList.remove("danger");
    submit.hidden = false;
    cancel.onclick = () => dialog.close();
    dialog.oncancel = event => { if (cancel.disabled) event.preventDefault(); };
    dismiss.onclick = () => {
      if (submit.hidden) return save("dismiss");
      $("pause-heading").textContent = "Dismiss application?";
      $("pause-fields").hidden = submit.hidden = error.hidden = true;
      $("dismiss-warning").hidden = false;
      dismiss.textContent = "Delete permanently";
      dismiss.classList.add("danger");
      cancel.focus();
    };
    submit.onclick = () => {
      const date = new Date(time.value);
      if (date > new Date()) time.setCustomValidity("Choose a submission time in the past.");
      if (time.reportValidity()) save("submit", date.toISOString());
    };
    dialog.showModal();

    async function save(action, submittedAt) {
      error.hidden = true;
      submit.disabled = dismiss.disabled = cancel.disabled = true;
      try {
        const response = await post("application-history", {record: item, action, submittedAt});
        if (!response.ok) {
          error.textContent = response.status === 409
            ? "History changed or is busy. Cancel, refresh and review the application again."
            : "Couldn’t save this change. Check your local Folio server and try again.";
          error.hidden = false;
          return;
        }
        records = await response.json();
        revision++;
        dialog.close();
        render();
        notice.textContent = "";
        $("history-paused").focus();
        notify(action === "submit" ? "Moved to Submitted" : "Paused application deleted");
      } catch {
        error.textContent = "Couldn’t verify this change. Cancel and refresh history before retrying.";
        error.hidden = false;
      } finally {
        submit.disabled = dismiss.disabled = cancel.disabled = false;
      }
    }
  }

  function render() {
    const query = search.value.trim().toLowerCase();
    const prefix = query.replace(/^https?:\/\//, "");
    const days = Number(period.value);
    const now = Date.now();
    const since = now - days * 86400000;
    const filtered = !!query || days > 0;
    reset.hidden = !filtered;
    const matches = records?.filter(record => {
      if (days) {
        const time = Date.parse(historyStamp(record));
        if (time < since || time > now) return false;
      }
      return historyMatches(record, query, prefix);
    });
    const roles = matches?.filter(r => r.status === mode);
    for (const tab of tabs.children) {
      const status = tab.dataset.status;
      const active = status === mode;
      tab.tabIndex = active ? 0 : -1;
      tab.setAttribute("aria-selected", active);
      if (active) results.setAttribute("aria-labelledby", tab.id);
      tab.lastChild.textContent = matches ? (active ? roles.length : matches.length - roles.length) : "–";
    }
    if (!matches) return;
    const pageCount = Math.max(1, Math.ceil(roles.length / pageSize));
    // A refresh or edit can remove the last page.
    const page = Math.min(pages[mode], pageCount);
    pages[mode] = page;
    const start = (page - 1) * pageSize;
    const items = roles.slice(start, start + pageSize);
    pager.hidden = pageCount <= 1;
    if (!pager.hidden) {
      range.textContent = `${start + 1}–${start + items.length} of ${roles.length} roles`;
      pageLabel.textContent = `Page ${page} of ${pageCount}`;
      previous.disabled = page === 1;
      nextPage.disabled = page === pageCount;
    }
    // Keep focused links intact while the same matches are visible.
    if (items.length && items.length === lastWindow.length && items.every((item, i) => item === lastWindow[i])) return;
    lastWindow = items;
    results.replaceChildren();
    const paused = mode === "paused";
    if (!items.length) {
      const empty = element("div", "history-empty");
      if (filtered) {
        empty.append(icon("search"), element("h3", "", `No matching ${mode} applications`),
          element("p", "", "Try another search or a longer time period."));
        results.append(empty);
        return;
      }
      empty.append(icon(paused ? "pause" : "history"),
        element("h3", "", paused ? "No paused applications" : "No submitted applications yet"),
        element("p", "", paused
          ? "Your agent can save promising roles here when it needs information or your approval."
          : "Applications appear here once your agent confirms submission and updates the local file."));
      results.append(empty);
      return;
    }
    const table = element("table", "applications");
    table.setAttribute("aria-label", paused ? "Paused applications" : "Submitted applications");
    const header = table.createTHead().insertRow();
    const showNotes = paused && items.some(item => item.nextStep || item.fit);
    const labels = paused ? ["Role", "Pause reason", "Paused", "Actions"] : ["Role", "Submitted", "Link"];
    if (showNotes) labels.splice(2, 0, "Notes");
    for (const label of labels) {
      const th = element("th", "", label);
      th.scope = "col";
      header.append(th);
    }
    const body = table.createTBody();
    for (const item of items) {
      const row = body.insertRow();
      const role = row.insertCell();
      role.append(element("strong", "", item.title));
      if (item.company) role.append(element("span", "company", item.company));
      if (paused) {
        const reason = row.insertCell();
        reason.className = "pause-reason";
        reason.textContent = item.reason || "";
        if (showNotes) {
          const notes = row.insertCell();
          notes.className = "pause-notes";
          if (item.nextStep) notes.append(element("p", "", item.nextStep));
          if (item.fit) notes.append(element("p", "fit", item.fit));
        }
      }
      const stamp = historyStamp(item);
      const time = element("time", "", format.format(new Date(stamp)));
      time.dateTime = stamp;
      time.title = stamp;
      row.insertCell().append(time);
      const link = element("a", "", "Open");
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.title = item.url;
      link.setAttribute("aria-label", "Open application for " + item.title);
      link.append(icon("external"));
      const actions = row.insertCell();
      actions.append(link);
      if (paused) {
        const edit = element("button", "edit-pause", "Edit");
        edit.setAttribute("aria-haspopup", "dialog");
        edit.setAttribute("aria-label", "Edit paused application for " + item.title);
        edit.onclick = () => editPause(item);
        actions.append(edit);
      }
    }
    results.append(table);
  }

  for (const key of ["submitted", "paused"]) {
    const tab = element("button", "", key === "submitted" ? "Submitted" : "Paused");
    tab.dataset.status = key;
    tab.id = "history-" + key;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", results.id);
    tab.append(element("span", "history-count"));
    tab.onclick = () => { mode = key; render(); };
    tabs.append(tab);
  }
  tabs.onkeydown = event => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const first = event.key === "Home" || (event.key !== "End" && mode === "paused");
    const target = first ? tabs.firstChild : tabs.lastChild;
    target.click();
    target.focus();
  };
  render();
  if (standalone) {
    refresh.hidden = true;
    filters.hidden = true;
    notice.textContent = "Use the Start Folio launcher to read application history from this folder.";
    return card;
  }

  const controller = new AbortController();
  let loading = false;
  async function load(manual = false) {
    if (loading || document.hidden && !manual) return;
    const requestedRevision = revision;
    loading = true;
    refresh.disabled = true;
    if (!records) notice.textContent = "Reading application history…";
    try {
      const response = await fetch("/api/application-history", {signal: controller.signal, cache: "no-store"});
      if (!response.ok) throw new Error();
      const next = await response.json();
      if (requestedRevision !== revision) return;
      if (!Array.isArray(next)) throw new Error();
      next.sort((a, b) => Date.parse(historyStamp(b)) - Date.parse(historyStamp(a)));
      const changed = JSON.stringify(next) !== JSON.stringify(records);
      if (changed) records = next;
      if (changed || period.value !== "0") render();
      notice.textContent = "";
      checked.textContent = "Checked " + new Date().toLocaleTimeString();
      if (manual) notify("Local history refreshed");
    } catch (error) {
      if (error.name !== "AbortError") {
        notice.textContent = "Couldn’t read application-history.json. Check the file and refresh." +
          (records ? " Showing the last successful update." : "");
      }
    } finally {
      loading = false;
      refresh.disabled = false;
    }
  }
  const poll = () => load();
  const timer = setInterval(poll, 15000);
  window.addEventListener("focus", poll);
  document.addEventListener("visibilitychange", poll);
  stopHistoryUpdates = () => {
    controller.abort();
    clearInterval(timer);
    window.removeEventListener("focus", poll);
    document.removeEventListener("visibilitychange", poll);
    stopHistoryUpdates = () => {};
  };
  poll();
  return card;
}

function selectTab(index, focusTab = false) {
  active = index;
  const section = sections[index];
  for (const [i, tab] of [...$("tabs").children].entries()) {
    tab.setAttribute("aria-selected", i === index);
    tab.tabIndex = i === index ? 0 : -1;
    if (i === index && focusTab) tab.focus({preventScroll: true});
  }
  const panel = $("content");
  stopHistoryUpdates();
  $("storage-info").textContent = section.key === "history"
    ? "Application history is stored separately in application-history.json."
    : standalone ? "Use Save copy to download this draft as profile.json."
    : "Changes are saved locally to profile.json in your Folio folder.";
  panel.setAttribute("aria-labelledby", "tab-" + section.key);
  panel.replaceChildren();
  if (section.key === "personal") {
    const addressCard = makeCard("Application address", address, profile.personal, "personal", save);
    addressCard.firstChild.after(element("p", "skill-help",
      "Optional details for applications. Choose what appears on your resume in Resume settings."));
    panel.append(makeCard("Basic information", personal, profile.personal, "personal", save),
      addressCard,
      makeCard("Links and languages", links, profile.personal, "personal", save),
      workAuthorizationCard(),
      eeoCard());
  } else if (section.key === "history") {
    panel.append(historyPanel());
    return;
  } else if (section.key === "settings") {
    panel.append(settingsPanel());
  } else if (section.key === "skills") {
    const card = element("section", "card skills-card");
    card.append(element("h2", "", "Skills"), skillEditor(profile, "profile", "Skill name", "Python", save));
    panel.append(card);
  } else {
    const records = profile[section.key];
    // An empty first editor is a draft until the user types.
    const editors = records.length ? [...records] : [{}];
    const add = button(section.add, "plus", () => {
      let blank = editors.findIndex(entry => !hasContent(entry));
      if (blank < 0) {
        blank = editors.length;
        editors.push({});
        panel.insertBefore(renderEntry(editors[blank], blank), add);
      }
      const card = panel.children[blank];
      card.scrollIntoView({block: "start"});
      card.querySelector("input").focus({preventScroll: true});
    }, "add");
    function renderEntry(entry, i) {
      function update() {
        profile[section.key] = editors.filter(hasContent);
        save();
      }
      const card = makeCard(section.item + " " + (i + 1), section.fields, entry, section.key + i,
        update, () => {
          editors.splice(i, 1);
          update();
          selectTab(index);
          panel.querySelector("input").focus();
        });
      if (section.key !== "education") card.append(evidenceEditor(entry, section.key + i, update));
      return card;
    }
    panel.append(...editors.map(renderEntry), add);
  }

  const actions = element("div", "end-actions");
  function go(i) {
    selectTab(i, true);
    $("tabs").scrollIntoView({block: "start"});
  }
  if (index > 0) actions.append(button("Back", "back", () => go(index - 1)));
  if (section.key !== "settings") {
    actions.append(button("Next · " + sections[index + 1].title, "arrow", () => go(index + 1), "primary", true));
  } else actions.append(button("Preview profile", "eye", preview, "primary"));
  panel.append(actions);
}

function preview() {
  const details = $("details");
  const {header, education} = profile.resumeSettings;
  details.replaceChildren();
  for (const sectionKey of profile.sectionOrder) {
    const section = sections.find(s => s.key === sectionKey);
    if (section.key === "skills") {
      if (!profile.skills.length) continue;
      const list = element("ul", "skill-list");
      for (const skill of profile.skills) list.append(element("li", "skill-chip", skill));
      details.append(element("h3", "", section.title), list);
      continue;
    }
    const entries = section.key === "personal" ? [profile.personal] : profile[section.key];
    const group = element("section");
    for (const entry of entries.filter(hasContent)) {
      const list = element("dl");
      for (const [key, label] of section.fields) {
        if (key === "current") continue;
        let value = key === "endDate" && entry.current ? "Present" : entry[key];
        if (section.key === "personal") {
          if (Object.hasOwn(header, key) && !header[key]) continue;
          if (address.some(field => field[0] === key)) continue;
          if (key === "location") {
            const full = address.map(([field]) => entry[field]).filter(Boolean).join(", ");
            const city = [entry.city, entry.state].filter(Boolean).join(", ");
            value = (header.fullAddress && full) || (header.cityState && (city || entry.location));
          }
        }
        if (section.key === "education") {
          if (key === "gpa" && !education.gpa) continue;
          if (key === "details" && !education.coursework) continue;
        }
        if (value && value.trim()) list.append(element("dt", "", label), element("dd", "", value));
      }
      for (const {key, title} of pointGroups) {
        if (!entry[key]?.length) continue;
        const items = element("ul", "review-points");
        for (const point of entry[key]) {
          const item = element("li", "", point.text);
          if (point.skills.length) item.append(element("small", "", point.skills.join(" · ")));
          items.append(item);
        }
        const body = element("dd");
        body.append(items);
        list.append(element("dt", "", title), body);
      }
      if (list.childElementCount) group.append(list);
    }
    if (group.childElementCount) details.append(element("h3", "", section.title), group);
  }
  if (!details.childElementCount) details.append(element("p", "", "Start filling in your profile to see your details here."));
  $("review").showModal();
}

let defaultResume = null;
function showResume(info) {
  defaultResume = info;
  $("pdf-info").hidden = !info;
  $("upload-label").textContent = info ? "Update PDF" : "Upload PDF";
  $("pdf-help").textContent = info
    ? "Choosing another PDF replaces this copy. Your profile stays unchanged. Maximum size 10 MB."
    : "Choose a PDF up to 10 MB. Folio saves a copy in your project folder.";
  if (info) {
    const date = new Date(info.updated).toLocaleDateString(undefined, {month:"short", day:"numeric", year:"numeric"});
    $("pdf-details").textContent = Math.ceil(info.size / 1024) + " KB · Saved " + date;
  }
}

function showTemplates(names) {
  const select = $("template");
  const selected = profile.resumeSettings.template;
  select.replaceChildren();
  if (!names.includes(selected)) select.add(new Option("Unavailable", selected));
  for (const name of names) select.add(new Option(name.slice(0, -4), name));
  select.value = selected;
  select.disabled = !names.length;
  select.title = names.includes(selected) ? selected : "Choose an available .tex file from templates/";
}

async function refreshResources() {
  $("upload-pdf").disabled = true;
  $("file-error").hidden = true;
  if (standalone) {
    showTemplates(["Charter.tex"]);
    $("pdf-help").textContent = "Open Folio with your operating system’s launcher to view or update the default PDF.";
    return;
  }
  try {
    const response = await fetch("/api/resources");
    if (!response.ok) throw new Error();
    const {templates, resume} = await response.json();
    showTemplates(templates);
    showResume(resume);
    $("upload-pdf").disabled = false;
  } catch {
    $("file-error").hidden = false;
    $("file-error").textContent = "Couldn’t read your resume files. Restart the Folio launcher and reload.";
    $("template").disabled = true;
  }
}

$("template").onchange = event => {
  profile.resumeSettings.template = event.target.value;
  event.target.title = event.target.value;
  save();
};
$("resume").onclick = () => {
  $("default-dialog").showModal();
  refreshResources();
};
$("close-default").onclick = () => $("default-dialog").close();
$("upload-pdf").onclick = () => $("resume-file").click();
$("resume-file").onchange = async event => {
  const file = event.target.files[0];
  event.target.value = "";
  if (!file) return;
  $("file-error").hidden = true;
  $("upload-pdf").disabled = true;
  try {
    if (!/\.pdf$/i.test(file.name) || !file.size) throw new Error("Choose a nonempty PDF file.");
    if (file.size > 10 * 1024 * 1024) throw new Error("Choose a PDF up to 10 MB.");
    const response = await fetch("/api/resume", {
      method: "POST", body: file,
      headers: {"Content-Type": "application/pdf", "If-Match": defaultResume?.etag || '"missing"'},
    });
    if (response.status === 409) throw new Error("Another window changed the default. Reopen this dialog to review it.");
    if (response.status === 400) throw new Error("This file does not look like a complete PDF. Choose another file.");
    if (!response.ok) throw new Error("Couldn’t save the PDF. Check the folder permissions and try again.");
    showResume(await response.json());
    $("pdf-help").textContent = "Saved locally. You can view the PDF above or replace it with another PDF up to 10 MB.";
  } catch (error) {
    $("file-error").hidden = false;
    $("file-error").textContent = error.message;
  } finally {
    $("upload-pdf").disabled = false;
  }
};

const preferenceLabels = {
  header: {fullAddress: "Full mailing address", cityState: "City and state", linkedIn: "LinkedIn link",
    github: "GitHub link", website: "Personal website", phone: "Phone number"},
  education: {gpa: "GPA or grade", coursework: "Coursework selected by the agent"},
};

function settingsPanel() {
  const panel = element("div", "settings");
  const orderCard = element("section", "card order-card");
  const list = element("ol", "order-list");
  const order = profile.sectionOrder;
  orderCard.append(element("h2", "", "Section order"),
    element("p", "skill-help", "Drag sections or use the arrows to set their order on your resume."), list);
  panel.append(orderCard);
  for (const [group, options] of Object.entries(preferenceLabels)) {
    const card = element("section", "card choices");
    card.append(element("h2", "", group === "header" ? "Resume header" : "Education"));
    const checks = element("div", "checks");
    for (const [key, title] of Object.entries(options)) {
      const label = element("label", "option");
      const input = element("input");
      input.name = group + "-" + key;
      input.type = "checkbox";
      input.checked = profile.resumeSettings[group][key];
      input.onchange = () => {
        profile.resumeSettings[group][key] = input.checked;
        save();
      };
      label.append(input, title);
      checks.append(label);
    }
    card.append(checks);
    if (group === "header") card.append(element("p", "skill-help", "A full address already includes the city and state."));
    panel.append(card);
  }
  function move(from, to) {
    if (from === to || to < 0 || to >= order.length) return;
    const [key] = order.splice(from, 1);
    order.splice(to, 0, key);
    save();
    render();
    list.children[to].focus({preventScroll: true});
    notify(list.children[to].dataset.title + " moved to position " + (to + 1));
  }
  function render() {
    list.replaceChildren();
    order.forEach((key, i) => {
      const {title, symbol} = sections.find(s => s.key === key);
      const row = element("li", "order-item");
      row.tabIndex = 0;
      row.dataset.title = title;
      row.dataset.key = key;
      row.setAttribute("aria-keyshortcuts", "Shift+ArrowUp Shift+ArrowDown");
      row.title = "Drag or use Shift + Up or Down Arrow";
      row.onkeydown = event => {
        if (event.shiftKey && ["ArrowUp", "ArrowDown"].includes(event.key)) {
          event.preventDefault();
          move(i, i + (event.key === "ArrowUp" ? -1 : 1));
        }
      };
      row.append(icon("grip"), icon(symbol), element("span", "", title));
      for (const [direction, offset] of [["up", -1], ["down", 1]]) {
        const action = button("", direction, () => move(i, i + offset), "icon-only");
        action.disabled = i + offset < 0 || i + offset >= order.length;
        action.setAttribute("aria-label", "Move " + title + " " + direction);
        row.append(action);
      }
      list.append(row);
    });
  }
  let drag;
  list.onpointerdown = event => {
    const row = event.target.closest(".order-item");
    if (!row || event.target.closest("button") || event.button !== 0 || !event.isPrimary || drag) return;
    const from = [...list.children].indexOf(row);
    const step = list.children[1].offsetTop - list.children[0].offsetTop;
    drag = {row, id: event.pointerId, y: event.clientY, from, to: from, step};
    row.setPointerCapture(event.pointerId);
  };
  list.onpointermove = event => {
    if (event.pointerId !== drag?.id) return;
    const {from, step, row} = drag;
    const dy = event.clientY - drag.y;
    const offset = Math.max(-from, Math.min(order.length - 1 - from, dy / step));
    drag.to = from + Math.round(offset);
    row.classList.add("dragging");
    list.classList.add("sorting");
    [...list.children].forEach((other, i) => {
      let shift = 0;
      if (i === from) shift = offset;
      if (i > from && i <= drag.to) shift = -1;
      if (i < from && i >= drag.to) shift = 1;
      other.style.transform = "translateY(" + shift * step + "px)";
    });
  };
  function finish(commit) {
    const {row, id, from, to} = drag;
    drag = null;
    if (row.hasPointerCapture(id)) row.releasePointerCapture(id);
    list.classList.remove("sorting");
    row.classList.remove("dragging");
    for (const other of list.children) other.style.removeProperty("transform");
    if (commit) move(from, to);
  }
  list.onpointerup = event => {
    if (event.pointerId === drag?.id) finish(true);
  };
  list.onlostpointercapture = list.onpointercancel = event => {
    if (event.pointerId === drag?.id) finish(false);
  };
  list.onkeydown = event => {
    if (drag && event.key === "Escape") finish(false);
  };
  render();
  return panel;
}

function setupTabs() {
  const tabs = $("tabs");
  sections.forEach(({title, symbol, key}, i) => {
    const tab = button(title, symbol, () => selectTab(i));
    tab.setAttribute("role", "tab");
    tab.id = "tab-" + key;
    tab.setAttribute("aria-controls", "content");
    tab.setAttribute("aria-label", title);
    if (title.includes(" ")) {
      const [first, second] = title.split(" ");
      const label = element("span");
      if (key === "settings" || key === "history") label.append(element("span", "long", first + " "), element("span", "short-name", second));
      else label.append(first, element("span", "long", " " + second));
      tab.replaceChildren(icon(symbol), label);
    }
    tabs.append(tab);
  });
  tabs.onkeydown = event => {
    const total = sections.length;
    const index = {ArrowLeft: (active + total - 1) % total, ArrowRight: (active + 1) % total,
      Home: 0, End: total - 1}[event.key];
    if (index !== undefined) {
      event.preventDefault();
      selectTab(index, true);
    }
  };
  selectTab(0);
}

async function start() {
  $("folder").setAttribute("aria-label", "Open folder");
  $("folder").onclick = async () => {
    try {
      if (!(await post("folder", {})).ok) throw new Error();
    } catch {
      notify("Open the folder containing server.py to find your profile and templates.");
    }
  };
  $("preview").onclick = preview;
  $("close-review").onclick = () => $("review").close();
  if (!standalone) {
    try {
      const response = await fetch("/api/profile");
      if (response.status === 404 || response.headers.get("Content-Type")?.startsWith("text/html")) {
        standalone = true;
      } else {
        if (!response.ok || !response.headers.get("ETag")) throw new Error();
        profile = await response.json();
        if (!profile.resumeSettings?.template) throw new Error("Restart Folio");
        etag = response.headers.get("ETag");
        status("Saved locally");
      }
    } catch {
      $("warning").textContent = "Couldn’t load profile.json. Run the Start Folio launcher for your operating system.";
      $("warning").hidden = false;
      $("preview").disabled = true;
      $("storage-info").textContent = "No profile loaded.";
      return;
    }
  }
  if (standalone) {
    profile = {personal: {}, education: [], workExperience: [], projects: [], skills: [],
      sectionOrder: sections.filter(s => !["settings", "history"].includes(s.key)).map(s => s.key),
      resumeSettings: {template: "Charter.tex",
        defaultResume: {file: "default-resume.pdf", preferForBroadRoles: true, preferForFewKeywords: true},
        header: {fullAddress: false, cityState: true, linkedIn: true, github: true, website: true, phone: true},
        education: {gpa: false, coursework: false}}};
    status("Draft mode", "alert");
    $("warning").className = "draft";
    $("warning").textContent = "This is a blank draft. Run the Start Folio launcher for your operating system to load your profile and save changes automatically.";
    $("warning").hidden = false;
    $("storage-info").textContent = "Use Save copy to download this draft as profile.json.";
    $("folder").replaceChildren(icon("download"), element("span", "button-copy", "Save copy"));
    $("folder").setAttribute("aria-label", "Save copy");
    $("folder").onclick = download;
  }
  setupTabs();
  refreshResources();
}
start();
