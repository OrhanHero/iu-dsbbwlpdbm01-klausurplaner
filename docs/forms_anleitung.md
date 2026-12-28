# So legst du die Umfrage in Microsoft Forms an

> Der Datei-Schnellimport von Forms ist für diese Umfrage ungeeignet (er zerlegt
> Anleitungstext und Antwortoptionen fälschlich in eigene Fragen). Lege die 7
> Fragen stattdessen manuell an – das dauert ca. 5 Minuten und ist fehlerfrei.
>
> Diese Anleitung ist inhaltlich konsistent zu `02_umfragebogen.md`. Lege genau
> 7 Fragen an (6 Pflicht + 1 optionale offene Frage): F1–F6 sind Pflicht, F7 ist
> optional.

## 1. Formular anlegen

1. In Microsoft Forms **"Neues Formular"** anklicken.
2. Als **Formulartitel** eintragen:

   > Klausurtermine im Familienalltag – kurze Elternumfrage

3. In das Feld **Beschreibung** (direkt unter dem Titel) den folgenden
   Einleitungstext einfügen:

   > Vielen Dank, dass Sie sich rund zwei Minuten Zeit nehmen. Diese kurze,
   > anonyme Umfrage gehört zu einer Projektarbeit an der IU. Es geht darum, wie
   > Eltern im Schulalltag den Überblick über Klausur- und Prüfungstermine ihrer
   > Kinder behalten. Es werden keine persönlichen Daten erfasst – weder von
   > Ihnen noch von Ihren Kindern. Es gibt keine richtigen oder falschen
   > Antworten.

## 2. Die 7 Fragen anlegen

Lege die Fragen über **"+ Neu hinzufügen"** nacheinander an. Wähle pro Frage den
angegebenen Fragetyp und schalte bei F1–F6 unten den Schalter **"Erforderlich"**
ein. F7 bleibt optional.

### Frage 1 – Screening

- **Fragetyp:** Auswahl
- **Erforderlich:** ja
- **Fragetext:**

  > Haben Sie mindestens ein schulpflichtiges Kind?

- **Antwortoptionen:**
  - Ja
  - Nein
- **Verzweigung setzen (wichtig):** Bei "Nein" soll die Umfrage sofort enden.
  Dazu bei der Frage auf **"..." (weitere Einstellungen) → "Verzweigung
  hinzufügen"** gehen. In der Verzweigungsansicht bei der Antwort **"Nein"** als
  Ziel **"Ende des Formulars"** auswählen. "Ja" führt regulär zur nächsten Frage.

### Frage 2 – Informationskanäle

- **Fragetyp:** Auswahl mit aktivierter Option **"Mehrere Antworten"**
- **Erforderlich:** ja
- **Fragetext:**

  > Wie erfahren Sie normalerweise von Klausur- und Prüfungsterminen Ihrer
  > Kinder? (Mehrfachauswahl möglich)

- **Antwortoptionen:**
  - Über eine Schul-App (z. B. Untis, SchoolFox)
  - Über Zettel oder Hefte
  - Mündlich vom Kind
  - Über eine Eltern-Chatgruppe
  - Per E-Mail von der Schule
  - Sonstiges
- **Hinweis:** Tippe "Sonstiges" nicht manuell als Option. Nutze stattdessen die
  integrierte Forms-Funktion **"Option 'Sonstige' hinzufügen"** – damit erhalten
  Teilnehmende ein freies Textfeld für eigene Angaben.

### Frage 3 – Belastung

- **Fragetyp:** Bewertung (empfohlen)
- **Erforderlich:** ja
- **Fragetext:**

  > Wie sehr stimmen Sie zu: Die Organisation der Prüfungsphasen meiner Kinder
  > stresst mich.

- **Einstellungen:** **5 Stufen**, Symbol **Zahl** (oder Stern). Forms erlaubt
  es, den niedrigsten und den höchsten Wert zu beschriften: Trage beim Feld für
  den niedrigsten Wert **"trifft gar nicht zu"** und beim höchsten Wert
  **"trifft voll zu"** ein. So steht 1 = trifft gar nicht zu und 5 = trifft voll
  zu.
- **Alternative (falls "Bewertung" nicht gewünscht):** Fragetyp **"Auswahl"** mit
  5 beschrifteten Optionen anlegen:
  - 1 – trifft gar nicht zu
  - 2
  - 3
  - 4
  - 5 – trifft voll zu

  Der empfohlene Weg ist "Bewertung", weil die Skala dort kompakter dargestellt
  wird.

### Frage 4 – Heutiges Vorgehen

- **Fragetyp:** Auswahl mit aktivierter Option **"Mehrere Antworten"**
- **Erforderlich:** ja
- **Fragetext:**

  > Wie behalten Sie die Klausurtermine Ihrer Kinder aktuell im Blick?
  > (Mehrfachauswahl möglich)

- **Antwortoptionen:**
  - Ich übertrage sie in den Familienkalender
  - Ich frage bei meinen Kindern nach
  - Über Eltern-Chatgruppen
  - Über eine Schul-App
  - Gar nicht
  - Sonstiges
- **Hinweis:** Für "Sonstiges" wieder die integrierte Funktion **"Option
  'Sonstige' hinzufügen"** verwenden. Die Option **"Gar nicht"** sollte logisch
  nicht zusammen mit anderen Optionen angekreuzt werden. Das ist nur ein Hinweis
  für die spätere Auswertung – in Forms gibt es dafür keine technische Regel.

### Frage 5 – Lösungsbedarf

- **Fragetyp:** Bewertung (empfohlen), genau wie Frage 3
- **Erforderlich:** ja
- **Fragetext:**

  > Wie sehr stimmen Sie zu: Eine App, die alle Klausurtermine meiner Kinder an
  > einem Ort bündelt, wäre für mich hilfreich.

- **Einstellungen:** **5 Stufen**, niedrigster Wert **"trifft gar nicht zu"**,
  höchster Wert **"trifft voll zu"** (1 = trifft gar nicht zu, 5 = trifft voll
  zu). Alternativ wie bei Frage 3 als "Auswahl" mit 5 beschrifteten Optionen.

### Frage 6 – Zahlungsbereitschaft (verhaltensnah)

- **Fragetyp:** Auswahl
- **Erforderlich:** ja
- **Fragetext:**

  > Haben Sie schon einmal Geld für eine App oder ein Hilfsmittel zur Familien-
  > oder Lernorganisation ausgegeben?

- **Antwortoptionen:**
  - Ja
  - Nein
  - Weiß nicht / keine Angabe
- **Hinweis:** Die Frage erhebt bewusst **tatsächliches früheres
  Zahlungsverhalten** (nicht eine hypothetische Preisbereitschaft) und ist damit
  methodisch zuverlässiger. Keine zusätzliche abstrakte "Würden Sie zahlen?"-Frage
  anlegen.

### Frage 7 – Offene Rückmeldung (optional)

- **Fragetyp:** Text (lange Antwort)
- **Erforderlich:** nein (optional)
- **Fragetext:**

  > Was müsste eine ideale Lösung leisten? (optional)

## 3. Vor dem Versenden: kurzer Pretest

Teste das fertige Formular mit **1–2 Testpersonen**: Sind alle Fragen und
Optionen verständlich, bleibt die Dauer bei rund zwei Minuten, funktioniert das
Umfrageende bei F1 = "Nein"?

## 4. Umfrage teilen und Antworten auswerten

1. Oben rechts auf **"Antworten sammeln"** klicken, den **Teilen-Link** erzeugen
   und an die Eltern verschicken.
2. Wenn genügend Antworten vorliegen, die Ergebnisse in Forms als **Excel-Datei
   exportieren**.
3. Die Antworten anschließend in `data/survey_responses.csv` übertragen. Die
   Spalten heißen `q1`…`q7`; das vollständige Mapping (Frage → CSV-Spalte →
   Fragetyp → Zweck) steht in `02_umfragebogen.md`.
