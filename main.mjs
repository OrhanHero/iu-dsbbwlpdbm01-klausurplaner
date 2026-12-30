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
  projekt: "Projekt",
  problem: "Problem",
  umfrage: "Umfrage",
  markt: "Markt & Wettbewerb",
  geschaeftsmodell: "Business Model Canvas",
  ki: "KI-Nutzung",
  literatur: "Literatur",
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
        <div class="doc-hint"><p><strong>Einfach erklärt:</strong> Deine Daten bleiben nur auf diesem Gerät in diesem Browser. Es gibt kein Konto und kein Login. Öffnest du die App auf einem anderen Gerät (z. B. am Handy statt am Computer), ist der Plan dort zunächst leer. Zum Wechseln des Geräts oder Browsers: hier „JSON sichern“, die Datei auf das andere Gerät bringen und dort „JSON laden“. Löschst du die Browserdaten oder nutzt den privaten/Inkognito-Modus, können die Daten verloren gehen – vorher sichern.</p></div>
        <div class="actions">${button("JSON sichern", "backup", { small: true })}${button("JSON laden", "restore", { small: true })}</div>
      </section>
      <section class="panel">${panelHeader("Beispiele und Neustart")}
        <p>Der Beispielmodus öffnet fiktive Daten in einer eigenen Ansicht. „Plan zurücksetzen“ betrifft den gerade geöffneten Plan.</p>
        <div class="actions">${inDemo ? button("Zum Familienplan", "leave-demo", { small: true }) : button("Beispiel öffnen", "demo", { small: true })}${button("Plan zurücksetzen", "reset", { tone: "danger", small: true })}</div>
      </section>
    </div>`;
}

function docPanel(title, subtitle, body) {
  return `<section class="panel"><div class="doc-content">${panelHeader(title, subtitle)}${body}</div></section>`;
}

function docStub(title, subtitle, hint) {
  return `<section class="panel"><div class="doc-content">${panelHeader(title, subtitle)}<div class="doc-hint"><p>${text(hint)}</p></div></div></section>`;
}

function projektDoku() {
  const steckbrief = [
    ["Autor", "Orhan Kahraman"],
    ["Studiengang", "Betriebswirtschaftslehre, IU Internationale Hochschule"],
    ["Modul", "Digitale Business-Modelle (DSBBWLPDBM01)"],
    ["Thema", "Digitaler Klausurplaner für Eltern"],
    ["Zielgruppe", "Eltern mit schulpflichtigen Kindern (insb. weiterführende Schulen)"],
    ["Arbeitsform", "Einzelarbeit (genehmigte Sonderregelung)"],
    ["Empirische Methode", "anonymer Online-Umfragebogen statt Interviews (Sonderregelung)"],
    ["Doku-Stack", "Kiro + GitHub Markdown + PDF-Export für myCampus (7–10 Seiten, APA)"],
  ].map(([label, value]) => `<tr><th scope="row">${text(label)}</th><td>${text(value)}</td></tr>`).join("");

  const phasen = ["REAL PROBLEM", "REAL PEOPLE", "EVIDENCE", "DECISION", "BUSINESS MODEL", "TEST", "ITERATION"]
    .map((phase) => `<li>${text(phase)}</li>`).join("");

  const deliverables = [
    ["D1 Problem Brief", "fertig"],
    ["D2 Customer Evidence", "Konzept/Fragebogen fertig, echte Daten folgen"],
    ["D3 Business Model Landscape", "fertig"],
    ["D4 Business Model Canvas v1.0", "Entwurf (hypothesengetrieben)"],
  ].map(([deliverable, status]) => `<tr><td>${text(deliverable)}</td><td>${text(status)}</td></tr>`).join("");

  return page("Projektdokumentation", "Digitale Business-Modelle (DSBBWLPDBM01) · IU Internationale Hochschule") +
    `<section class="panel"><div class="doc-content">
      <div class="doc-hint"><p>Die oben erreichbare App ist der funktionsfähige Prototyp; die folgenden Seiten dokumentieren das Geschäftsmodell-Projekt dahinter.</p></div>
    </div></section>` +
    docPanel("Für die Betreuung", "",
      `<div class="doc-hint"><p>Der vollständige Quellcode und die Projektdateien sind öffentlich auf GitHub einsehbar: <a href="https://github.com/OrhanHero/iu-dsbbwlpdbm01-klausurplaner" target="_blank" rel="noopener">github.com/OrhanHero/iu-dsbbwlpdbm01-klausurplaner</a>.</p></div>`) +
    docPanel("Steckbrief", "", `<table class="doc-table"><tbody>${steckbrief}</tbody></table>`) +
    docPanel("IU-Phasenlogik", "", `<ol class="doc-phases">${phasen}</ol>`) +
    docPanel("Deliverable-Status", "",
      `<table class="doc-table"><thead><tr><th scope="col">Deliverable</th><th scope="col">Status</th></tr></thead><tbody>${deliverables}</tbody></table>
       <p class="doc-note">Der Umfragebogen ist Teil von D2.</p>`);
}

function projektProblem() {
  const kontext = [
    "Zielgruppe: Eltern mit schulpflichtigen Kindern (insb. weiterführende Schulen); besonders betroffen sind Haushalte mit mehreren Kindern und/oder berufstätige Eltern.",
    "Nutzungskontext: der familiäre Schulalltag während der Prüfungsphasen, in dem Klausurtermine, Lernumfänge und zeitliche Überschneidungen koordiniert werden müssen.",
  ].map((item) => `<li>${text(item)}</li>`).join("");

  const loesungen = [
    "Manuelles Übertragen von Terminen in den (digitalen oder analogen) Familienkalender.",
    "Nachfragen bei den Kindern, um Termine und Lernumfänge zu erfahren.",
    "Eltern-Chatgruppen (z. B. in Messengern) zum informellen Austausch.",
    "Nutzung schulzentrierter Apps (z. B. Untis, SchoolFox) mit teils passiven oder eingeschränkten Eltern-Ansichten.",
  ].map((item) => `<li>${text(item)}</li>`).join("");

  const defizite = [
    "Termine werden kurzfristig übersehen.",
    "Vorbereitungszeiten fehlen bzw. werden zu spät erkannt.",
    "Hoher organisatorischer Stress im Familienalltag.",
    "Informationen liegen dezentral und in unterschiedlichen Formaten vor.",
  ].map((item) => `<li>${text(item)}</li>`).join("");

  const hypothesen = [
    "H1: Eltern verlieren während der Prüfungsphasen regelmäßig den Überblick über Klausurtermine ihrer Kinder.",
    "H2: Die dezentrale Verteilung der Informationen über mehrere Kanäle ist eine Hauptursache des Problems.",
    "H3: Eltern nutzen für den Klausur-Überblick überwiegend keine spezialisierte, zentrale Lösung, sondern verteilte oder manuelle Behelfe (Schul-Apps mit eingeschränkter Elternsicht, Nachfragen, Chatgruppen, Zettel) – erhoben über Frage 2 und Frage 4. Die Qualitätsbewertung bestehender Apps erfolgt in der Marktanalyse, nicht über die Elternumfrage.",
    "H4: Das Problem verursacht spürbaren organisatorischen Stress und Mehraufwand im Familienalltag.",
    "H5 (Nutzungs- und Zahlungsbereitschaft): Es besteht Bereitschaft, eine zentrale, elternorientierte Lösung zu nutzen und ggf. dafür zu zahlen. H5a (Nutzungsbereitschaft) wird über Frage 5 erhoben, H5b (Zahlungsbereitschaft) verhaltensnah über Frage 6.",
  ].map((item) => `<li>${text(item)}</li>`).join("");

  return page("Problem", "Deliverable 1 – Problem Brief") +
    docPanel("Problem Statement (wörtlich)", "",
      `<blockquote class="doc-quote">Eltern von Schulkinder:innen haben im Schulalltag während der Prüfungsphasen das Problem, den Überblick über bevorstehende Klausurtermine, Lernumfänge und Überschneidungen ihrer Kinder zu verlieren, weil Klausurpläne dezentral über Zettel, unterschiedliche Schul-Apps (Untis, SchoolFox etc.) oder mündliche Informationen kommuniziert werden. Bisher wird dieses Problem durch manuelles Übertragen in den Familienkalender, Nachfragen bei den Kindern oder Eltern-Chatgruppen gelöst. Dabei besteht insbesondere das Defizit, dass Termine kurzfristig übersehen werden, Vorbereitungszeiten fehlen und hoher organisatorischer Stress im Familienalltag entsteht.</blockquote>`) +
    docPanel("Nutzungskontext & Zielgruppe", "",
      `<ul>${kontext}</ul>
       <h3>Bestehende Lösungen und Verhaltensweisen</h3><ul>${loesungen}</ul>
       <h3>Erkennbare Defizite</h3><ul>${defizite}</ul>`) +
    docPanel("Ausgangshypothesen", "noch nicht empirisch validiert",
      `<div class="doc-hint"><p>Die folgenden Punkte sind Hypothesen und noch nicht empirisch validiert. Sie werden über die Online-Umfrage (D2) überprüft.</p></div>
       <ul>${hypothesen}</ul>`);
}

function projektUmfrage() {
  function fragen(items, start) {
    return `<ol class="doc-questions" start="${start}">${items.map((item) => `<li>${text(item)}</li>`).join("")}</ol>`;
  }

  const konzept = [
    "Ziel: 20–40 anonyme Antworten von Eltern mit schulpflichtigen Kindern (insb. weiterführende Schulen).",
    "Methode: anonymer Online-Umfragebogen (Microsoft Forms), Dauer ca. 2 Minuten.",
    "Zweck: Validierung der Ausgangshypothesen H1–H5 (Problemrelevanz, Ursachen, Ausweichlösungen, Defizite, Lösungsbedarf).",
    "Anonymität & Datenschutz: Es werden keine personenbezogenen Daten (Name, Adresse, Geburtsdatum, Namen/Schulen realer Kinder) erhoben; die Antworten werden ausschließlich aggregiert ausgewertet.",
    "Umfang: bewusst schlank gehalten – 7 Fragen (6 Pflicht plus eine optionale offene Frage). Ein guter Fragebogen enthält nicht möglichst viele, sondern gezielte Fragen und senkt so die Abbruchquote (vgl. Steiner & Benesch, 2021).",
    "Skalen: Die Zustimmungsfragen nutzen eine 5-stufige Likert-Skala (1 = trifft überhaupt nicht zu, 5 = trifft voll zu) (vgl. Steiner & Benesch, 2021).",
  ].map((item) => `<li>${text(item)}</li>`).join("");

  const fragenliste = [
    'Abschnitt 1 – Screening (Pflicht, Auswahl): "Haben Sie mindestens ein schulpflichtiges Kind?" (Ja / Nein; bei "Nein" Umfrageende) — Zweck: Screening.',
    'Abschnitt 2 – Informationskanäle (Pflicht, Mehrfachauswahl): "Wie erfahren Sie normalerweise von Klausur- und Prüfungsterminen Ihrer Kinder?" (Schul-App z. B. Untis/SchoolFox / Zettel oder Hefte / mündlich vom Kind / Eltern-Chatgruppe / E-Mail der Schule / Sonstiges) — Zweck: H2 (dezentrale Kanäle); H3 (keine zentrale Lösung im Einsatz).',
    'Abschnitt 3 – Belastung (Pflicht, Bewertung 1–5): "Wie sehr stimmen Sie zu: Die Organisation der Prüfungsphasen meiner Kinder stresst mich." (1 = stimme gar nicht zu, 5 = stimme voll zu) — Zweck: H1/H4.',
    'Abschnitt 4 – Heutiges Vorgehen (Pflicht, Mehrfachauswahl): "Wie behalten Sie die Klausurtermine Ihrer Kinder aktuell im Blick?" (in den Familienkalender übertragen / bei den Kindern nachfragen / Eltern-Chatgruppen / Schul-App / gar nicht / Sonstiges) — Zweck: bestehende Lösung/Defizit; H3 (keine zentrale Lösung im Einsatz).',
    'Abschnitt 5 – Lösungsbedarf (Pflicht, Bewertung 1–5): "Wie sehr stimmen Sie zu: Eine App, die alle Klausurtermine meiner Kinder an einem Ort bündelt, wäre für mich hilfreich." (1 = stimme gar nicht zu, 5 = stimme voll zu) — Zweck: H5a (Nutzungsbereitschaft).',
    'Abschnitt 5 – Zahlungsbereitschaft (Pflicht, Auswahl): "Haben Sie schon einmal Geld für eine App oder ein Hilfsmittel zur Familien- oder Lernorganisation ausgegeben?" (Ja / Nein / Weiß nicht) — Zweck: H5b (verhaltensnahe Zahlungsbereitschaft).',
    'Optional (offene Antwort): "Was müsste eine ideale Lösung leisten? (optional)" — Zweck: qualitativer O-Ton.',
  ].map((item) => `<li>${text(item)}</li>`).join("");

  return page("Umfrage", "Teil von Deliverable 2 – Umfragebogen & Befragungskonzept") +
    docPanel("Umfrage ist live", "Status: die Umfrage sammelt aktuell anonyme Antworten.",
      `<div class="doc-content"><p><a class="button button-primary" href="https://forms.cloud.microsoft/e/PKc4b2K17L" target="_blank" rel="noopener noreferrer">Zur Umfrage (Microsoft Forms)</a> <a class="button button-results" href="https://forms.cloud.microsoft/Pages/AnalysisPage.aspx?AnalyzerToken=Nmch3F6oOjp7X7PQ1vWBAuY97cVG70fD&id=_skZ9LD3h02-6OjfshkMqwEzDRX6vXFIo1_ClgfPTMpURVg0RTZaME5LSkhVMFVEUEVQR01WTk1SVi4u" target="_blank" rel="noopener noreferrer">Live-Ergebnisse (Zusammenfassung)</a></p><p>Die Ergebnis-Zusammenfassung zeigt nur aggregierte, anonyme Auswertungen.</p></div>`) +
    docPanel("Befragungskonzept", "", `<ul>${konzept}</ul>`) +
    docPanel("Fragenkatalog", "7 Fragen, davon 6 Pflicht plus eine optionale offene Frage",
      `<ul class="doc-questions">${fragenliste}</ul>`) +
    docPanel("Hinweis zur Zahlungsbereitschaft", "",
      `<div class="doc-content"><p>Die Zahlungsbereitschaft wird verhaltensnah über Frage 6 erhoben (tatsächliches früheres Zahlungsverhalten), weil das methodisch zuverlässiger ist als eine abstrakte Preisfrage. Eine konkrete Preis-/Produkttest-Erhebung ist für eine spätere Testphase (Phase VI, z. B. Fake-Door- oder Preisexperiment) vorgesehen.</p></div>`) +
    `<section class="panel"><div class="doc-content"><div class="doc-hint"><p>Ergebnisse (Customer Evidence) folgen nach der Datenerhebung. Es liegen noch KEINE echten Umfragedaten vor (IU-Regel: keine synthetischen Primärdaten).</p></div></div></section>`;
}

function projektMarkt() {
  const kategorieA = [
    "Schulmanager Online (schulmanager-online.de): modulare Plattform für Schulen mit nach eigenen Angaben über 4.000 Schulen und 33 Modulen; relevant u. a. das Modul \u201EKlassenarbeiten – Alle Klassenarbeiten auf einen Blick\u201C und ein zentraler Kalender. Quelle: Anbieter-Website, abgerufen im Projektverlauf.",
    "Sdui (sdui.de): Teil von \u201ESeven Education\u201C, positioniert als vernetzte Bildungsplattform in drei Suites (Schulverwaltung; Kommunikation; Lernmanagement), DSGVO-konform; belegte B2B-Beispiele: Saarland (OSS-Messenger auf Sdui-Basis) und Stadt Solingen (Empfehlung als Standard). Quelle: Anbieter-Website, abgerufen im Projektverlauf.",
    "SchoolFox (foxeducation.com/schoolfox): Schulkommunikations-App mit digitalem Klassenbuch, Zahlungsmanagement FoxPay sowie Übersetzung in über 46 Sprachen. Quelle: Anbieter-Website, abgerufen im Projektverlauf.",
    "WebUntis / Untis (untis.com): schulzentrierte Plattform für Schulen, Schulträger und Länder mit Stunden-/Vertretungsplanung, Klassenbuch, Schulkommunikation, Schulverwaltung sowie Termin-/Ressourcen- und Zahlungsverwaltung. Das Geschäftsmodell ist B2B-Lizenzierung (Kunde ist die Schule bzw. der Träger); für Erziehungsberechtigte ist die Nutzung kostenlos, der Zugang wird über die bestehende Schullizenz freigeschaltet. Konkrete Lizenzpreise werden öffentlich nicht beziffert; die genaue Preis-/Tarifstruktur bleibt daher Annahme (noch nicht validiert). Quelle: Anbieter-Website untis.com, abgerufen im Projektverlauf.",
  ].map((item) => `<li>${text(item)}</li>`).join("");

  const kategorieB = [
    "TimeTree (timetreeapp.com): geteilter Familien-/Gruppenkalender im Freemium-Modell: Gratis-Version werbefinanziert; TimeTree Premium 2,99 €/Monat (erster Monat gratis; Preise regionsabhängig). Quelle: TimeTree Premium, App Store (DE), abgerufen im Projektverlauf.",
    "Google/Apple Familienkalender: für Endnutzer kostenlos; Monetarisierung indirekt über Plattform-Ökosystem und Gerätebindung (Hidden Revenue).",
  ].map((item) => `<li>${text(item)}</li>`).join("");

  const kategorieC = [
    "Analoge Wandkalender, Hausaufgabenhefte, WhatsApp-Elterngruppen, Kühlschranknotizen: etablierte Verhaltensweisen ohne eigentliches Geschäftsmodell und ohne Monetarisierung.",
  ].map((item) => `<li>${text(item)}</li>`).join("");

  const kategorieD = [
    "SchulPlaner (Eltern-Modus): Schüler-/Eltern-App für Stundenplan, Hausaufgaben, Noten und Prüfungen; über den Eltern-Modus erhalten Eltern Einblick in die Schulorganisation ihrer Kinder inkl. Geschwister-Unterstützung. Grundfunktionen kostenlos (werbefinanziert); SchulPlaner Pro 1,99 €/Monat, 7,99 €/Jahr oder 22,99 € einmalig (Lifetime). Elternnah, aber an das Kind-Gerät / iCloud gebunden und auf das Apple-Ökosystem beschränkt. Quelle: Anbieter-Website bzw. App-Store-Eintrag (de), abgerufen im Projektverlauf.",
    "FamilyPlan: elternzentrierter Familienplaner, der Termine, Aktivitäten und Aufgaben pro Kind in einem gemeinsamen Kalender bündelt. Kostenlos ladbar mit optionalem Premium-Abo; FamilyPlan Premium 3,99 €/Monat oder 39,99 €/Jahr (Familienpreis), 30 Tage gratis. Bündelt bereits Termine pro Kind, ist aber ein Voll-Familienkalender ohne schul- oder klausurspezifische Logik. Quelle: Anbieter-Website bzw. App-Store-Eintrag (de), abgerufen im Projektverlauf.",
    "FamilyWall: elternzentrierte Familien-App mit gemeinsamem Kalender und Zusatzfunktionen (Aufgaben, Einkauf, Standort); Termine pro Familienmitglied/Kind an einem Ort. Kostenlose Basis mit optionalem Premium-Abo; FamilyWall Premium 4,99 €/Monat oder 39,99 €/Jahr, nach 30 Tagen gratis. Elternzentriert und kind-bündelnd, aber ebenfalls ein generischer Voll-Familienkalender ohne Klausur-/Lernfokus. Quelle: Anbieter-Website bzw. App-Store-Eintrag (de), abgerufen im Projektverlauf.",
    "Schulplaner von Dal Cin: Schulplaner-App für Stundenplan, Hausaufgaben, Noten und Prüfungen; mehrere Kinderprofile anlegbar, sodass Eltern mehrere Kinder abbilden können. Kostenlos (werbefinanziert) mit optionalen In-App-Käufen (Beträge variieren). Erlaubt mehrere Kinder, ist aber gerätegebunden auf Android. Quelle: Anbieter-Website bzw. App-Store-Eintrag (de), abgerufen im Projektverlauf.",
  ].map((item) => `<li>${text(item)}</li>`).join("");

  const marktlogik = [
    ["WebUntis / Untis", "B2B-Lizenz / SaaS-Plattform, Lock-in", "Lizenz-/Vertragsmodelle mit Schulen/Trägern/Ländern; für Eltern kostenlos (konkrete Preise: Annahme, noch nicht validiert)"],
    ["SchoolFox", "B2B-SaaS, Lock-in, teils Hidden/Transaktions-Revenue (FoxPay)", "Lizenz gegenüber Schulen/Städten; FoxPay als Zahlungsmanagement"],
    ["Sdui", "B2B-SaaS-Plattform, Lock-in", "Lizenz-/Vertragsmodelle mit Schulen, Kommunen, Ministerien"],
    ["Schulmanager Online", "B2B-SaaS, modular (Baukasten), Lock-in / Long Tail", "Lizenz je Schule; modular zubuchbar, kostenlos testbar"],
    ["TimeTree", "Freemium + werbefinanziert", "Werbung (Gratis) + Premium-Abo (2,99 €/Monat, erster Monat gratis)"],
    ["Google/Apple Familienkalender", "Plattform / Ökosystem, Hidden Revenue, Lock-in", "Indirekt über Gerätebindung und Ökosystem (für Endnutzer kostenlos)"],
    ["SchulPlaner (Eltern-Modus)", "Freemium + werbefinanziert", "Werbung (Gratis) + Pro-Kauf (1,99 €/Monat, 7,99 €/Jahr oder 22,99 € Lifetime)"],
    ["FamilyPlan", "Freemium + Abo", "Premium-Abo (3,99 €/Monat oder 39,99 €/Jahr, Familienpreis)"],
    ["FamilyWall", "Freemium + Abo", "Premium-Abo (4,99 €/Monat oder 39,99 €/Jahr)"],
    ["Schulplaner von Dal Cin", "Freemium + werbefinanziert", "Werbung (Gratis) + optionale In-App-Käufe (Beträge variieren)"],
    ["Substitute (analog/informell)", "Kein Geschäftsmodell", "Keine Monetarisierung"],
  ].map(([objekt, muster, capture]) => `<tr><td>${text(objekt)}</td><td>${text(muster)}</td><td>${text(capture)}</td></tr>`).join("");

  const vergleich = [
    ["Kategorie A (B2B-Schul-Apps)", "nein", "ja", "nein", "nein"],
    ["Kategorie B (B2C-Familien-Apps)", "ja", "nein", "nein", "nein"],
    ["Kategorie C (Substitute)", "ja", "teilweise", "nein", "nein"],
    ["Kategorie D (Eltern-/Familien-Schulplaner)", "ja", "teilweise", "teilweise (pro Kind, nicht app-übergreifend)", "nein"],
    ["Geplante Lösung (Klausurplaner)", "ja", "ja", "ja", "ja"],
  ].map(([objekt, eltern, schul, uebergreifend, kollision]) => `<tr><td>${text(objekt)}</td><td>${text(eltern)}</td><td>${text(schul)}</td><td>${text(uebergreifend)}</td><td>${text(kollision)}</td></tr>`).join("");

  return page("Markt & Wettbewerb", "Deliverable 3 – Business Model Landscape") +
    docPanel("Einleitung & Methodik", "",
      `<p>Die Analyse ordnet den geplanten Klausurplaner als Geschäftsmodell in die Marktlandschaft ein, entlang von fünf Kriterien:</p>
       <ol>
         <li>Zielgruppen & Value Proposition</li>
         <li>Kanäle & Kundenbeziehungen</li>
         <li>Erlös- & Kostenlogik</li>
         <li>Partner & Ressourcen</li>
         <li>Digitale Skalierung / Daten / Netzwerkeffekte</li>
       </ol>
       <div class="doc-hint"><p>Belegte Angaben stammen aus öffentlich zugänglichen Anbieter-Websites (abgerufen im Projektverlauf). Aussagen darüber hinaus sind als \u201EAnnahme (noch nicht validiert)\u201C markiert. Es werden keine Nutzerzahlen, Preise oder Marktanteile erfunden.</p></div>`) +
    docPanel("Kategorie A – Direkte B2B-Schul-Apps", "WebUntis, SchoolFox, Sdui, Schulmanager Online", `<ul>${kategorieA}</ul>`) +
    docPanel("Kategorie B – Indirekte B2C-Familien-Apps", "TimeTree, Google-/Apple-Familienkalender", `<ul>${kategorieB}</ul>`) +
    docPanel("Kategorie C – Substitute (analog & informell)", "", `<ul>${kategorieC}</ul>`) +
    docPanel("Kategorie D – Eltern-/Familien-Schulplaner", "SchulPlaner (Eltern-Modus), FamilyPlan, FamilyWall, Schulplaner von Dal Cin",
      `<p>Elternzentrierte Planer, die Termine pro Kind bündeln, und damit die thematisch nächsten Wettbewerber. Preise in Euro, Store-Region Deutschland.</p>
       <ul>${kategorieD}</ul>
       <p class="doc-note">Opportunity-Hinweis (noch nicht validiert): Diese elternzentrierten Planer bündeln bereits Termine pro Kind, doch keiner kombiniert zugleich eine kindübergreifende Kollisions-Erkennung von Klausurterminen, einen Prüfungsvorbereitungs-Fokus und Unabhängigkeit von Schul-IT und Kind-Gerät. Das ist eine noch nicht validierte Opportunity.</p>`) +
    docPanel("Business-Model-Typen / Marktlogik", "",
      `<table class="doc-table"><thead><tr><th scope="col">Analyseobjekt</th><th scope="col">Dominierendes Muster</th><th scope="col">Monetarisierung (Capture)</th></tr></thead><tbody>${marktlogik}</tbody></table>
       <p class="doc-note">Kursmuster: Subscription, Freemium, Werbe-/Hidden Revenue, Long Tail und Lock-in (vgl. Gassmann, Frankenberger &amp; Choudury, 2021). DVC-Hinweis: In Kategorie A fällt das Capture auf der Schulseite an, während der Wert bei Eltern und Schülern entsteht.</p>`) +
    docPanel("Value-Proposition-Vergleich", "",
      `<table class="doc-table"><thead><tr><th scope="col">Angebot</th><th scope="col">elternzentriert?</th><th scope="col">Schul-/Lernbezug?</th><th scope="col">kind-/app-übergreifend?</th><th scope="col">Kollisions-Erkennung + Prüfungsfokus?</th></tr></thead><tbody>${vergleich}</tbody></table>`) +
    docPanel("Opportunity", "als Hypothese, noch nicht validiert",
      `<div class="doc-hint"><p>Opportunity-Hypothese (noch nicht validiert): elternzentrierte, schul- und app-übergreifende Bündelung der Klausur- und Lerntermine über mehrere Kinder hinweg – inklusive Erkennung von Überschneidungen und proaktiver Erinnerung an Vorbereitungszeiten.</p><p>Ehrliche Einordnung: Es gibt inzwischen elternzentrierte Planer (Kategorie D), die Termine pro Kind bündeln. Die Opportunity ist dadurch schärfer, nicht verschwunden: Keiner dieser Anbieter kombiniert zugleich eine kindübergreifende Kollisions-Erkennung von Klausurterminen, einen Prüfungsvorbereitungs-Fokus und Unabhängigkeit von Schul-IT und Kind-Gerät.</p></div>`);
}

function projektBMC() {
  const felder = [
    ["Customer Segments", "Eltern mit schulpflichtigen Kindern (insb. weiterführende Schulen); besonders relevant: Haushalte mit mehreren Kindern und/oder berufstätige Eltern."],
    ["Value Proposition", "Zentrale, elternorientierte Übersicht aller Klausurtermine, Lernumfänge und Überschneidungen – weniger organisatorischer Stress, rechtzeitige Vorbereitung, keine kurzfristig übersehenen Termine (vgl. Osterwalder, Pigneur, Bernarda & Smith, 2014)."],
    ["Channels", "App-Stores, Elternnetzwerke sowie ggf. Kooperationen mit Schulen/Elternvertretungen."],
    ["Customer Relationships", "Self-Service mit proaktiven Erinnerungen; vertrauensbasiert über Datenschutz und Anonymität."],
    ["Key Activities", "Bündelung von Terminen aus mehreren Kanälen, automatische Erinnerungen, Erkennung von Überschneidungen, Mehr-Kinder-Ansicht; Hypothese: Import/Abgleich aus bestehenden Schul-Apps (technische Machbarkeit noch zu prüfen)."],
    ["Key Resources", "Entwicklungs-/Produktteam, sichere Dateninfrastruktur, strukturierte Termindaten für Automatisierung."],
    ["Key Partners", "Schulen/Elternvertretungen; ggf. Anbieter bestehender Schul-Apps für Schnittstellen."],
    ["Cost Structure", "Entwicklung & Betrieb (Hosting), Support, Datenschutz-Compliance."],
    ["Revenue Streams", "Hypothese: Freemium mit Abo (monatlich/jährlich) für Zusatzfunktionen. Die Zahlungsbereitschaft wird in der Umfrage (Abschnitt 5) erhoben."],
  ].map(([titel, inhalt]) => `<div class="bmc-cell"><h3>${text(titel)}</h3><p>${text(inhalt)}</p></div>`).join("");

  return page("Business Model Canvas", "Deliverable 4 – BMC v1.0") +
    `<section class="panel"><div class="doc-content">
       <div class="doc-hint"><p>Business Model Canvas v1.0 – entstanden VOR der Datenerhebung (vgl. Osterwalder &amp; Pigneur, 2011). Alle Einträge sind Hypothesen, noch nicht validiert.</p></div>
       <div class="bmc-grid">${felder}</div>
     </div></section>`;
}

function projektKI() {
  const protokoll = [
    ["Repository-Grundgerüst und Projektdokumentation (README, PROJECT_CONTEXT, AI_USAGE_LOG, docs/01–05)", "Kiro", "Anlegen der Datei- und Verzeichnisstruktur sowie Erstentwürfe der Markdown-Deliverables auf Basis des vorgegebenen Projektkontexts", "Verändert: Entwürfe geprüft und an die Terminologie sowie das wörtliche Problem Statement angepasst; keine erfundenen empirischen Daten übernommen"],
    ["Deliverable 3 (Business Model Landscape) inkl. Recherche öffentlicher Wettbewerber-Websites (Sdui, Schulmanager Online, SchoolFox, TimeTree)", "Kiro", "Strukturierung der Markt- und Wettbewerbsanalyse und Zusammentragen öffentlich zugänglicher Anbieterangaben als Faktenbasis", "Verändert: belegte Angaben übernommen, unsichere als Annahme/Hypothese gekennzeichnet; keine erfundenen Zahlen"],
    ["Kontextdatei NOTEBOOKLM_CONTEXT.md", "Kiro", "Konsolidierung des gesamten Projektkontexts in einer in sich geschlossenen Datei als alleinige Quelle für Google NotebookLM", "Verändert: gegen die Repository-Dateien auf Konsistenz (Terminologie, Deliverable-Nummern) geprüft; keine PII, Annahmen als Hypothese markiert"],
    ["Projektdokumentations-Website und additive Integration der Doku in die Live-App (gh-pages)", "Kiro", "Aufbau einer statischen HTML/CSS/JS-Doku-Website und ergänzende Einbindung der Projektdoku in die bestehende App, ohne deren Funktionalität zu verändern", "Verändert/übernommen: Inhalte aus den Deliverables redaktionell geprüft; nur additive Ergänzungen, keine externen Abhängigkeiten, keine PII"],
    ["Verschlankung der Umfrage auf 6 Fragen und Microsoft-Forms-Anleitung (docs/forms_anleitung.md)", "Kiro", "Reduktion des Fragenkatalogs auf je eine Frage pro Abschnitt (5 Pflicht plus 1 optionale offene Frage) und Erstellung einer manuellen Anlege-Anleitung", "Verändert: zuvor erzeugter, untauglicher Datei-Schnellimport verworfen und durch die manuelle Anleitung ersetzt"],
    ["Aktualisierung der Repo-Dokumentation (README, AI_USAGE_LOG, PROJECT_CONTEXT, HANDOVER)", "Kiro", "Abgleich von Repository-Struktur, Deliverable-Nummerierung, Live-Links und Statusangaben mit dem tatsächlichen Projektstand", "Verändert: Angaben gegen den realen Stand geprüft; keine Aussagen verfälscht, keine PII, keine erfundenen Primärdaten"],
    ["Erweiterung der Umfrage auf 7 Fragen (neue verhaltensnahe Zahlungsbereitschaftsfrage F6) und konsistente Aktualisierung der Doku", "Kiro", "Nachziehen der Doku an die in Microsoft Forms ergänzte 7. Frage; Schärfung von H5 in H5a (Nutzung, F5) und H5b (Zahlung, F6)", "Verändert: Fragetexte über alle Dateien konsistent gehalten; keine echten Antwortdaten, keine PII (CSV bleibt Vorlage mit Platzhaltern)"],
    ["Aufnahme und Dokumentation der Literaturquellen (Literaturverzeichnis und In-Text-Belege in projektbericht.md, literatur.md und der Literatur-Ansicht der Webseite)", "Kiro", "Einordnung der vom Projektinhaber bereitgestellten Quellen, Relevanzprüfung, Formatierung nach IU-APA und dezente In-Text-Belege sowie Klärung bibliografischer Details", "Verändert/übernommen nach Prüfung durch den Projektinhaber: alle Quellen vom Projektinhaber bereitgestellt; keine Quellen, Seitenzahlen oder Inhalte erfunden; KI-Inhalte nicht als Primärdaten verwendet"],
    ["Elternzentrierte Überarbeitung der Marktanalyse (Deliverable 3): neue Kategorie D (Eltern-/Familien-Schulplaner: SchulPlaner-Eltern-Modus, FamilyPlan, FamilyWall, Dal Cin), Präzisierung der Eltern-Zugänge in Kategorie A, Korrektur des TimeTree-Preises von US-Dollar auf den verifizierten deutschen App-Store-Preis (2,99 €/Monat), zusätzliche Vergleichsspalte Kollisions-Erkennung + Prüfungsfokus sowie belegte Neufassung des WebUntis/Untis-Eintrags (untis.com; für Eltern kostenlos über die Schullizenz)", "Kiro", "Strukturierung der elternfokussierten Wettbewerbsgruppen, Abgleich der vom Projektinhaber recherchierten Anbieterangaben und Euro-Preise (Store-Region Deutschland), Einarbeitung der Korrekturen in Bericht und Live-App sowie Ablage der Untis-Belegführung als reine Recherche-Notiz ohne Literaturverzeichnis-Eintrag", "Verändert/übernommen nach Prüfung durch den Projektinhaber: Preise und Anbieterangaben vom Projektinhaber aus offiziellen Store-/Hersteller-Quellen bereitgestellt und verifiziert (u. a. TimeTree-Preis per App-Store-Screenshot); keine Preise oder Zahlen durch die KI erfunden; nicht öffentlich bezifferte Lizenzpreise ausdrücklich als Annahme markiert; keine PII"],
  ].map(([schritt, werkzeug, zweck, status]) => `<tr><td>${text(schritt)}</td><td>${text(werkzeug)}</td><td>${text(zweck)}</td><td>${text(status)}</td></tr>`).join("");

  const grundsaetze = [
    "KI-Ausgaben werden geprüft und redigiert, nicht ungeprüft übernommen.",
    "Empirische Primärdaten werden NICHT von KI erzeugt.",
    "Annahmen und Hypothesen werden explizit als solche gekennzeichnet.",
    "Es werden keine echten personenbezogenen Daten in das öffentliche Repository übernommen.",
  ].map((item) => `<li>${text(item)}</li>`).join("");

  return page("KI-Nutzung", "IU-Pflichtdokumentation des KI-Einsatzes") +
    docPanel("Überblick", "",
      `<p>Dieses Log dokumentiert nachvollziehbar, an welchen Arbeitsschritten KI-Werkzeuge eingesetzt wurden, wofür sie genutzt wurden und wie das Ergebnis geprüft wurde (übernommen, verändert oder verworfen).</p>`) +
    docPanel("Einsatzprotokoll", "",
      `<table class="doc-table"><thead><tr><th scope="col">Arbeitsschritt</th><th scope="col">KI-Werkzeug</th><th scope="col">Wofür eingesetzt?</th><th scope="col">Übernommen/verändert/verworfen</th></tr></thead><tbody>${protokoll}</tbody></table>`) +
    docPanel("Grundsätze", "", `<ul>${grundsaetze}</ul>`) +
    docPanel("Abschlussreflexion", "",
      `<div class="doc-hint"><p>Wird am Projektende ausgefüllt.</p></div>`);
}

function projektLiteratur() {
  const quellen = [
    "DAK. (2025). Tägliche digitale Mediennutzungsdauer unter Schulkindern in Deutschland nach Klassenstufen in den Jahren 2024 und 2025 (in Stunden pro Tag). Statista.",
    "Eckert, J., Hinz, O. & Skiera, B. (2009). Long Tail. Die Betriebswirtschaft, 69(6), 761–765.",
    "Elberse, A. (2008). Should you invest in the Long Tail? Harvard Business Review, 86(7/8), 88–96.",
    "Gassmann, O., Frankenberger, K. & Choudury, M. (2021). Geschäftsmodelle entwickeln: 55+ innovative Konzepte mit dem St. Galler Business Model Navigator (3., überarb. u. erw. Aufl.). Hanser.",
    "Kandolf, T. (2016). Geschäftsmodellentwicklung für Start-up Unternehmen. In P. Granig, E. Hartlieb & D. Lingenhel (Hrsg.), Geschäftsmodellinnovationen: Vom Trend zum Geschäftsmodell (S. 79–91). Springer Gabler.",
    "Osterwalder, A. & Pigneur, Y. (2011). Business Model Generation: Ein Handbuch für Visionäre, Spielveränderer und Herausforderer. Campus.",
    "Osterwalder, A., Pigneur, Y., Bernarda, G. & Smith, A. (2014). Value Proposition Design: How to Create Products and Services Customers Want. Wiley.",
    "Schwarz-Musch, A. (2016). Customer Centered Innovation: Einbeziehung von Kunden in den Innovationsprozess. In P. Granig, E. Hartlieb & D. Lingenhel (Hrsg.), Geschäftsmodellinnovationen: Vom Trend zum Geschäftsmodell (S. 95–105). Springer Gabler.",
    "Statista Market Insights. (2026). App-Markt Bildung: Umsatz, Nutzer und Downloads in Deutschland 2017–2030. Statista.",
    "Steiner, E. & Benesch, M. (2021). Der Fragebogen: Von der Forschungsidee zur SPSS-Auswertung (5., aktual. u. überarb. Aufl.). facultas.",
  ].map((item) => `<li>${text(item)}</li>`).join("");

  return page("Literatur", "Grundlagen- und Marktquellen · APA (IU-Format)") +
    docPanel("Literaturverzeichnis", "", `<ul>${quellen}</ul>`) +
    docPanel("Hinweis zum Zitierformat", "",
      `<div class="doc-hint"><p>Die Quellen sind nach APA im IU-Format angegeben; bei Online-Quellen wird nach IU-Vorgabe kein Abrufdatum genannt. Aufgenommen sind die Grundlagenquellen; die eigenen Umfragedaten sind Primärdaten (Anhang) und keine Fremdquelle.</p></div>`);
}

function render() {
  const pages = {
    uebersicht: dashboard, kalender: calendar, termine: appointments, kinder: childrenView, daten: settingsView,
    projekt: projektDoku, problem: projektProblem, umfrage: projektUmfrage, markt: projektMarkt, geschaeftsmodell: projektBMC, ki: projektKI,
    literatur: projektLiteratur,
  };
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
