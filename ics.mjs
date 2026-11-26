const reminders = new Set([0, 1, 2, 3, 7]);
const alarmTrigger = Symbol("alarm trigger");
const plannerUidSuffix = "@klausurplaner.local";
const utf8 = new TextEncoder();
const hour = 60 * 60 * 1000;
const day = 24 * hour;

function dateFromParts(year, month, date, hours = 0, minutes = 0, seconds = 0) {
  const value = new Date(0);
  value.setUTCFullYear(year, month - 1, date);
  value.setUTCHours(hours, minutes, seconds, 0);
  return value;
}

function readBasicDate(value) {
  const date = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?$/i.exec(value);
  if (!date) return null;

  const [, yearPart, monthPart, dayPart, hourPart = "00", minutePart = "00", secondPart = "00", utc] = date;
  const year = Number(yearPart);
  const month = Number(monthPart);
  const monthDay = Number(dayPart);
  const hours = Number(hourPart);
  const minutes = Number(minutePart);
  const seconds = Number(secondPart);
  if (year < 1 || hours > 23 || minutes > 59 || seconds > 60) return null;

  const wallDate = dateFromParts(year, month, monthDay, hours, minutes, Math.min(seconds, 59));
  if (wallDate.getUTCMonth() + 1 !== month || wallDate.getUTCDate() !== monthDay) return null;

  return { wallDate, allDay: date[4] === undefined, utc: Boolean(utc) };
}

function formatDate(date, local = false) {
  const parts = local
    ? [date.getFullYear(), date.getMonth() + 1, date.getDate(), date.getHours(), date.getMinutes()]
    : [date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate(), date.getUTCHours(), date.getUTCMinutes()];
  const [year, month, monthDay, hours, minutes] = parts.map((part, index) => String(part).padStart(index === 0 ? 4 : 2, "0"));
  return { date: year + "-" + month + "-" + monthDay, time: hours + ":" + minutes };
}

function zoneOffset(formatter, instant) {
  const parts = Object.fromEntries(
    formatter.formatToParts(instant).filter(({ type }) => type !== "literal")
      .map(({ type, value }) => [type, Number(value)]),
  );
  return dateFromParts(parts.year, parts.month, parts.day, parts.hour, parts.minute, parts.second).getTime() - instant;
}

function zonedInstant(wallDate, zone, formatters) {
  if (!formatters.has(zone)) {
    try {
      formatters.set(zone, new Intl.DateTimeFormat("en-US", {
        timeZone: zone,
        calendar: "gregory",
        numberingSystem: "latn",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23",
      }));
    } catch (error) {
      if (!(error instanceof RangeError)) throw error;
      formatters.set(zone, null);
    }
  }

  const formatter = formatters.get(zone);
  if (!formatter) return null;

  // RFC 5545 uses the first instant during an overlap and the pre-gap offset
  // when the requested local wall time lies in a daylight-saving gap.
  const wall = wallDate.getTime();
  const before = zoneOffset(formatter, wall - 36 * hour);
  const after = zoneOffset(formatter, wall + 36 * hour);
  const candidates = [wall - before, wall - after].filter(
    (instant) => instant + zoneOffset(formatter, instant) === wall,
  );
  return new Date(candidates.length ? Math.min(...candidates) : wall - before);
}

function readDateProperty(property, formatters) {
  if (!property) return null;
  const basic = readBasicDate(property.value.trim());
  if (!basic) return null;

  const { allDay, wallDate, utc } = basic;
  const zone = property.params.get("TZID")?.replace(/^\//, "");
  const valueType = property.params.get("VALUE")?.toUpperCase();
  if (valueType && valueType !== (allDay ? "DATE" : "DATE-TIME")) return null;
  if (zone && (allDay || utc)) return null;

  const fixed = !allDay && Boolean(utc || zone);
  const instant = !utc && fixed ? zonedInstant(wallDate, zone, formatters) : wallDate;
  if (!instant) return null;

  const displayed = formatDate(instant, fixed);
  if (!/^\d{4}-/.test(displayed.date) || displayed.date.startsWith("0000-")) return null;
  return { ...displayed, allDay, fixed, instant };
}

function readProperty(line) {
  // A colon inside a quoted parameter (for example a DIR URI) is not the
  // separator between the property declaration and its value.
  const match = /^((?:[^":]|"[^"]*")*):(.*)$/.exec(line);
  if (!match) return null;

  const [, declaration, value] = match;
  const [name, ...rawParams] = declaration.match(/(?:[^;"]|"[^"]*")+/g) ?? [];
  if (!name) return null;

  const params = new Map();
  for (const rawParam of rawParams) {
    const equals = rawParam.indexOf("=");
    if (equals > 0) {
      const key = rawParam.slice(0, equals).toUpperCase();
      params.set(key, rawParam.slice(equals + 1).replace(/^"(.*)"$/, "$1"));
    }
  }
  return { name: name.toUpperCase(), params, value };
}

function unescapeText(value = "") {
  return value.replace(/\\([nN,;\\])/g, (_, character) => /n/i.test(character) ? "\n" : character);
}

function occurrenceKey(start) {
  if (start.allDay) return start.date;
  return (start.fixed ? "instant:" : "wall:") + start.instant.toISOString();
}

function durationInMilliseconds(property, allDay) {
  const value = property?.value.trim() ?? "";
  const match = /^\+?P(?:(\d+)W|(?:(\d+)D)?(?:T(?=\d)(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?)$/i.exec(value);
  if (!match) return null;

  const [, weeks, days, hours, minutes, seconds] = match;
  if (allDay && (hours !== undefined || minutes !== undefined || seconds !== undefined)) return null;

  const wholeDays = Number(weeks ?? 0) * 7 + Number(days ?? 0);
  const elapsed = wholeDays * day + Number(hours ?? 0) * hour + Number(minutes ?? 0) * 60000 + Number(seconds ?? 0) * 1000;
  return elapsed > 0 && Number.isSafeInteger(elapsed) ? elapsed : null;
}

function uidKey(uid, recurrence = "") {
  return JSON.stringify(["uid", uid, recurrence]);
}

export function calendarImportKey(id) {
  return uidKey(id + plannerUidSuffix);
}

function plannerReminder(trigger) {
  if (trigger === "PT0S") return 0;
  const match = /^-P([0-9]+)D$/.exec(trigger ?? "");
  const value = match ? Number(match[1]) : null;
  return reminders.has(value) ? value : null;
}

function readEvent(properties, formatters) {
  // Skip series masters instead of expanding them without a bounded date range.
  // Explicit, non-cancelled occurrence overrides can still be imported.
  if (["RRULE", "RDATE", "EXDATE", "EXRULE"].some((name) => properties.has(name))) return null;
  if (properties.get("STATUS")?.value.trim().toUpperCase() === "CANCELLED") return null;

  const start = readDateProperty(properties.get("DTSTART"), formatters);
  if (!start) return null;

  const endProperty = properties.get("DTEND");
  const durationProperty = properties.get("DURATION");
  let endTime = "";
  if (endProperty) {
    const end = readDateProperty(endProperty, formatters);
    if (!end || end.allDay !== start.allDay || end.fixed !== start.fixed || end.instant <= start.instant) return null;

    // DTEND is exclusive for all-day events. A one-date planner can store one
    // calendar day or a timed event whose start and end are on the same date.
    if (start.allDay) {
      if (end.instant - start.instant !== day) return null;
    } else {
      if (end.date !== start.date) return null;
      if (end.time > start.time) endTime = end.time;
    }
  } else if (durationProperty) {
    const elapsed = durationInMilliseconds(durationProperty, start.allDay);
    if (elapsed === null || elapsed > day || (start.allDay && elapsed !== day)) return null;
    if (!start.allDay) {
      const end = formatDate(new Date(start.instant.getTime() + elapsed), start.fixed);
      if (end.date !== start.date) return null;
      if (end.time > start.time) endTime = end.time;
    }
  }

  const title = unescapeText(properties.get("SUMMARY")?.value).trim() || "Termin ohne Titel";
  const notes = unescapeText(properties.get("DESCRIPTION")?.value);
  const uid = unescapeText(properties.get("UID")?.value).trim();
  const recurrenceProperty = properties.get("RECURRENCE-ID");
  const recurrence = readDateProperty(recurrenceProperty, formatters);
  if (recurrenceProperty && (!recurrence || recurrence.allDay !== start.allDay)) return null;

  const importKey = uid
    ? uidKey(uid, recurrence ? occurrenceKey(recurrence) : "")
    : JSON.stringify(["start", occurrenceKey(start), title]);
  const entry = { title, date: start.date, time: start.allDay ? "" : start.time, endTime, notes, importKey };

  if (uid.endsWith(plannerUidSuffix)) {
    const category = properties.get("CATEGORIES")?.value.split(",", 1)[0];
    entry.kind = category === "Lernzeit" ? "study" : "exam";
    entry.topic = unescapeText(properties.get("X-KLAUSURPLANER-TOPIC")?.value).trim();
    entry.source = unescapeText(properties.get("X-KLAUSURPLANER-SOURCE")?.value).trim();
    entry.reminderDays = plannerReminder(properties.get(alarmTrigger));
  }

  // Skip a record that cannot fit the data model while importing other valid events.
  if (title.length > 200 || notes.trim().length > 10000 || importKey.length > 2000 ||
      entry.topic?.length > 4000 || entry.source?.length > 500) return null;
  return entry;
}

export function parseCalendar(text) {
  if (typeof text !== "string") throw new Error("Die Datei enthält keinen gültigen iCalendar.");
  const lines = text.replace(/^\uFEFF/, "").replace(/(?:\r\n|\n|\r)[ \t]/g, "").split(/\r\n|\n|\r/);
  const entries = [];
  const formatters = new Map();
  const stack = [];
  let properties = null;
  let calendarFound = false;
  let skipped = 0;

  for (const line of lines) {
    const property = readProperty(line);
    if (!property) continue;

    const component = property.value.trim().toUpperCase();
    if (property.name === "BEGIN") {
      if (!stack.length && component !== "VCALENDAR") {
        throw new Error("Die Datei enthält keinen gültigen iCalendar.");
      }
      if (stack.length === 1 && component === "VEVENT") properties = new Map();
      stack.push(component);
    } else if (property.name === "END") {
      if (stack.pop() !== component) throw new Error("Die Kalenderdatei ist unvollständig oder fehlerhaft.");
      if (component === "VCALENDAR" && !stack.length) calendarFound = true;
      if (component === "VEVENT" && stack.length === 1 && properties) {
        const event = readEvent(properties, formatters);
        if (event) entries.push(event);
        else skipped += 1;
        properties = null;
      }
    } else if (properties && stack.length === 2 && !properties.has(property.name)) {
      properties.set(property.name, property);
    } else if (properties && stack.length === 3 && stack[2] === "VALARM" &&
               property.name === "TRIGGER" && !properties.has(alarmTrigger)) {
      properties.set(alarmTrigger, property.value.trim().toUpperCase());
    }
  }

  if (!calendarFound || stack.length) throw new Error("Die Datei enthält keinen vollständigen iCalendar.");
  return { entries, skipped };
}

function escapeText(value) {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\\/g, "\\\\")
    .replace(/\r\n|\n|\r/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

function foldLine(line) {
  const lines = [];
  let part = "";
  let size = 0;
  for (const character of line) {
    const width = utf8.encode(character).length;
    if (size + width > 75) {
      lines.push(part);
      part = " ";
      size = 1;
    }
    part += character;
    size += width;
  }
  lines.push(part);
  return lines.join("\r\n");
}

function basicDate(date, time = "") {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  if (time && (typeof time !== "string" || !/^\d{2}:\d{2}$/.test(time))) return null;
  const dayValue = date.replace(/-/g, "");
  const value = time ? dayValue + "T" + time.replace(":", "") + "00" : dayValue;
  return readBasicDate(value) ? value : null;
}

export function createCalendar(events, children) {
  const names = new Map(children.map((child) => [child.id, child.name]));
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Klausurplaner//DE", "CALSCALE:GREGORIAN"];

  for (const event of events) {
    const start = basicDate(event.date, event.time);
    const end = event.endTime ? basicDate(event.date, event.endTime) : null;
    if (!start || (event.endTime && (!event.time || !end || end <= start))) {
      throw new Error("Ein Termin enthält ein ungültiges Datum oder eine ungültige Uhrzeit.");
    }

    const kind = event.kind === "study" ? "Lernzeit" : "Klausur";
    const summary = escapeText(event.title);
    const childName = names.get(event.childId);
    const categories = [kind, childName].filter(Boolean).map(escapeText).join(",");
    lines.push(
      "BEGIN:VEVENT",
      "UID:" + escapeText(event.id + plannerUidSuffix),
      "DTSTAMP:" + stamp,
      (event.time ? "DTSTART:" : "DTSTART;VALUE=DATE:") + start,
      "SUMMARY:" + summary,
      "CATEGORIES:" + categories,
    );
    // Dates and timed wall-clock values travel without a zone, as entered in the planner.
    if (end) lines.push("DTEND:" + end);
    if (event.notes) lines.push("DESCRIPTION:" + escapeText(event.notes));
    if (event.topic) lines.push("X-KLAUSURPLANER-TOPIC:" + escapeText(event.topic));
    if (event.source) lines.push("X-KLAUSURPLANER-SOURCE:" + escapeText(event.source));

    if (reminders.has(event.reminderDays)) {
      const trigger = event.reminderDays === 0 ? "PT0S" : "-P" + event.reminderDays + "D";
      lines.push("BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:" + trigger, "DESCRIPTION:" + summary, "END:VALARM");
    }
    lines.push("END:VEVENT");
  }

  lines.push("END:VCALENDAR");
  return lines.map(foldLine).join("\r\n") + "\r\n";
}
