# Umfragebogen & Befragungskonzept (Teil von Deliverable 2 – Customer Evidence, Phase II)

> Fragenkatalog und Befragungskonzept für die empirische Erhebung. Die Umfrage
> ersetzt (per genehmigter Sonderregelung) die qualitativen Interviews.

## Befragungskonzept

- **Status:** Die Umfrage ist **live** und sammelt Antworten.
- **Link zur Umfrage:** <https://forms.cloud.microsoft/e/PKc4b2K17L>
- **Live-Ergebnisse (Zusammenfassung, nur aggregiert/anonym):** <https://forms.cloud.microsoft/Pages/AnalysisPage.aspx?AnalyzerToken=Nmch3F6oOjp7X7PQ1vWBAuY97cVG70fD&id=_skZ9LD3h02-6OjfshkMqwEzDRX6vXFIo1_ClgfPTMpURVg0RTZaME5LSkhVMFVEUEVQR01WTk1SVi4u>
- **Ziel:** 20–40 **anonyme** Antworten von Eltern mit schulpflichtigen Kindern
  (insb. weiterführende Schulen).
- **Methode:** anonymer Online-Fragebogen über **Microsoft Forms**.
- **Dauer:** ca. **2 Minuten** (bewusst kurz gehalten).
- **Zweck:** Validierung der Ausgangshypothesen H1–H5 aus `01_problem_brief.md`,
  insbesondere Problemrelevanz, Ursachen, bestehende Ausweichlösungen, Defizite
  und Lösungsbedarf (Problem-Solution-Fit).
- **Anonymität & Datenschutz:** Es werden **keine personenbezogenen Daten**
  erhoben – keine Namen, Adressen oder Geburtsdaten der Teilnehmenden und keine
  Namen oder Schulen der Kinder. Die Teilnahme ist freiwillig; die Antworten
  werden ausschließlich **aggregiert** für diese Projektarbeit ausgewertet.
  Rohdaten werden anonymisiert unter `data/survey_responses.csv` abgelegt.

### Warum nur eine Frage pro Abschnitt?

Die ursprüngliche Fassung umfasste 27 Fragen. Für die tatsächliche Erhebung wird
der Fragebogen bewusst auf **wenige, gezielte Fragen** verschlankt: eine
Screening-Frage, fünf inhaltliche Pflichtfragen (Abschnitt 5 adressiert sowohl
Nutzungs- als auch Zahlungsbereitschaft) und eine optionale offene
Abschlussfrage. Das ergibt **7 Fragen (6 Pflicht + 1 optionale offene Frage)**
und hält die Bearbeitungsdauer bei rund zwei Minuten, was die Abbruchquote senkt.
Jede Frage bedient einen klar definierten Zweck. Dies folgt der Kursregel, dass
ein guter Fragebogen **nicht möglichst viele, sondern gezielte Fragen** enthält.

### Methodische Leitlinien (aus den Kursfolien)

- Fragen **neutral und nicht-suggestiv** formulieren (die Idee wird nicht verkauft).
- **Keine Doppelfragen** – je Frage genau ein Sachverhalt.
- **Skalen eindeutig beschriftet**; Skalenrichtung über alle Likert-Fragen
  konsistent (1 = niedrig/negativ, 5 = hoch/positiv).
- **"Sonstiges"**-Optionen, um nicht vorgedachte Antworten zu erfassen.
- Nach **konkretem Verhalten** fragen (F4 erhebt das tatsächliche heutige Vorgehen).
- **Kurze Dauer** (~2 Minuten).
- **Elterngerechte, einfache Sprache** – warm und verständlich statt akademisch,
  durchgängig in der "Sie"-Form.

---

## So wird die Umfrage angelegt

Der **Datei-Schnellimport** von Microsoft Forms ist für diese Umfrage
ungeeignet: Er zerlegt Anleitungstext und Antwortoptionen fälschlich in eigene
Fragen. Die 7 Fragen werden deshalb **manuell** in Forms angelegt. Die
vollständige Schritt-für-Schritt-Anleitung (inklusive Fragetypen, Verzweigung
und Teilen-Link) steht in `forms_anleitung.md`.

---

## Einleitungstext für Microsoft Forms (zum Kopieren)

> Vielen Dank, dass Sie sich rund zwei Minuten Zeit nehmen. Diese kurze, anonyme
> Umfrage gehört zu einer Projektarbeit an der IU. Es geht darum, wie Eltern im
> Schulalltag den Überblick über Klausur- und Prüfungstermine ihrer Kinder
> behalten. Es werden keine persönlichen Daten erfasst – weder von Ihnen noch von
> Ihren Kindern. Es gibt keine richtigen oder falschen Antworten.

---

## Die 7 Fragen

> **Pflichtfragen:** F1–F6. **Optional:** F7 (offene Frage). Insgesamt **7 Fragen
> (6 Pflicht + 1 optionale offene Frage)**.
> Die Likert-Fragen (F3, F5) werden beim manuellen Anlegen in Forms als
> **5-stufige Bewertung** umgesetzt (alternativ als 5-stufige Auswahl),
> Skalenrichtung 1 = niedrig/negativ bis 5 = hoch/positiv.

### Abschnitt 1 – Screening & Demografie

**F1 (Pflicht, Auswahl):** "Haben Sie mindestens ein schulpflichtiges Kind?"

- Ja
- Nein

_Screening-Hinweis: Bei Auswahl **"Nein"** endet die Umfrage. Diese Verzweigung
wird beim manuellen Anlegen in Forms gesetzt ("Verzweigung hinzufügen" → bei
"Nein" → "Ende des Formulars"); siehe `forms_anleitung.md`._

### Abschnitt 2 – Ist-Zustand & Informationskanäle

**F2 (Pflicht, Auswahl mit Mehrfachauswahl):** "Wie erfahren Sie normalerweise
von Klausur- und Prüfungsterminen Ihrer Kinder? (Mehrfachauswahl möglich)"

- Über eine Schul-App (z. B. Untis, SchoolFox)
- Über Zettel oder Hefte
- Mündlich vom Kind
- Über eine Eltern-Chatgruppe
- Per E-Mail von der Schule
- Sonstiges

_Für die freie Angabe die integrierte Forms-Funktion "Option 'Sonstige'
hinzufügen" nutzen. Zweck: H2 – dezentrale Informationskanäle._

### Abschnitt 3 – Schmerzpunkte & Belastung

**F3 (Pflicht, Bewertung 1–5):** "Wie sehr stimmen Sie zu: Die Organisation der
Prüfungsphasen meiner Kinder stresst mich."

- Skala 1–5, 1 = stimme gar nicht zu, 5 = stimme voll zu

_Zweck: H1/H4._

### Abschnitt 4 – Bisherige Ausweichlösungen & Defizite

**F4 (Pflicht, Auswahl mit Mehrfachauswahl):** "Wie behalten Sie die
Klausurtermine Ihrer Kinder aktuell im Blick? (Mehrfachauswahl möglich)"

- Ich übertrage sie in den Familienkalender
- Ich frage bei meinen Kindern nach
- Über Eltern-Chatgruppen
- Über eine Schul-App
- Gar nicht
- Sonstiges

_Für die freie Angabe die integrierte Forms-Funktion "Option 'Sonstige'
hinzufügen" nutzen. Kombinationshinweis: Die Option **"Gar nicht"** ist logisch
nicht mit anderen Optionen kombinierbar. Forms kennt dafür keine technische
Ausschlussregel; der Hinweis dient nur der Auswertung, bei der widersprüchliche
Kombinationen ("Gar nicht" + weitere) bereinigt werden. Zweck: bestehende Lösung
/ Defizit (konkretes heutiges Verhalten)._

### Abschnitt 5 – Lösungsbedarf (Problem-Solution-Fit)

**F5 (Pflicht, Bewertung 1–5):** "Wie sehr stimmen Sie zu: Eine App, die alle
Klausurtermine meiner Kinder an einem Ort bündelt, wäre für mich hilfreich."

- Skala 1–5, 1 = stimme gar nicht zu, 5 = stimme voll zu

_Zweck: H5a (Nutzungsbereitschaft/Problem-Solution-Fit). Skalenrichtung
konsistent zu F3._

**F6 (Pflicht, Auswahl):** "Haben Sie schon einmal Geld für eine App oder ein
Hilfsmittel zur Familien- oder Lernorganisation ausgegeben?"

- Ja
- Nein
- Weiß nicht / keine Angabe

_Zweck: H5b (Zahlungsbereitschaft). Die Frage erhebt **tatsächliches früheres
Zahlungsverhalten** statt hypothetischer Absicht und ist damit methodisch
zuverlässiger als eine abstrakte Preisfrage._

### Abschnitt 5 – optionaler O-Ton

**F7 (optional, Text lange Antwort):** "Was müsste eine ideale Lösung leisten?
(optional)"

_Zweck: qualitativer O-Ton zur Anreicherung der quantitativen Ergebnisse._

---

## Mapping: Frage → CSV-Spalte → Fragetyp → Zweck/Hypothese

| Frage | CSV-Spalte | Fragetyp | Pflicht | Zweck / Hypothese |
| --- | --- | --- | --- | --- |
| F1 – schulpflichtiges Kind (Screening) | `q1_schulkind` | Auswahl (Ja/Nein) | ja | Screening der Zielgruppe |
| F2 – Informationskanäle | `q2_kanaele` | Auswahl, Mehrfachauswahl | ja | H2 (dezentrale Kanäle); H3 (keine zentrale Lösung im Einsatz) |
| F3 – Stress Organisation | `q3_stress_1_5` | Bewertung 1–5 | ja | H1/H4 (Problem & Belastung) |
| F4 – heutiges Vorgehen | `q4_heutige_loesung` | Auswahl, Mehrfachauswahl | ja | bestehende Lösung / Defizit; H3 (keine zentrale Lösung im Einsatz) |
| F5 – App wäre hilfreich | `q5_app_hilfreich_1_5` | Bewertung 1–5 | ja | H5a (Nutzungsbereitschaft) |
| F6 – schon einmal bezahlt | `q6_schon_bezahlt` | Auswahl (Ja/Nein/Weiß nicht) | ja | H5b (Zahlungsbereitschaft, verhaltensnah) |
| F7 – ideale Lösung (O-Ton) | `q7_ideale_loesung_offen` | Text (lange Antwort) | nein | qualitativer O-Ton |

> Die Spalten `respondent_id` und `zeitstempel` in `data/survey_responses.csv`
> sind technische Felder (laufende ID, Antwortzeitpunkt) und keine Fragen.

---

## Hinweis zur Zahlungsbereitschaft (H5b)

Die **Zahlungsbereitschaft** wird in dieser Kurzumfrage **verhaltensnah** über F6
erhoben: Gefragt wird nach **tatsächlichem früherem Zahlungsverhalten** ("Haben
Sie schon einmal Geld für eine App oder ein Hilfsmittel zur Familien- oder
Lernorganisation ausgegeben?") statt nach einer hypothetischen Preisbereitschaft.
Begründung:

- Eine isolierte, abstrakte Preisfrage ohne erlebbaren Produktnutzen ("Würden Sie
  dafür zahlen?") liefert erfahrungsgemäß unzuverlässige Angaben. Vergangenes
  Verhalten ist der robustere Indikator und wird daher bewusst bevorzugt.
- F5 adressiert die **Nutzungsbereitschaft** (H5a), F6 die grundsätzliche
  **Zahlungsbereitschaft** (H5b). Eine abstrakte "Würden Sie zahlen?"-Frage wird
  bewusst **nicht** eingeführt.
- Eine konkrete **Preis- bzw. Produkttest-Erhebung** (z. B. Fake-Door-Test oder
  Preisexperiment) bleibt gezielt einer **späteren Testphase (Phase VI)**
  vorbehalten, wenn ein konkreter Lösungsentwurf bzw. Prototyp vorliegt.

---

## Pretest-Checkliste

Vor dem Ausrollen wird der Fragebogen mit **1–2 Testpersonen** geprüft:

- [ ] **Verständlichkeit:** Sind alle Fragen und Antwortoptionen eindeutig und
      nicht-suggestiv?
- [ ] **Dauer:** Bleibt die Bearbeitung bei ca. 2 Minuten?
- [ ] **Fehlende Optionen:** Fehlt eine wichtige Antwortoption (Prüfung der
      "Sonstiges"-Angaben)?
- [ ] **Skalen:** Ist die Skalenrichtung (1–5) durchgängig verständlich?
- [ ] **Verzweigung:** Funktioniert das Screening-Ende bei F1 = "Nein"?

> **Hinweis:** Auch im Pretest werden **keine echten personenbezogenen Daten**
> erhoben. Die Auswertung erfolgt in `03_customer_evidence.md`.
