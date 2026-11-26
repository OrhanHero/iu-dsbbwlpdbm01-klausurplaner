const STORAGE_KEY = "klausurplaner.v1";
const VERSION = 1;
const REMINDER_DAYS = new Set([0, 1, 2, 3, 7]);
const ID_PATTERN = /^[a-zA-Z0-9_-]{1,128}$/;
const DATE_PATTERN = /^([0-9]{4})-([0-9]{2})-([0-9]{2})$/;
const TIME_PATTERN = /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/;

export const COLORS = Object.freeze([
  "#7657d2",
  "#17877f",
  "#b4721c",
  "#386abf",
  "#ba5283",
  "#548050",
]);

export function emptyState() {
  return {
    version: VERSION,
    children: [],
    events: [],
    settings: { notifications: false },
    demo: false,
  };
}

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function readText(value, label, { required = false, max = 400 } = {}) {
  if (!required && value === undefined) return "";
  if (typeof value !== "string") throw new Error(label + " muss ein Text sein.");
  const result = value.trim();
  if (required && !result) throw new Error(label + " fehlt.");
  if (result.length > max) throw new Error(label + " ist zu lang.");
  return result;
}

function readId(value, label, { optional = false } = {}) {
  if (optional && (value === undefined || value === "")) return "";
  if (typeof value !== "string" || !ID_PATTERN.test(value)) {
    throw new Error(label + " ist ungültig.");
  }
  return value;
}

function readBoolean(value, label, otherwise) {
  if (value === undefined && otherwise !== undefined) return otherwise;
  if (typeof value !== "boolean") throw new Error(label + " ist ungültig.");
  return value;
}

function readTime(value, label) {
  if (value === "" || value === undefined) return "";
  if (typeof value !== "string" || !TIME_PATTERN.test(value)) {
    throw new Error(label + " ist ungültig.");
  }
  return value;
}

function parseLocalDate(iso) {
  const match = typeof iso === "string" && DATE_PATTERN.exec(iso);
  if (!match) throw new Error("Das Datum muss im Format JJJJ-MM-TT vorliegen.");

  const [, yearText, monthText, dayText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const date = new Date(0);
  date.setHours(12, 0, 0, 0);
  date.setFullYear(year, month - 1, day);
  if (
    year < 1 ||
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    throw new Error("Das eingegebene Datum gibt es nicht.");
  }
  return date;
}

function normalizeChild(child) {
  if (!isRecord(child)) throw new Error("Ein Kinderprofil ist ungültig.");
  if (typeof child.color !== "string" || !/^#[a-fA-F0-9]{6}$/.test(child.color)) {
    throw new Error("Die Farbe eines Kinderprofils ist ungültig.");
  }
  return {
    id: readId(child.id, "Die Profil-ID"),
    name: readText(child.name, "Der Name", { required: true, max: 100 }),
    color: child.color.toLowerCase(),
    grade: readText(child.grade, "Die Klassenangabe", { max: 40 }),
  };
}

function normalizeEvent(event) {
  if (!isRecord(event)) throw new Error("Ein Termin ist ungültig.");
  if (event.kind !== "exam" && event.kind !== "study") {
    throw new Error("Die Terminart ist ungültig.");
  }
  parseLocalDate(event.date);
  const time = readTime(event.time, "Die Startzeit");
  const endTime = readTime(event.endTime, "Die Endzeit");
  if (endTime && (!time || endTime <= time)) {
    throw new Error("Die Endzeit muss nach der Startzeit liegen.");
  }
  const reminderDays = event.reminderDays === undefined ? null : event.reminderDays;
  if (reminderDays !== null && !REMINDER_DAYS.has(reminderDays)) {
    throw new Error("Die Vorlaufzeit für die Erinnerung ist ungültig.");
  }
  const examId = readId(event.examId, "Die ID der verknüpften Klausur", { optional: true });
  if (event.kind === "exam" && examId) {
    throw new Error("Nur Lernzeiten können einer Klausur zugeordnet werden.");
  }
  return {
    id: readId(event.id, "Die Termin-ID"),
    kind: event.kind,
    childId: readId(event.childId, "Die Profil-ID"),
    title: readText(event.title, "Der Titel", { required: true, max: 200 }),
    date: event.date,
    time,
    endTime,
    notes: readText(event.notes, "Die Notizen", { max: 10000 }),
    topic: readText(event.topic, "Die Themen", { max: 4000 }),
    source: readText(event.source, "Die Quelle", { max: 500 }),
    reminderDays,
    done: readBoolean(event.done, "Der Status des Termins", false),
    examId,
    importKey: readText(event.importKey, "Die Importkennung", { max: 2000 }),
  };
}

export function normalizeState(raw) {
  if (!isRecord(raw)) throw new Error("Die Sicherung enthält keine gültigen Planerdaten.");
  if (raw.version !== VERSION) throw new Error("Diese Sicherungsversion wird nicht unterstützt.");
  if (!Array.isArray(raw.children) || !Array.isArray(raw.events) || !isRecord(raw.settings)) {
    throw new Error("In der Sicherung fehlen Profile, Termine oder Einstellungen.");
  }

  const children = Array.from(raw.children, normalizeChild);
  const events = Array.from(raw.events, normalizeEvent);
  const profileIds = new Set(children.map((child) => child.id));
  const eventsById = new Map(events.map((event) => [event.id, event]));
  if (profileIds.size !== children.length || eventsById.size !== events.length) {
    throw new Error("Die Sicherung enthält doppelte IDs.");
  }

  for (const event of events) {
    if (profileIds.has(event.id)) throw new Error("Die Sicherung enthält doppelte IDs.");
    if (!profileIds.has(event.childId)) {
      throw new Error("Ein Termin verweist auf ein fehlendes Kinderprofil.");
    }
    if (event.examId) {
      const exam = eventsById.get(event.examId);
      if (exam?.kind !== "exam" || exam.childId !== event.childId) {
        throw new Error("Eine Lernzeit verweist auf eine fehlende oder unpassende Klausur.");
      }
    }
  }

  return {
    version: VERSION,
    children,
    events,
    settings: { notifications: readBoolean(raw.settings.notifications, "Die Benachrichtigungseinstellung") },
    demo: readBoolean(raw.demo, "Der Kennzeichner für Beispieldaten", false),
  };
}

export function loadState(storage) {
  let stored;
  try {
    stored = storage.getItem(STORAGE_KEY);
  } catch {
    throw new Error("Der lokale Speicher des Browsers kann nicht gelesen werden.");
  }
  if (stored === null) return emptyState();

  let parsed;
  try {
    parsed = JSON.parse(stored);
  } catch {
    throw new Error("Die lokal gespeicherten Planerdaten sind beschädigt.");
  }
  return normalizeState(parsed);
}

export function saveState(storage, state) {
  const normalized = normalizeState(state);
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  } catch {
    throw new Error("Die Planerdaten konnten im Browser nicht gespeichert werden.");
  }
  return normalized;
}

export function localDate(value = new Date()) {
  const date = typeof value === "string" && DATE_PATTERN.test(value)
    ? parseLocalDate(value)
    : new Date(value);
  const year = date.getFullYear();
  if (!(year >= 1 && year <= 9999)) throw new Error("Das Datum ist ungültig.");

  return [
    String(year).padStart(4, "0"),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

export function addDays(iso, delta) {
  if (!Number.isInteger(delta)) throw new Error("Die Anzahl der Tage muss ganzzahlig sein.");
  const date = parseLocalDate(iso);
  date.setDate(date.getDate() + delta);
  return localDate(date);
}

export function weekStart(iso) {
  const date = parseLocalDate(iso);
  const daysSinceMonday = (date.getDay() + 6) % 7;
  return addDays(iso, -daysSinceMonday);
}

export function sortEvents(events) {
  return [...events].sort((left, right) => {
    return (
      left.date.localeCompare(right.date) ||
      (left.time || "00:00").localeCompare(right.time || "00:00") ||
      (left.title || "").localeCompare(right.title || "", "de")
    );
  });
}

function minuteOfDay(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function eventTime(event) {
  const date = parseLocalDate(event.date);
  const minutes = minuteOfDay(event.time || "08:00");
  date.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
  return date;
}

function overlaps(left, right) {
  if (!left.time || !right.time) return left.childId === right.childId;

  const leftStart = minuteOfDay(left.time);
  const rightStart = minuteOfDay(right.time);
  const leftEnd = left.endTime ? minuteOfDay(left.endTime) : leftStart + 1;
  const rightEnd = right.endTime ? minuteOfDay(right.endTime) : rightStart + 1;
  return leftStart < rightEnd && rightStart < leftEnd;
}

export function findConflicts(events) {
  const eventsByDate = new Map();
  const conflicts = new Map();
  for (const event of sortEvents(events)) {
    if (event.done) continue;
    if (!eventsByDate.has(event.date)) eventsByDate.set(event.date, []);
    eventsByDate.get(event.date).push(event);
  }

  for (const day of eventsByDate.values()) {
    for (let left = 0; left < day.length; left += 1) {
      for (let right = left + 1; right < day.length; right += 1) {
        const first = day[left];
        const second = day[right];
        if (!overlaps(first, second)) continue;
        if (!conflicts.has(first.id)) conflicts.set(first.id, []);
        if (!conflicts.has(second.id)) conflicts.set(second.id, []);
        conflicts.get(first.id).push(second);
        conflicts.get(second.id).push(first);
      }
    }
  }
  return conflicts;
}

export function demoState(today = localDate()) {
  const monday = weekStart(today);
  const state = emptyState();
  state.demo = true;
  state.children = [
    { id: "demo-lina", name: "Lina", color: COLORS[0], grade: "7. Klasse" },
    { id: "demo-noah", name: "Noah", color: COLORS[1], grade: "5. Klasse" },
  ];
  state.events = [
    {
      id: "demo-mathematik",
      kind: "exam",
      childId: "demo-lina",
      title: "Mathematik",
      date: addDays(monday, 0),
      time: "09:00",
      endTime: "10:00",
      topic: "Bruchrechnung und Textaufgaben",
      source: "Schul-App",
      reminderDays: 1,
    },
    {
      id: "demo-englisch",
      kind: "exam",
      childId: "demo-noah",
      title: "Englisch",
      date: addDays(monday, 2),
      time: "10:15",
      endTime: "11:00",
      topic: "Vokabeln aus Unit 2 und einfache Sätze",
      source: "Hausaufgabenheft",
      reminderDays: 1,
    },
    {
      id: "demo-biologie-lernen",
      kind: "study",
      childId: "demo-lina",
      title: "Biologie wiederholen",
      date: addDays(monday, 3),
      time: "16:00",
      endTime: "16:45",
      topic: "Zellaufbau skizzieren und Begriffe abfragen",
      examId: "demo-biologie",
      reminderDays: 0,
    },
    {
      id: "demo-deutsch-lernen",
      kind: "study",
      childId: "demo-noah",
      title: "Deutsch üben",
      date: addDays(monday, 3),
      time: "16:30",
      endTime: "17:00",
      topic: "Eine Bildergeschichte schreiben",
      examId: "demo-deutsch",
      reminderDays: 0,
    },
    {
      id: "demo-biologie",
      kind: "exam",
      childId: "demo-lina",
      title: "Biologie",
      date: addDays(monday, 4),
      time: "08:30",
      endTime: "09:15",
      topic: "Tier- und Pflanzenzellen",
      source: "Mitteilung der Lehrkraft",
      reminderDays: 1,
    },
    {
      id: "demo-deutsch",
      kind: "exam",
      childId: "demo-noah",
      title: "Deutsch",
      date: addDays(monday, 7),
      topic: "Aufbau einer Bildergeschichte",
      source: "Hausaufgabenheft",
      reminderDays: 2,
    },
  ];
  return normalizeState(state);
}
