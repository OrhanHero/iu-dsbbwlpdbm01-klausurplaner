# Wo bleiben meine Daten? (Datenspeicherung einfach erklärt)

**Kurz gesagt: Ihre Daten bleiben auf Ihrem Gerät.** Alles, was Sie im
Klausurplaner eintragen (Kinder, Klausuren, Lernzeiten, Einstellungen), wird nur
in dem Gerät und dem Browser gespeichert, mit dem Sie die Seite gerade geöffnet
haben. Die Daten werden **nicht** ins Internet hochgeladen und **nicht** an
andere weitergegeben.

Diese Seite erklärt in einfachen Worten, was das für Sie bedeutet, wie Sie Ihre
Daten sichern und wie Sie sie auf ein anderes Gerät bekommen.

---

## Wo werden meine Daten gespeichert?

Die App speichert Ihre Eingaben im **lokalen Speicher des Browsers**. Das ist ein
kleiner Datenspeicher, den jeder Browser (z. B. Chrome, Safari, Firefox, Edge)
direkt auf Ihrem Gerät hat. Man kann sich das wie ein Notizbuch vorstellen, das
in Ihrem Browser liegt und das Gerät nie verlässt.

- Gespeichert wird unter dem Namen `klausurplaner.v1` (das ist einfach die
  „Schublade", in der die App ihre Daten ablegt).
- Das Format ist **JSON**. JSON ist nur eine geordnete Textform, in der Computer
  Daten übersichtlich aufschreiben. Sie müssen davon nichts verstehen.

Ganz wichtig:

- Es gibt **keinen Server** und **keine Cloud**, auf die Ihre Daten kopiert werden.
- Es gibt **kein Benutzerkonto** und **keine Anmeldung**. Sie müssen sich nirgends
  registrieren oder einloggen.
- Nichts wird ins Internet hochgeladen oder an Dritte gesendet.

Die Daten sind an genau diese drei Dinge gebunden: an **Ihr Gerät**, an **den
Browser bzw. das Browserprofil**, mit dem Sie die Seite geöffnet haben, und an
die **Webadresse der App**.

---

## Was bedeutet das für mich?

Weil die Daten nur auf einem Gerät und in einem Browser liegen, gilt:

- **Nur dieses eine Gerät und dieser eine Browser sehen Ihren Plan.** Öffnen Sie
  die App auf einem anderen Gerät, in einem anderen Browser oder in einem anderen
  Benutzerprofil, ist der Plan dort **zunächst leer**.
- **Beispiel:** Sie tragen am Computer im Browser alle Klausuren ein. Öffnen Sie
  die App danach am Handy, sehen Sie dort **nichts von diesen Eingaben** – das
  Handy ist ein anderes Gerät mit einem eigenen Speicher. Das ist kein Fehler,
  sondern die Folge davon, dass alles nur lokal liegt.
- **Weil es keine Anmeldung gibt, gibt es auch keinen automatischen Abgleich.**
  Damit Ihr Plan auf einem zweiten Gerät erscheint, müssen Sie ihn selbst
  übertragen (siehe nächster Abschnitt). Es reicht nicht, sich „einzuloggen" –
  ein Login existiert nicht.
- **Daten können verloren gehen**, wenn Sie den Browserverlauf bzw. die
  „Websitedaten" oder „Cookies und Websitedaten" löschen.
- Im **privaten Modus / Inkognito-Modus** werden die Daten **nicht dauerhaft**
  gespeichert. Sie sind meist weg, sobald Sie das Fenster schließen.

Merksatz: **Solange Sie denselben Browser auf demselben Gerät benutzen, bleibt
Ihr Plan erhalten.** Wollen Sie den Browser oder das Gerät wechseln, müssen Sie
Ihre Daten vorher sichern und auf dem neuen Gerät wieder laden.

---

## Wie sichere ich meine Daten oder bringe sie auf ein anderes Gerät?

Dafür gibt es in den **Einstellungen** der App zwei Funktionen: **„JSON sichern"**
und **„JSON laden"**. Damit erstellen Sie eine Sicherungsdatei und spielen sie
bei Bedarf wieder ein.

### Schritt 1: Daten sichern (Sicherungsdatei erstellen)

1. Öffnen Sie in der App die **Einstellungen**.
2. Klicken bzw. tippen Sie auf **„JSON sichern"**.
3. Die App lädt eine Sicherungsdatei herunter. Der Dateiname sieht etwa so aus:
   `klausurplaner-2026-05-14.json` (also `klausurplaner-Jahr-Monat-Tag.json`).
4. Bewahren Sie diese Datei gut auf. Sie ist Ihre persönliche Sicherung des Plans.

### Schritt 2: Daten auf ein anderes Gerät übertragen oder wiederherstellen

1. Bringen Sie die Sicherungsdatei auf das andere Gerät (z. B. per E-Mail an sich
   selbst, über einen USB-Stick oder einen Cloud-Ordner Ihrer Wahl).
2. Öffnen Sie die App auf dem neuen Gerät bzw. im neuen Browser und gehen Sie in
   die **Einstellungen**.
3. Klicken bzw. tippen Sie auf **„JSON laden"** und wählen Sie die Sicherungsdatei aus.
4. Bestätigen Sie den Vorgang. Der aktuelle Plan auf diesem Gerät wird dabei durch
   die Daten aus der Datei **ersetzt**.

So ist dieselbe Planung auf dem zweiten Gerät verfügbar. Wiederholen Sie die
Sicherung von Zeit zu Zeit, damit Sie bei Bedarf eine aktuelle Fassung haben.

---

## Termine mit anderen Kalendern austauschen

Wenn Sie einzelne Termine mit anderen Kalender-Programmen teilen möchten, gibt es
in den Einstellungen **„ICS exportieren"** und **„ICS importieren"**. ICS ist ein
gängiges Dateiformat für Kalendertermine, das viele Kalender-Apps verstehen.

- **„ICS exportieren"** erzeugt eine Kalenderdatei (`.ics`), die Sie in einem
  anderen Kalender öffnen oder einlesen können.
- **„ICS importieren"** liest Termine aus einer solchen Kalenderdatei ein.

Bitte beachten Sie beim Importieren:

- Es werden nur **einzelne Termine** übernommen.
- **Terminserien** (sich wiederholende Termine) und **mehrtägige Termine** werden
  **übersprungen**.
- Importierte Termine erscheinen in der App als **Klausuren**.

Hinweis: ICS ist für einzelne Termine gedacht. Für eine **vollständige** Sicherung
Ihres kompletten Plans nutzen Sie bitte „JSON sichern" (siehe oben).

---

## Plan zurücksetzen und Beispielmodus

- **„Plan zurücksetzen"** löscht den lokal gespeicherten Plan. Bitte **vorsichtig**
  verwenden: Dieser Schritt lässt sich **nicht rückgängig** machen, wenn Sie vorher
  keine Sicherung („JSON sichern") erstellt haben.
- **„Beispiel öffnen"** (Demo) zeigt erfundene Beispieldaten, damit Sie die App
  ausprobieren können. Ihr echter Plan wird dabei **nicht verändert**.

---

## Was ist, wenn etwas schiefgeht?

Manchmal kann die App den lokalen Speicher nicht lesen oder die gespeicherten
Daten sind beschädigt. In diesem Fall zeigt die App einen **Hinweis** an und
verweist auf die **Einstellungen**. Dort können Sie:

- eine zuvor erstellte Sicherung über **„JSON laden"** wieder einspielen, oder
- über **„Plan zurücksetzen"** neu anfangen.

Ein möglicher Grund für solche Probleme ist ein **voller oder gesperrter
Browserspeicher**. Eine aktuelle Sicherung („JSON sichern") hilft, in solchen
Fällen nichts zu verlieren.

---

## Häufige Fragen (FAQ)

**Sind meine Daten in der Cloud?**
Nein. Es gibt keine Cloud und keinen Server. Alles bleibt auf Ihrem Gerät.

**Muss ich mich anmelden oder ein Konto anlegen?**
Nein. Es gibt keine Anmeldung und kein Benutzerkonto.

**Warum ist mein Plan auf dem Handy leer, obwohl ich alles am Computer eingetragen habe?**
Weil Handy und Computer getrennte Geräte mit getrenntem Speicher sind. Die App
gleicht nichts automatisch ab, weil es keine Anmeldung gibt. Nutzen Sie dasselbe
Gerät und denselben Browser wie bei der Eingabe – oder übertragen Sie den Plan
mit „JSON sichern" und „JSON laden" auf das andere Gerät.

**Ich möchte den Browser oder das Gerät wechseln. Was muss ich tun?**
Sichern Sie Ihren Plan vorher mit „JSON sichern" und laden Sie die Datei auf dem
neuen Gerät bzw. im neuen Browser mit „JSON laden" wieder ein. Ein Login, über
den die Daten von selbst mitkämen, gibt es nicht.

**Gehen meine Daten verloren, wenn ich den Verlauf oder die Websitedaten lösche?**
Ja, das kann passieren. Erstellen Sie vorher eine Sicherung mit „JSON sichern".

**Funktioniert der Plan im privaten Modus / Inkognito-Modus?**
Während der Sitzung ja, aber die Daten werden dort in der Regel nicht dauerhaft
gespeichert und sind nach dem Schließen des Fensters meist weg.

**Sehen andere Personen meine Eingaben?**
Nein. Die Daten verlassen Ihr Gerät nicht und werden an niemanden gesendet.

---

## Datenschutz in einem Satz

Weil alles nur lokal auf Ihrem Gerät bleibt und nichts gesendet wird, werden
**keine personenbezogenen Daten an einen Server oder an Dritte übertragen** – die
Verantwortung für die Sicherung (das Backup) liegt allein bei Ihnen.
