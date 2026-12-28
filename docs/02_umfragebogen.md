# Umfragebogen & Befragungskonzept (Teil von Deliverable 2 – Customer Evidence, Phase II)

> Fragenkatalog und Befragungskonzept für die empirische Erhebung. Die Umfrage
> ersetzt (per genehmigter Sonderregelung) die qualitativen Interviews.

## Befragungskonzept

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
der Fragebogen bewusst auf **genau eine passende Frage pro Abschnitt** (5
inhaltliche Abschnitte) plus eine Screening-Frage und eine optionale offene
Abschlussfrage verschlankt. Das hält die Bearbeitungsdauer bei rund zwei Minuten
und senkt die Abbruchquote. Jede Frage bedient genau einen Abschnitt und einen
klar definierten Zweck. Dies folgt der Kursregel, dass ein guter Fragebogen
**nicht möglichst viele, sondern gezielte Fragen** enthält.

### Methodische Leitlinien (aus den Kursfolien)

- Fragen **neutral und nicht-suggestiv** formulieren (die Idee wird nicht verkauft).
- **Keine Doppelfragen** – je Frage genau ein Sachverhalt.
- **Skalen eindeutig beschriftet**; Skalenrichtung über alle Likert-Fragen
  konsistent (1 = niedrig/negativ, 5 = hoch/positiv).
- **"Anderes, und zwar:"**-Felder, um nicht vorgedachte Antworten zu erfassen.
- Nach **konkretem Verhalten** fragen (F4 erhebt das tatsächliche heutige Vorgehen).
- **Kurze Dauer** (~2 Minuten).

---

## Einleitungstext für Microsoft Forms (zum Kopieren)

> Vielen Dank, dass Sie sich etwa zwei Minuten Zeit nehmen. Diese Umfrage ist Teil
> einer studentischen Projektarbeit an der IU und untersucht, wie Eltern den
> Überblick über Klausur- und Prüfungstermine ihrer Kinder behalten. Die Teilnahme
> ist freiwillig und vollständig anonym: Es werden keine Namen, Adressen oder
> sonstigen personenbezogenen Daten erhoben, weder von Ihnen noch von Ihren
> Kindern. Ihre Antworten werden ausschließlich zusammengefasst ausgewertet. Es
> gibt keine richtigen oder falschen Antworten – uns interessiert Ihre ehrliche
> Einschätzung.

---

## Die 7 Fragen

> **Pflichtfragen:** F1–F5 (eine pro Abschnitt). **Optional:** F6 (offene Frage).
> Likert wird durchgängig als **5-stufige Einfachauswahl** umgesetzt
> (Variante A), Skalenrichtung 1 = niedrig/negativ bis 5 = hoch/positiv.

### Abschnitt 1 – Screening & Demografie

**F1 (Pflicht, Einfachauswahl):** "Haben Sie mindestens ein schulpflichtiges Kind?"

- Ja
- Nein

_Screening-Hinweis: Bei Auswahl **"Nein"** endet die Umfrage. Diese Verzweigung
muss in Forms nach dem Import **manuell** gesetzt werden ("Verzweigung
hinzufügen" → bei "Nein" → "Ende des Formulars")._

### Abschnitt 2 – Ist-Zustand & Informationskanäle

**F2 (Pflicht, Mehrfachauswahl):** "Über welche Kanäle erfahren Sie von
Klausur-/Prüfungsterminen Ihrer Kinder? (Mehrfachauswahl möglich)"

- Schul-App (z. B. Untis, SchoolFox)
- Zettel & Hefte
- mündlich vom Kind
- Eltern-Chatgruppe
- E-Mail der Schule
- Anderes, und zwar: ___

_Zweck: H2 – dezentrale Informationskanäle._

### Abschnitt 3 – Schmerzpunkte & Belastung

**F3 (Pflicht, Einfachauswahl, Likert 1–5):** "Die Organisation der Prüfungsphasen
Ihrer Kinder verursacht bei mir Stress."

- 1 – trifft überhaupt nicht zu
- 2 – trifft eher nicht zu
- 3 – teils/teils
- 4 – trifft eher zu
- 5 – trifft voll zu

_Zweck: H1/H4._

### Abschnitt 4 – Bisherige Ausweichlösungen & Defizite

**F4 (Pflicht, Mehrfachauswahl):** "Wie behalten Sie die Klausurtermine heute im
Blick? (Mehrfachauswahl möglich)"

- manuelles Übertragen in den Familienkalender
- Nachfragen bei den Kindern
- Eltern-Chatgruppen
- Schul-App
- gar nicht
- Anderes, und zwar: ___

_Kombinationshinweis: Die Option **"gar nicht"** ist logisch nicht mit anderen
Optionen kombinierbar. Forms erlaubt technisch keine automatische Ausschluss-
regel bei Mehrfachauswahl; der Hinweis wird daher im Fragetext bzw. als
Unterzeile ergänzt. Bei der Auswertung werden widersprüchliche Kombinationen
(„gar nicht" + weitere) bereinigt._

_Zweck: bestehende Lösung / Defizit (konkretes heutiges Verhalten)._

### Abschnitt 5 – Lösungsbedarf (Problem-Solution-Fit)

**F5 (Pflicht, Einfachauswahl, Likert 1–5):** "Eine App, die alle Klausurtermine
Ihrer Kinder zentral bündelt, wäre für mich hilfreich."

- 1 – trifft überhaupt nicht zu
- 2 – trifft eher nicht zu
- 3 – teils/teils
- 4 – trifft eher zu
- 5 – trifft voll zu

_Zweck: H3/H5 (Lösungsbedarf). Skalenrichtung konsistent zu F3._

### Abschnitt 5 – optionaler O-Ton

**F6 (optional, offene Antwort / Text lang):** "Was müsste eine ideale Lösung
leisten, damit sie Ihren Alltag spürbar erleichtert? (optional)"

_Zweck: qualitativer O-Ton zur Anreicherung der quantitativen Ergebnisse._

---

## Mapping: Frage → CSV-Spalte → Fragetyp → Zweck/Hypothese

| Frage | CSV-Spalte | Fragetyp | Pflicht | Zweck / Hypothese |
| --- | --- | --- | --- | --- |
| F1 – schulpflichtiges Kind (Screening) | `q1_schulkind` | Einfachauswahl (Ja/Nein) | ja | Screening der Zielgruppe |
| F2 – Informationskanäle | `q2_kanaele` | Mehrfachauswahl | ja | H2 (dezentrale Kanäle) |
| F3 – Stress Organisation | `q3_stress_1_5` | Einfachauswahl, Likert 1–5 | ja | H1/H4 (Problem & Belastung) |
| F4 – heutiges Vorgehen | `q4_heutige_loesung` | Mehrfachauswahl | ja | bestehende Lösung / Defizit |
| F5 – App wäre hilfreich | `q5_app_hilfreich_1_5` | Einfachauswahl, Likert 1–5 | ja | H3/H5 (Lösungsbedarf) |
| F6 – ideale Lösung (O-Ton) | `q6_ideale_loesung_offen` | offene Antwort (Text lang) | nein | qualitativer O-Ton |

> Die Spalten `respondent_id` und `zeitstempel` in `data/survey_responses.csv`
> sind technische Felder (laufende ID, Antwortzeitpunkt) und keine Fragen.

---

## Bewusst nicht erhoben: Zahlungsbereitschaft (H5-Preis)

Die **Zahlungsbereitschaft** (ehemalige Preisfragen zu H5, z. B. "Ich wäre
bereit, zu zahlen" und das präferierte Preismodell) wird in dieser Kurzumfrage
**bewusst nicht** erhoben. Begründung:

- Eine isolierte, abstrakte Preisfrage ohne erlebbaren Produktnutzen liefert
  erfahrungsgemäß unzuverlässige Angaben.
- Die Kurzumfrage fokussiert auf Problemrelevanz und Lösungsbedarf; H5 wird hier
  nur über den **Nutzen** (F5) adressiert.
- Die eigentliche Zahlungsbereitschaft wird gezielt in einer **späteren
  Testphase (Phase VI)** geprüft, wenn ein konkreter Lösungsentwurf bzw. Prototyp
  vorliegt.

---

## Pretest-Checkliste

Vor dem Ausrollen wird der Fragebogen mit **1–2 Testpersonen** geprüft:

- [ ] **Verständlichkeit:** Sind alle Fragen und Antwortoptionen eindeutig und
      nicht-suggestiv?
- [ ] **Dauer:** Bleibt die Bearbeitung bei ca. 2 Minuten?
- [ ] **Fehlende Optionen:** Fehlt eine wichtige Antwortoption (Prüfung der
      "Anderes, und zwar:"-Angaben)?
- [ ] **Skalen:** Ist die Skalenrichtung (1–5) durchgängig verständlich?
- [ ] **Verzweigung:** Funktioniert das Screening-Ende bei F1 = "Nein"?

> **Hinweis:** Auch im Pretest werden **keine echten personenbezogenen Daten**
> erhoben. Die Auswertung erfolgt in `03_customer_evidence.md`.
