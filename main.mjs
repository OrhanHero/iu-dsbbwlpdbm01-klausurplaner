import {
  COLORS, emptyState, normalizeState, loadState, saveState, localDate, addDays,
  weekStart, sortEvents, eventTime, findConflicts, demoState,
} from "./model.mjs";
import { parseCalendar, createCalendar, calendarImportKey } from "./ics.mjs";

const views = {
  uebersicht: "Übersicht",
  kalender: "Kalender",
  termine: "Termine",
  kinder: "Kinder",
  daten: "Einstellungen",
};
const dateFormat = new Intl.DateTimeFormat("de-DE", { day: "numeric", month: "long", year: "numeric" });
const headingDateFormat = new Intl.DateTimeFormat("de-DE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const weekdayFormat = new Intl.DateTimeFormat("de-DE", { weekday: "short" });
const monthFormat = new Intl.DateTimeFormat("de-DE", { month: "long", year: "numeric" });
const shortMonthFormat = new Intl.DateTimeFormat("de-DE", { month: "short" });
const escapeCharacters = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const PLANNER_KEY = "klausurplaner.v1";
const content = document.querySelector("#content");
const editor = document.querySelector("#editor");
const editorForm = document.querySelector("#editor-form");
const editorError = document.querySelector("#form-error");
const editorBody = document.querySelector("#dialog-content");
const submitButton = document.querySelector("#dialog-submit");
const toast = document.querySelector("#toast");

let state = emptyState();
let demoPlan;
let inDemo = false;
let storageSnapshot = null;
let dialogSnapshot = null;
let storageError = "";
let view = getView();
let week = weekStart(localDate());
let selectedDate = localDate();
let visibleMonth = selectedDate.slice(0, 7) + "-01";
let calendarChild = "";
let filters = { child: "", kind: "", query: "", scope: "upcoming" };
let dialogSubmit;
let day = localDate();
let toastTimeout;

function getView() {
  const target = location.hash.slice(1);
  return Object.hasOwn(views, target) ? target : "uebersicht";
}

function text(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => escapeCharacters[character]);
}

function calendarDate(value) {
  return new Date(value + "T12:00:00");
}

function dateLabel(value) {
  return dateFormat.format(calendarDate(value));
}

function headingDate(value) {
  return headingDateFormat.format(calendarDate(value));
}

function showToast(message) {
  window.clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.hidden = false;
  toastTimeout = window.setTimeout(() => { toast.hidden = true; }, 4800);
}

function restoreBrowserState() {
  try {
    storageSnapshot = window.localStorage.getItem(PLANNER_KEY);
    state = loadState(window.localStorage);
    storageError = "";
  } catch (error) {
    storageError = error.message;
  }
}

function persist(next, replace = false) {
  if (inDemo) {
    state = demoPlan = normalizeState({ ...next, demo: true });
    return;
  }
  if (storageError && !replace) {
    throw new Error("Öffne die Einstellungen, um eine Sicherung zu laden oder den Plan zurückzusetzen.");
  }
  const storage = window.localStorage;
  if (storage.getItem(PLANNER_KEY) !== storageSnapshot) {
    restoreBrowserState();
    render();
    throw new Error("Ein anderer Tab hat den Plan geändert. Öffne den Eintrag erneut.");
  }
  state = saveState(storage, next);
  storageSnapshot = JSON.stringify(state);
  storageError = "";
}

function childById(id) {
  return state.children.find((child) => child.id === id);
}

function eventById(id) {
  return state.events.find((event) => event.id === id);
}

function period(event) {
  if (!event.time) return "Ohne Uhrzeit";
  return event.endTime ? `${event.time}–${event.endTime} Uhr` : `${event.time} Uhr`;
}

function kindLabel(kind) {
  return kind === "study" ? "Lernzeit" : "Klausur";
}

function isUpcoming(event) {
  return !event.done && event.date >= localDate();
}

function button(label, action, { tone = "secondary", id = "", small = false } = {}) {
  return `<button type="button" class="button button-${tone}${small ? " button-small" : ""}" data-action="${action}"${id ? ` data-id="${text(id)}"` : ""}>${text(label)}</button>`;
}

function page(title, subtitle, actions = "") {
  return `<div class="page-header"><div><h1 class="page-title">${text(title)}</h1><p class="subtitle">${text(subtitle)}</p></div>${actions ? `<div class="actions">${actions}</div>` : ""}</div>`;
}

function panelHeader(title, subtitle = "", action = "") {
  return `<div class="panel-header"><div><h2 class="panel-title">${text(title)}</h2>${subtitle ? `<p class="panel-subtitle">${text(subtitle)}</p>` : ""}</div>${action}</div>`;
}

function avatar(child) {
  const initial = Array.from(child.name.trim())[0]?.toLocaleUpperCase("de-DE") || "?";
  return `<span class="avatar" style="--child-color:${text(child.color)}" aria-hidden="true">${text(initial)}</span>`;
}

function empty(title, subtitle, action = "") {
  return `<div class="empty-state"><span class="empty-symbol" aria-hidden="true">○</span><strong>${text(title)}</strong><p>${text(subtitle)}</p>${action}</div>`;
}

function eventList(events, options = {}) {
  if (!events.length) {
    return empty(options.emptyTitle || "Keine Termine", options.emptyText || "Hier erscheinen deine Klausuren und Lernzeiten.", options.emptyAction);
  }
  const conflicts = findConflicts(state.events);
  return `<ul class="event-list">${events.map((event) => {
    const child = childById(event.childId);
    const overlapping = conflicts.get(event.id) || [];
    const conflictTitle = overlapping.map((other) => other.title).join(", ");
    const status = event.done
      ? '<span class="tag tag-neutral">Erledigt</span>'
      : overlapping.length
        ? `<span class="tag tag-conflict" title="${text(conflictTitle)}">Terminkonflikt</span>`
        : "";
    const linkedExam = event.examId ? eventById(event.examId) : null;
    const note = options.details
      ? [event.topic ? `Lernstoff: ${event.topic}` : "", event.notes, event.source ? `Quelle: ${event.source}` : "",
        overlapping.length ? `Terminhinweis: ${conflictTitle}` : ""].filter(Boolean).join(" · ")
      : "";
    return `<li class="event-row${event.done ? " event-done" : ""}">
      <span class="date-tile" aria-label="${text(dateLabel(event.date))}">
        <strong>${Number(event.date.slice(8))}</strong><small>${text(shortMonthFormat.format(calendarDate(event.date)).replace(".", ""))}</small>
      </span>
      <div class="event-copy">
        <button class="event-title" type="button" data-action="edit-event" data-id="${text(event.id)}">${text(event.title)}</button>
        <div class="event-meta">
          <span class="child-label"><i style="--child-color:${text(child.color)}"></i>${text(child.name)}</span>
          <span>${kindLabel(event.kind)}</span><span>${period(event)}</span>
        </div>
        ${linkedExam ? `<p class="event-linked">Lernzeit für ${text(linkedExam.title)}</p>` : ""}
        ${note ? `<p class="event-note">${text(note)}</p>` : ""}
      </div>
      <div class="event-actions">${status}${options.details ? button(event.done ? "Wieder öffnen" : "Erledigen", "toggle-event", { small: true, tone: "ghost", id: event.id }) : ""}</div>
    </li>`;
  }).join("")}</ul>`;
}

function weekPanel() {
  const today = localDate();
  const last = addDays(week, 6);
  const events = state.events.filter((event) => !event.done);
  const days = Array.from({ length: 7 }, (_, offset) => {
    const date = addDays(week, offset);
    const scheduled = events.filter((event) => event.date === date);
    const dots = scheduled.slice(0, 4).map((event) => `<i class="week-dot" style="--child-color:${text(childById(event.childId).color)}"></i>`).join("");
    return `<button class="week-day${date === today ? " is-today" : ""}" type="button" data-action="go-day" data-id="${date}" aria-label="${text(headingDate(date))}, ${scheduled.length} Termine">
      <span class="week-label">${text(weekdayFormat.format(calendarDate(date)).replace(".", ""))}</span>
      <span class="week-date">${Number(date.slice(8))}</span>
      <span class="week-dots" aria-hidden="true">${dots}${scheduled.length > 4 ? `<small>+${scheduled.length - 4}</small>` : ""}</span>
      ${scheduled.length ? `<span class="week-events" aria-hidden="true">${sortEvents(scheduled).slice(0, 2).map((event) =>
        `<span class="week-event" style="--child-color:${text(childById(event.childId).color)}">${text(event.title)}</span>`).join("")}</span>` : ""}
    </button>`;
  }).join("");
  const controls = `<div class="pagination">${button("‹", "week-prev", { small: true })}${button("Heute", "week-today", { small: true })}${button("›", "week-next", { small: true })}</div>`;
  return `<section class="panel week-panel">${panelHeader("Wochenübersicht", `${dateLabel(week)} – ${dateLabel(last)}`, controls)}<div class="week-grid">${days}</div></section>`;
}

function reminderDate(event) {
  return addDays(event.date, -(event.reminderDays ?? 0));
}

function reminderPanel(upcoming) {
  const today = localDate();
  const reminders = upcoming.filter((event) => event.reminderDays !== null)
    .sort((first, second) => reminderDate(first).localeCompare(reminderDate(second))).slice(0, 4);
  const items = reminders.map((event) => {
    const due = reminderDate(event);
    const label = due <= today ? "Heute fällig" : dateLabel(due);
    return `<li class="person-row"><span class="reminder-icon" aria-hidden="true">◷</span><div><button class="event-title" type="button" data-action="edit-event" data-id="${text(event.id)}">${text(event.title)}</button><p>${text(childById(event.childId).name)} · ${text(label)}</p></div></li>`;
  });
  return `<section class="panel">${panelHeader("Erinnerungen", "", '<a class="text-link" href="#daten">Einstellungen</a>')}
    ${items.length ? `<ul class="people-list">${items.join("")}</ul>` : empty("Alles im Blick", "Erinnerungen erscheinen hier, sobald du sie an einem Termin einstellst.")}
  </section>`;
}

function dashboard() {
  const next = sortEvents(state.events.filter(isUpcoming));
  const beginning = weekStart(localDate());
  const end = addDays(beginning, 6);
  const exams = next.filter((event) => event.kind === "exam").length;
  const study = state.events.filter((event) => event.kind === "study" && !event.done && event.date >= beginning && event.date <= end).length;
  const conflicts = Array.from(findConflicts(next).values()).reduce((count, group) => count + group.length, 0) / 2;
  const stats = [
    [exams, "Anstehende Klausuren", "violet", "▤"],
    [study, "Lernzeiten diese Woche", "teal", "◷"],
    [conflicts, "Terminkonflikte", "amber", "!"],
    [state.children.length, "Kinder im Plan", "blue", "◎"],
  ];
  const statsHTML = stats.map(([value, label, color, glyph]) => `<div class="stat-card"><span class="stat-icon stat-${color}" aria-hidden="true">${glyph}</span><strong class="stat-value">${value}</strong><span class="stat-label">${label}</span></div>`).join("");
  const children = state.children.map((child) => {
    const count = next.filter((event) => event.childId === child.id && event.kind === "exam").length;
    return `<li class="person-row">${avatar(child)}<div><button type="button" class="event-title" data-action="edit-child" data-id="${text(child.id)}">${text(child.name)}</button><p>${count} ${count === 1 ? "anstehende Klausur" : "anstehende Klausuren"}</p></div></li>`;
  }).join("");
  return page("Dein Klausurplaner", "Klausuren, Lernzeiten und Termine deiner Familie auf einen Blick.",
    button("+ Klausur hinzufügen", "add-exam", { tone: "primary" })) +
    (!state.children.length ? `<div class="notice start-notice"><div><strong>Dein Familienplan ist bereit.</strong><p>Lege ein Kind an oder erkunde die App mit fiktiven Beispieldaten.</p></div><div class="actions">${button("Beispiel öffnen", "demo", { small: true })}${button("+ Kind hinzufügen", "add-child", { small: true, tone: "primary" })}</div></div>` : "") +
    `<div class="stats-grid">${statsHTML}</div>${weekPanel()}
     <div class="dashboard-grid">
       <section class="panel">
         ${panelHeader("Nächste Termine", "Klausuren und Lernzeiten in zeitlicher Reihenfolge.", '<a class="text-link" href="#termine">Alle Termine</a>')}
         ${eventList(next.slice(0, 6), { emptyTitle: "Keine anstehenden Termine", emptyText: "Füge eine Klausur oder eine Lernzeit hinzu." })}
       </section>
       <div class="dashboard-side">
         ${reminderPanel(next)}
         <section class="panel">${panelHeader("Kinder", "", '<a class="text-link" href="#kinder">Verwalten</a>')}
           ${children ? `<ul class="people-list">${children}</ul>` : empty("Noch keine Kinder im Plan", "Lege ein Profil mit einem Namen oder Spitznamen an.")}
         </section>
       </div>
     </div>`;
}

function childOptions(selected, showAll = false) {
  const all = showAll ? '<option value="">Alle Kinder</option>' : "";
  return all + state.children.map((child) => `<option value="${text(child.id)}"${child.id === selected ? " selected" : ""}>${text(child.name)}</option>`).join("");
}

function moveMonth(iso, delta) {
  const date = calendarDate(iso);
  date.setMonth(date.getMonth() + delta, 1);
  return localDate(date);
}

function calendar() {
  const today = localDate();
  const events = sortEvents(state.events.filter((event) => !event.done && (!calendarChild || event.childId === calendarChild)));
  const first = weekStart(visibleMonth);
  const last = addDays(moveMonth(visibleMonth, 1), -1);
  const end = addDays(weekStart(last), 6);
  const byDate = new Map();
  for (const event of events) {
    if (!byDate.has(event.date)) byDate.set(event.date, []);
    byDate.get(event.date).push(event);
  }
  const grid = [];
  for (let date = first; date <= end; date = addDays(date, 1)) {
    const scheduled = byDate.get(date) || [];
    const muted = date.slice(0, 7) !== visibleMonth.slice(0, 7);
    grid.push(`<button type="button" class="calendar-day${muted ? " muted-day" : ""}${date === today ? " is-today" : ""}${date === selectedDate ? " is-selected" : ""}" data-action="select-day" data-id="${date}" aria-pressed="${date === selectedDate}" aria-label="${text(headingDate(date))}, ${scheduled.length} Termine">
      <span class="calendar-number">${Number(date.slice(8))}</span>
      ${scheduled.slice(0, 2).map((event) => `<span class="calendar-event" style="--child-color:${text(childById(event.childId).color)}">${text(event.title)}</span>`).join("")}
      ${scheduled.length > 2 ? `<small>+${scheduled.length - 2}</small>` : ""}
    </button>`);
  }
  const controls = '<div class="pagination">' + button("‹", "month-prev", { small: true }) + button("Heute", "month-today", { small: true }) + button("›", "month-next", { small: true }) + "</div>";
  const weekdays = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((value) => `<div class="calendar-heading">${value}</div>`).join("");
  return page("Kalender", "Wähle einen Tag, um Klausuren und Lernzeiten zu sehen.",
    button("+ Klausur", "add-exam", { tone: "primary", id: selectedDate }) + button("+ Lernzeit", "add-study", { id: selectedDate })) +
    `<section class="panel calendar-panel">
        ${panelHeader(monthFormat.format(calendarDate(visibleMonth)), "", controls)}
        <div class="calendar-tools">
          <label class="field calendar-filter">Kind<select id="calendar-child">${childOptions(calendarChild, true)}</select></label>
          <label class="field calendar-jump">Zum Datum<input type="date" id="calendar-jump" value="${selectedDate}" min="1900-01-01" max="9998-12-31"></label>
        </div>
        <div class="calendar-grid">${weekdays}${grid.join("")}</div>
      </section>
      <section class="panel selected-day">
        ${panelHeader(headingDate(selectedDate))}
        ${eventList(byDate.get(selectedDate) || [], { details: true, emptyTitle: "Dieser Tag ist frei", emptyText: "Hier erscheinen die Termine für den ausgewählten Tag." })}
      </section>`;
}

function filterResults() {
  const query = filters.query.trim().toLocaleLowerCase("de-DE");
  const today = localDate();
  const filtered = sortEvents(state.events.filter((event) =>
    (!filters.child || filters.child === event.childId) &&
    (!filters.kind || filters.kind === event.kind) &&
    (filters.scope === "all" || (filters.scope === "done" ? event.done : !event.done && (filters.scope === "open" || event.date >= today))) &&
    (!query || [event.title, event.topic, event.notes, event.source, childById(event.childId).name]
      .some((value) => value.toLocaleLowerCase("de-DE").includes(query)))));
  return `<p class="result-count">${filtered.length} ${filtered.length === 1 ? "Termin" : "Termine"}</p>${eventList(filtered, { details: true, emptyText: "Ändere die Filter oder füge einen Termin hinzu." })}`;
}

function selected(value, option) {
  return value === option ? " selected" : "";
}

function appointments() {
  return page("Klausuren und Lernzeiten", "Plane Prüfungen, Lernblöcke und Vorbereitungstermine.",
    button("+ Klausur", "add-exam", { tone: "primary" }) + button("+ Lernzeit", "add-study")) +
    `<section class="panel">
      <div class="filter-bar">
        <label class="field search-field">Suche<input type="search" id="filter-query" value="${text(filters.query)}" placeholder="Fach, Lernstoff oder Kind"></label>
        <label class="field">Kind<select id="filter-child">${childOptions(filters.child, true)}</select></label>
        <label class="field">Art<select id="filter-kind"><option value="">Alle Arten</option><option value="exam"${selected(filters.kind, "exam")}>Klausuren</option><option value="study"${selected(filters.kind, "study")}>Lernzeiten</option></select></label>
        <label class="field">Status<select id="filter-scope">
          <option value="upcoming"${selected(filters.scope, "upcoming")}>Anstehend</option><option value="open"${selected(filters.scope, "open")}>Alle offenen</option>
          <option value="done"${selected(filters.scope, "done")}>Erledigt</option><option value="all"${selected(filters.scope, "all")}>Alle Termine</option>
        </select></label>
      </div>
      <div id="filtered-results" aria-live="polite">${filterResults()}</div>
    </section>`;
}

function childrenView() {
  const cards = state.children.map((child) => {
    const events = state.events.filter((event) => event.childId === child.id && isUpcoming(event));
    return `<article class="panel person-card"><div class="person-card-heading">${avatar(child)}<div><h2 class="panel-title">${text(child.name)}</h2>${child.grade ? `<p class="panel-subtitle">Klasse ${text(child.grade)}</p>` : ""}</div></div>
      <p>${events.filter((event) => event.kind === "exam").length} Klausuren · ${events.filter((event) => event.kind === "study").length} Lernzeiten anstehend</p>
      <div class="actions">${button("Termine ansehen", "child-events", { small: true, id: child.id })}${button("Bearbeiten", "edit-child", { small: true, tone: "ghost", id: child.id })}</div>
    </article>`;
  }).join("");
  return page("Kinder", "Verwalte die Kinder in deinem Familienplan.", button("+ Kind hinzufügen", "add-child", { tone: "primary" })) +
    (cards ? `<div class="people-grid">${cards}</div>` : `<section class="panel">${empty("Dein erstes Kind", "Wähle einen Namen oder Spitznamen und eine Kalenderfarbe.", button("Kind hinzufügen", "add-child", { tone: "primary" }))}</section>`);
}

function settingsView() {
  const permission = typeof Notification === "undefined" ? "unsupported" : Notification.permission;
  const active = state.settings.notifications && permission === "granted";
  const tip = permission === "unsupported" ? "Dieser Browser unterstützt keine Desktop-Benachrichtigungen." :
    permission === "denied" ? "Benachrichtigungen sind in den Website-Einstellungen des Browsers blockiert." :
    active ? "Desktop-Benachrichtigungen sind aktiviert." : "Desktop-Benachrichtigungen sind ausgeschaltet.";
  const reminderAction = permission === "unsupported" || inDemo ? "" : button(active ? "Deaktivieren" : "Aktivieren", "notifications", { small: true });
  return page("Einstellungen", "Verwalte Erinnerungen, Kalenderdateien und lokale Sicherungen.") +
    `<div class="settings-grid">
      <section class="panel">${panelHeader("Erinnerungen")}
        <p>${text(tip)} Die App erinnert dich, solange sie im Browser geöffnet ist. Für Erinnerungen nach dem Schließen exportiere die Termine und importiere sie in deinen Kalender.</p>
        <div class="actions">${reminderAction}</div>
      </section>
      <section class="panel">${panelHeader("Kalenderdateien")}
        <p>Übernimm einzelne Termine aus einer .ics-Datei oder übertrage deine offenen Termine samt Erinnerungen in einen anderen Kalender.</p>
        <div class="actions">${button("ICS importieren", "import-calendar", { small: true })}${button("ICS exportieren", "export-calendar", { small: true })}</div>
      </section>
      <section class="panel">${panelHeader("Daten und Sicherung")}
        <p class="storage-status">${inDemo ? "Beispielplan für diese Ansicht" : storageError ? "Browserspeicher nicht verfügbar" : "Speicherort dieses Plans: dein Browser"}</p>
        <dl class="storage-summary">
          <div class="storage-metric"><dt>Kinderprofile</dt><dd>${state.children.length}</dd></div>
          <div class="storage-metric"><dt>Termine</dt><dd>${state.events.length}</dd></div>
        </dl>
        <p>Der Familienplan wird beim Speichern als JSON im Webspeicher des Browsers abgelegt. Er ist an dieses Browserprofil und diese Webadresse gebunden. Mit einer JSON-Sicherung kannst du ihn auf ein anderes Gerät übertragen.</p>
        <div class="actions">${button("JSON sichern", "backup", { small: true })}${button("JSON laden", "restore", { small: true })}</div>
      </section>
      <section class="panel">${panelHeader("Beispiele und Neustart")}
        <p>Der Beispielmodus öffnet fiktive Daten in einer eigenen Ansicht. „Plan zurücksetzen“ betrifft den gerade geöffneten Plan.</p>
        <div class="actions">${inDemo ? button("Zum Familienplan", "leave-demo", { small: true }) : button("Beispiel öffnen", "demo", { small: true })}${button("Plan zurücksetzen", "reset", { tone: "danger", small: true })}</div>
      </section>
    </div>`;
}

function render() {
  const pages = { uebersicht: dashboard, kalender: calendar, termine: appointments, kinder: childrenView, daten: settingsView };
  day = localDate();
  const topbarDate = document.querySelector("#topbar-date");
  topbarDate.dateTime = day;
  topbarDate.textContent = headingDate(day);
  document.querySelector("#breadcrumb").textContent = views[view];
  document.querySelectorAll(".nav-button").forEach((item) => {
    if (item.dataset.view === view) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  const storageNotice = storageError
    ? `<div class="notice notice-warning" role="alert"><strong>Daten konnten nicht geladen werden.</strong><p>${text(storageError)} <a href="#daten">Zu den Einstellungen</a></p></div>` : "";
  const demoNotice = inDemo
    ? `<div class="notice demo-notice"><span><strong>Beispielmodus</strong> · Fiktive Termine</span>${button("Zum Familienplan", "leave-demo", { small: true, tone: "ghost" })}</div>`
    : state.demo ? `<div class="notice demo-notice"><span><strong>Dieser Plan enthält Beispieldaten.</strong></span>${button("Hinweis ausblenden", "keep-demo-data", { small: true, tone: "ghost" })}</div>` : "";
  content.innerHTML = storageNotice + demoNotice + pages[view]();
}
function modal(title, body, handler, label = "Speichern") {
  if (editor.open) editor.close();
  document.querySelector("#dialog-title").textContent = title;
  editorBody.innerHTML = body;
  editorError.hidden = true;
  submitButton.textContent = label;
  dialogSubmit = handler;
  dialogSnapshot = storageSnapshot;
  editor.showModal();
}

function field(label, name, value = "", type = "text", attributes = "") {
  return `<label class="field">${label}<input name="${name}" type="${type}" value="${text(value)}" ${attributes}></label>`;
}

function change(next, message, replace = false) {
  persist(next, replace);
  render();
  showToast(message);
}

function confirmChange(title, message, handler) {
  modal(title, `<p>${text(message)}</p>`, handler, "Bestätigen");
}

function editChild(id, afterSave) {
  const existing = childById(id);
  const child = existing || { id: crypto.randomUUID(), name: "", grade: "", color: COLORS[state.children.length % COLORS.length] };
  const availableColors = COLORS.includes(child.color) ? COLORS : [child.color, ...COLORS];
  const options = availableColors.map((color, index) => `<label class="color-option" title="Farbe ${index + 1}"><input type="radio" name="color" aria-label="Farbe ${index + 1}" value="${color}" ${color === child.color ? "checked" : ""}><span class="color-swatch" style="background:${color};--child-color:${color}" aria-hidden="true">●</span></label>`).join("");
  modal(existing ? "Kind bearbeiten" : "Kind hinzufügen",
    `<div class="form-grid">${field("Name oder Spitzname", "name", child.name, "text", "required maxlength=40")}${field("Klasse (optional)", "grade", child.grade, "text", "maxlength=20")}
      <fieldset class="full-width"><legend>Kalenderfarbe</legend>${options}</fieldset></div>
      ${existing ? button("Kind entfernen", "delete-child", { tone: "danger", id: child.id, small: true }) : ""}`,
    (data) => {
      const item = { ...child, name: data.get("name").trim(), grade: data.get("grade").trim(), color: data.get("color") };
      change({ ...state, children: existing ? state.children.map((old) => old.id === id ? item : old) : [...state.children, item] }, "Kind gespeichert.");
      afterSave?.(item.id);
    });
}

function examOptions(childId, examId) {
  return '<option value="">Ohne Zuordnung</option>' + sortEvents(state.events.filter((event) => event.childId === childId && event.kind === "exam"))
    .map((event) => `<option value="${text(event.id)}"${selected(examId, event.id)}>${text(event.title + " · " + dateLabel(event.date))}</option>`).join("");
}

function editEvent(kind, id, date, linked, preselectedChild) {
  if (!state.children.length) {
    editChild("", (childId) => editEvent(kind, id, date, linked, childId));
    return;
  }
  const existing = eventById(id);
  const event = existing || {
    id: crypto.randomUUID(), kind, childId: linked?.childId || preselectedChild || (view === "kalender" && calendarChild) || (view === "termine" && filters.child) || state.children[0].id, title: linked ? `Lernen für ${linked.title}` : "",
    date: date || localDate(), time: "", endTime: "", notes: "", topic: linked?.topic || "", source: "", reminderDays: 1, done: false, examId: linked?.id || "", importKey: "",
  };
  const reminderOptions = [["", "Aus"], [0, "Am selben Tag"], [1, "1 Tag vorher"], [2, "2 Tage vorher"], [3, "3 Tage vorher"], [7, "1 Woche vorher"]]
    .map(([value, label]) => `<option value="${value}"${selected(event.reminderDays ?? "", value)}>${label}</option>`).join("");
  modal(existing ? `${kindLabel(event.kind)} bearbeiten` : `${kindLabel(event.kind)} hinzufügen`,
    `<div class="form-grid">
      ${field(event.kind === "exam" ? "Fach oder Titel" : "Titel", "title", event.title, "text", "required maxlength=100")}
      <label class="field">Kind<select name="childId" required>${childOptions(event.childId)}</select></label>
      ${field("Datum", "date", event.date, "date", "required")}
      <label class="field">Erinnerung<select name="reminderDays">${reminderOptions}</select></label>
      ${field("Beginn (optional)", "time", event.time, "time")}
      ${field("Ende (optional)", "endTime", event.endTime, "time")}
      ${field("Lernstoff (optional)", "topic", event.topic, "text", "maxlength=200")}
      ${field("Quelle (optional)", "source", event.source, "text", "maxlength=150")}
      ${event.kind === "study" ? `<label class="field full-width">Zugehörige Klausur<select name="examId">${examOptions(event.childId, event.examId)}</select></label>` : ""}
      <label class="field full-width">Notizen<textarea name="notes" rows="3" maxlength="1500">${text(event.notes)}</textarea></label>
      <label class="full-width"><input type="checkbox" name="done"${event.done ? " checked" : ""}> Erledigt</label>
    </div>
    ${existing ? '<div class="actions">' + (event.kind === "exam" ? button("Lernzeit dazu planen", "study-for", { id: event.id, small: true }) : "") + button("Termin löschen", "delete-event", { id: event.id, tone: "danger", small: true }) + "</div>" : ""}`,
    (data) => {
      const item = { ...event };
      for (const key of ["title", "childId", "date", "time", "endTime", "topic", "source", "notes"]) item[key] = data.get(key).trim();
      item.done = data.has("done");
      item.reminderDays = data.get("reminderDays") === "" ? null : Number(data.get("reminderDays"));
      item.examId = item.kind === "study" ? String(data.get("examId") || "") : "";
      const events = state.events.map((old) => {
        if (old.id === id) return item;
        return old.examId === id && item.childId !== old.childId ? { ...old, examId: "" } : old;
      });
      change({ ...state, events: existing ? events : [...events, item] }, "Termin gespeichert.");
    });
}

function download(data, filename, mime) {
  const url = URL.createObjectURL(new Blob([data], { type: mime }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function loadFile(kind) {
  const calendarImport = kind === "ics";
  modal(calendarImport ? "Kalender importieren" : "Sicherung laden",
    `<label class="field">${calendarImport ? "ICS-Datei" : "JSON-Datei"}<input type="file" name="file" accept=".${kind}" required></label>
    <p>${calendarImport ? "Einzeltermine werden übernommen. Bei Dateien aus anderen Kalendern erscheinen sie als Klausuren. Terminserien und mehrtägige Termine werden übersprungen." : "Die Sicherung ersetzt den aktuellen Familienplan nach deiner Bestätigung."}</p>`,
    async (data) => {
      const file = data.get("file");
      if (file.size > 5_000_000) throw new Error("Die Datei darf höchstens 5 MB groß sein.");
      const input = await file.text();
      if (calendarImport) {
        const result = parseCalendar(input);
        if (!result.entries.length) throw new Error("Die Datei enthält keine importierbaren Einzeltermine.");
        previewImport(result);
      } else {
        let raw;
        try { raw = JSON.parse(input); } catch { throw new Error("Die Datei enthält kein gültiges JSON."); }
        const restored = normalizeState(raw);
        confirmChange("Sicherung übernehmen", `Der Plan wird durch ${restored.children.length} Kinder und ${restored.events.length} Termine aus der Sicherung ersetzt.`,
          () => {
            resetFilters();
            change(restored, "Sicherung übernommen.", true);
          });
      }
    }, "Datei prüfen");
}

function previewImport({ entries, skipped }) {
  const list = entries.slice(0, 5).map((item) => `<li>${text(item.title)} · ${text(dateLabel(item.date))}</li>`).join("");
  modal("Kalendertermine übernehmen",
    `<label class="field">Kind<select name="childId" required>${childOptions("")}</select></label><p>${entries.length} Einzeltermine · ${skipped} übersprungen</p><ul>${list}</ul>`,
    (data) => {
      const childId = data.get("childId");
      const seen = new Set(state.events.filter((event) => event.childId === childId)
        .flatMap((event) => [event.importKey, calendarImportKey(event.id)]));
      const added = [];
      for (const item of entries) {
        if (seen.has(item.importKey)) continue;
        seen.add(item.importKey);
        added.push({ kind: "exam", source: "Kalenderimport", reminderDays: 1, topic: "", ...item, id: crypto.randomUUID(), childId, done: false, examId: "" });
      }
      if (!added.length) { showToast("Diese Termine sind bereits vorhanden."); return; }
      change({ ...state, events: [...state.events, ...added] }, `${added.length} Termine importiert.`);
    }, "Importieren");
}

function goToDate(date) {
  selectedDate = date;
  visibleMonth = date.slice(0, 7) + "-01";
}

function resetFilters() {
  calendarChild = "";
  filters = { child: "", kind: "", query: "", scope: "upcoming" };
}

async function action(name, id) {
  switch (name) {
    case "close-dialog": editor.close(); break;
    case "add-child": editChild(); break;
    case "edit-child": editChild(id); break;
    case "add-exam": editEvent("exam", "", id); break;
    case "add-study": editEvent("study", "", id); break;
    case "edit-event": if (eventById(id)) editEvent("", id); break;
    case "toggle-event": {
      const event = eventById(id);
      if (!event) break;
      change({ ...state, events: state.events.map((item) => item.id === id ? { ...item, done: !item.done } : item) },
        event.done ? "Termin wieder geöffnet." : "Termin als erledigt markiert.");
      break;
    }
    case "study-for": {
      const exam = eventById(id);
      if (exam) editEvent("study", "", exam.date > localDate() ? addDays(exam.date, -1) : exam.date, exam);
      break;
    }
    case "delete-child": {
      const child = childById(id);
      if (!child) break;
      const count = state.events.filter((item) => item.childId === id).length;
      confirmChange("Kind entfernen", `${child.name} und ${count} zugehörige Termine werden gelöscht.`, () => {
        if (filters.child === id) filters.child = "";
        if (calendarChild === id) calendarChild = "";
        change({ ...state, children: state.children.filter((item) => item.id !== id), events: state.events.filter((item) => item.childId !== id) }, "Kind entfernt.");
      });
      break;
    }
    case "delete-event":
      confirmChange("Termin löschen", "Der Termin wird aus deinem Plan entfernt.", () => {
        const events = state.events.filter((item) => item.id !== id).map((item) => item.examId === id ? { ...item, examId: "" } : item);
        change({ ...state, events }, "Termin gelöscht.");
      });
      break;
    case "child-events":
      filters = { child: id, query: "", kind: "", scope: "upcoming" };
      location.hash = "termine";
      break;
    case "week-prev": case "week-next": case "week-today":
      week = name === "week-today" ? weekStart(localDate()) : addDays(week, name === "week-prev" ? -7 : 7);
      render();
      break;
    case "month-prev": case "month-next":
      goToDate(moveMonth(visibleMonth, name === "month-prev" ? -1 : 1)); render(); break;
    case "month-today": goToDate(localDate()); render(); break;
    case "go-day": goToDate(id); location.hash = "kalender"; break;
    case "select-day":
      goToDate(id); render();
      content.querySelector(`[data-action="select-day"][data-id="${id}"]`)?.focus();
      break;
    case "demo":
      inDemo = true;
      state = demoPlan ??= demoState();
      resetFilters();
      render();
      showToast("Beispielplan geöffnet.");
      break;
    case "leave-demo":
      inDemo = false;
      state = emptyState();
      resetFilters();
      restoreBrowserState();
      render();
      showToast("Familienplan geöffnet.");
      break;
    case "keep-demo-data":
      change({ ...state, demo: false }, "Hinweis ausgeblendet.");
      break;
    case "reset":
      confirmChange("Plan zurücksetzen", inDemo ? "Der Beispielplan wird mit den ursprünglichen Beispieldaten neu geladen." : "Alle Kinder und Termine werden aus diesem Browserplan entfernt.", () => {
        resetFilters();
        change(inDemo ? demoState() : emptyState(), inDemo ? "Beispielplan zurückgesetzt." : "Plan zurückgesetzt.", true);
      });
      break;
    case "backup": {
      const value = storageError && !inDemo ? storageSnapshot : JSON.stringify(state, null, 2);
      if (!value) { showToast("Es sind keine lesbaren Plandaten für den Export vorhanden."); break; }
      download(value, `klausurplaner-${localDate()}.json`, "application/json");
      break;
    }
    case "restore": loadFile("json"); break;
    case "import-calendar":
      if (state.children.length) loadFile("ics"); else editChild("", () => loadFile("ics"));
      break;
    case "export-calendar": {
      const events = state.events.filter((event) => !event.done);
      if (!events.length) { showToast("Es gibt keine offenen Termine für den Export."); break; }
      download(createCalendar(events, state.children), "klausurplaner.ics", "text/calendar;charset=utf-8");
      break;
    }
    case "notifications": {
      const enabled = state.settings.notifications && Notification.permission === "granted";
      if (!enabled && await Notification.requestPermission() !== "granted") {
        showToast("Browser-Berechtigung für Benachrichtigungen fehlt."); render(); break;
      }
      change({ ...state, settings: { ...state.settings, notifications: !enabled } }, enabled ? "Benachrichtigungen aus." : "Benachrichtigungen an.");
      checkReminders();
      break;
    }
  }
}

function checkReminders() {
  if (day !== localDate() && !editor.open) render();
  if (inDemo || !state.settings.notifications || typeof Notification === "undefined" || Notification.permission !== "granted") return;
  try {
    const key = "klausurplaner.sent-reminders.v1";
    const saved = JSON.parse(localStorage.getItem(key) ?? "[]");
    const sent = new Set(Array.isArray(saved) ? saved : []);
    const now = new Date();
    let changed = false;
    for (const event of state.events.filter(isUpcoming)) {
      if (event.reminderDays === null) continue;
      const date = reminderDate(event);
      const starts = event.time ? eventTime(event) : new Date(event.date + "T23:59:59");
      const trigger = Math.min(Number(new Date(date + "T08:00:00")), Number(starts) - 60_000);
      const id = `${event.id}:${date}:${event.date}:${event.time}`;
      if (now < trigger || now >= starts || sent.has(id)) continue;
      new Notification(event.title, { body: `${childById(event.childId).name} · ${dateLabel(event.date)} · ${period(event)}`, tag: id });
      sent.add(id);
      changed = true;
    }
    if (changed) localStorage.setItem(key, JSON.stringify([...sent].slice(-300)));
  } catch (error) {
    console.warn("Erinnerung konnte nicht angezeigt werden.", error);
  }
}

editorForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const handler = dialogSubmit;
  editorError.hidden = true;
  submitButton.disabled = true;
  try {
    if (!inDemo && dialogSnapshot !== storageSnapshot) {
      throw new Error("Ein anderer Tab hat den Plan geändert. Schließe den Dialog und öffne den Eintrag erneut.");
    }
    await handler(new FormData(editorForm));
    if (dialogSubmit === handler) editor.close();
  } catch (error) {
    editorError.textContent = error.message;
    editorError.hidden = false;
    editorError.focus();
  } finally {
    submitButton.disabled = false;
  }
});

document.addEventListener("click", (event) => {
  const control = event.target.closest("[data-action]");
  if (control) action(control.dataset.action, control.dataset.id || "").catch((error) => showToast(error.message));
});
document.addEventListener("input", (event) => {
  if (event.target.id === "filter-query") {
    filters.query = event.target.value;
    document.querySelector("#filtered-results").innerHTML = filterResults();
  }
});
document.addEventListener("change", (event) => {
  const { id, value } = event.target;
  if (["filter-child", "filter-kind", "filter-scope"].includes(id)) {
    filters[id.slice(7)] = value;
    document.querySelector("#filtered-results").innerHTML = filterResults();
  } else if (event.target.name === "childId" && editor.open) {
    const examPicker = editorForm.elements.namedItem("examId");
    if (examPicker) examPicker.innerHTML = examOptions(value, examPicker.value);
  } else if (id === "calendar-jump" && value && event.target.validity.valid) {
    goToDate(value);
    render();
    document.querySelector("#calendar-jump")?.focus();
  } else if (id === "calendar-child") {
    calendarChild = value;
    render();
    document.querySelector("#calendar-child")?.focus();
  }
});
window.addEventListener("hashchange", () => {
  if (location.hash === "#content") return;
  view = getView();
  render();
  content.focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
window.addEventListener("storage", (event) => {
  if (!inDemo && (!event.key || event.key === PLANNER_KEY)) {
    restoreBrowserState();
    if (!childById(filters.child)) filters.child = "";
    if (!childById(calendarChild)) calendarChild = "";
    render();
  }
});
window.addEventListener("focus", checkReminders);
restoreBrowserState();
render();
checkReminders();
setInterval(checkReminders, 30_000);
