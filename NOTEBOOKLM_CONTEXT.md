# Kontextdokument für NotebookLM – Digitaler Klausurplaner für Eltern

> **Hinweis:** Dies ist ein **konsolidierter Projektkontext, Stand Phase III**.
> Das Dokument fasst den relevanten Inhalt des gesamten Projekt-Repositorys in
> einer einzigen, in sich geschlossenen Datei zusammen, damit es als alleinige
> Quelle in Google NotebookLM hochgeladen werden kann. NotebookLM sieht nur diese
> Datei, nicht das übrige Repository. Es sind **keine echten personenbezogenen
> Daten (PII)** enthalten; Annahmen sind als Hypothese gekennzeichnet.

---

## 1. Projekt-Steckbrief

- **Modul:** Digitale Business-Modelle (DSBBWLPDBM01), IU Internationale
  Hochschule.
- **Thema:** Digitaler Klausurplaner für Eltern.
- **Zielgruppe:** Eltern mit schulpflichtigen Kindern (insbesondere
  weiterführende Schulen); besonders betroffen sind Haushalte mit mehreren Kindern
  und/oder berufstätige Eltern.
- **Arbeitsform:** Einzelarbeit (Sonderregelung vom Dozenten genehmigt).
- **Empirische Methode:** anonymer Online-Umfragebogen statt qualitativer
  Interviews (genehmigte Sonderregelung).
- **Dokumentations-Stack:** Kiro (CLI/IDE) + GitHub Markdown-Repository + finaler
  PDF-Export für myCampus (7–10 Seiten Hauptteil, APA-Stil).

---

## 2. Projektlogik / Phasenmodell der IU

Das Projekt folgt dem Phasenmodell des Moduls:

**REAL PROBLEM → REAL PEOPLE → EVIDENCE → DECISION → BUSINESS MODEL → TEST → ITERATION**

- **Real Problem:** ein echtes, relevantes Problem definieren (Phase I).
- **Real People:** die betroffene Zielgruppe benennen.
- **Evidence:** empirische Belege sammeln (hier: anonyme Online-Umfrage).
- **Decision:** aus den Belegen Entscheidungen ableiten.
- **Business Model:** ein tragfähiges Geschäftsmodell entwerfen.
- **Test / Iteration:** Annahmen prüfen und das Modell anpassen.

**Deliverables 1–4:**

1. **Deliverable 1 – Problem Brief (Phase I):** Problemstellung, Nutzungskontext,
   Zielgruppe, bestehende Lösungen, Defizite, Ausgangshypothesen.
2. **Deliverable 2 – Customer Evidence:** Auswertung der Umfrageergebnisse; es
   liegen erste echte Ergebnisse vor und sind ausgewertet (n=22,
   Gelegenheitsstichprobe, Zwischenstand; Erhebung läuft weiter, Ziel ≥ 40). Das
   Erhebungsinstrument ist der
   Umfragebogen & das Befragungskonzept (Phase II, Fragenkatalog in fünf
   Abschnitten) als Teil von Deliverable 2.
3. **Deliverable 3 – Business Model Landscape (Phase III):** Wettbewerber,
   Substitute und Alternativen als Geschäftsmodelle analysiert; Ableitung der
   Opportunity.
4. **Deliverable 4 – Business Model Canvas v1.0 (Phase V):** erstes,
   hypothesengetriebenes Geschäftsmodell.

> **Terminologie-Hinweis:** Die Markdown-Datei `docs/04_market_landscape.md` im
> Repository entspricht inhaltlich **Deliverable 3**. Die Dateinummer (04) folgt
> der laufenden Dateisortierung im Ordner und ist nicht mit der
> Deliverable-Nummer gleichzusetzen.

---

## 3. Problem Statement (wörtlich)

> "Eltern von Schulkinder:innen haben im Schulalltag während der Prüfungsphasen
> das Problem, den Überblick über bevorstehende Klausurtermine, Lernumfänge und
> Überschneidungen ihrer Kinder zu verlieren, weil Klausurpläne dezentral über
> Zettel, unterschiedliche Schul-Apps (Untis, SchoolFox etc.) oder mündliche
> Informationen kommuniziert werden. Bisher wird dieses Problem durch manuelles
> Übertragen in den Familienkalender, Nachfragen bei den Kindern oder
> Eltern-Chatgruppen gelöst. Dabei besteht insbesondere das Defizit, dass Termine
> kurzfristig übersehen werden, Vorbereitungszeiten fehlen und hoher
> organisatorischer Stress im Familienalltag entsteht."

---

## 4. Zusammenfassung der Deliverables-Inhalte

### 4.1 Deliverable 1 – Problem Brief (Phase I)

Beschreibt den familiären Schulalltag während der Prüfungsphasen als
Nutzungskontext. Bestehende Verhaltensweisen: manuelles Übertragen in den
Familienkalender, Nachfragen bei den Kindern, Eltern-Chatgruppen, Nutzung
schulzentrierter Apps mit eingeschränkter Eltern-Ansicht. Erkennbare Defizite:
kurzfristig übersehene Termine, fehlende Vorbereitungszeit, organisatorischer
Stress, dezentrale Informationen in uneinheitlichen Formaten.

**Ausgangshypothesen (noch nicht empirisch validiert):**

- **H1:** Eltern verlieren während der Prüfungsphasen regelmäßig den Überblick
  über Klausurtermine ihrer Kinder.
- **H2:** Die dezentrale Verteilung der Informationen über mehrere Kanäle ist eine
  Hauptursache des Problems.
- **H3:** Eltern nutzen für den Klausur-Überblick überwiegend keine
  spezialisierte, zentrale Lösung, sondern verteilte oder manuelle Behelfe
  (Schul-Apps mit eingeschränkter Elternsicht, Nachfragen, Chatgruppen, Zettel) –
  erhoben über Frage 2 und Frage 4. Die Qualitätsbewertung bestehender Apps
  erfolgt in der Marktanalyse, nicht über die Elternumfrage.
- **H4:** Das Problem verursacht spürbaren organisatorischen Stress und Mehraufwand
  im Familienalltag.
- **H5 (Nutzungs- und Zahlungsbereitschaft):** Es besteht Bereitschaft, eine
  zentrale, elternorientierte Lösung zu nutzen und ggf. dafür zu zahlen.
  - **H5a (Nutzungsbereitschaft):** Eltern würden eine zentrale Lösung nutzen –
    erhoben über Frage 5 (App wäre hilfreich).
  - **H5b (Zahlungsbereitschaft):** Eltern sind grundsätzlich bereit, für solche
    Lösungen Geld auszugeben – verhaltensnah erhoben über Frage 6 (schon einmal
    für ein Organisations-Hilfsmittel bezahlt).

### 4.2 Umfragekonzept (Phase II, Teil von Deliverable 2 – Customer Evidence)

Anonymer Online-Fragebogen über Microsoft Forms, Ziel 20–40 anonyme Antworten
von Eltern, Dauer ca. 2 Minuten. Keine personenbezogenen Daten. Bewusst
verschlankt auf wenige, gezielte Fragen: **7 Fragen (6 Pflicht + 1 optionale
offene Frage)** – eine Screening-Frage plus fünf inhaltliche Pflichtfragen
(Abschnitt 5 adressiert sowohl Nutzungs- als auch Zahlungsbereitschaft) und eine
optionale offene Abschlussfrage. Zustimmungsfragen als 5-stufige Bewertungsskala
(1 = niedrig, 5 = hoch). Fünf Abschnitte:

1. **Screening & Demografie** – F1: mindestens ein schulpflichtiges Kind?
   (Ja/Nein; bei "Nein" Umfrageende).
2. **Ist-Zustand & Informationskanäle** – F2: Kanäle für Klausurtermine
   (Mehrfachauswahl).
3. **Schmerzpunkte & Belastung** – F3: Stress durch Organisation der
   Prüfungsphasen (Likert 1–5).
4. **Bisherige Ausweichlösungen & Defizite** – F4: heutiges Vorgehen, um Termine
   im Blick zu behalten (Mehrfachauswahl).
5. **Lösungsbedarf / Problem-Solution-Fit** – F5: Nutzen einer zentralen App
   (Likert 1–5, H5a); F6 (Pflicht, Auswahl): schon einmal Geld für ein Familien-
   oder Lernorganisations-Hilfsmittel ausgegeben? (Ja/Nein/Weiß nicht, H5b);
   F7 (optional, offen): ideale Lösung / O-Ton.

Die **Zahlungsbereitschaft** (H5b) wird in der Kurzumfrage **verhaltensnah** über
F6 erhoben (tatsächliches früheres Zahlungsverhalten statt hypothetischer
Preisfrage). Eine konkrete Preis- bzw. Produkttest-Erhebung bleibt einer späteren
Testphase (Phase VI) vorbehalten.

### 4.3 Deliverable 2 – Customer Evidence – Stand der Auswertung

**Erste echte Ergebnisse ausgewertet (Stand 28.12.2026, Zwischenstand n=22).** Die
Auswertung in `docs/03_customer_evidence.md` umfasst Forschungsfrage,
Sample-Beschreibung (25 Antworten, 3 ausgescreent, 22 auswertbar), Auswertung je
Frage (F2–F7), sechs zentrale Erkenntnisse im Format Beobachtung → Interpretation
→ Konsequenz sowie den Hypothesen-Abgleich (H1–H5b). Kernbefunde: dezentrale,
überwiegend informelle Kanäle (H2/H3 gestützt), sehr hohe Zustimmung zur zentralen
App-Idee (F5 Ø 4,5; H5a stark gestützt), mittlere Belastung (F3 Ø 3,45; H4
teilweise) und ein **kritischer** Zahlungsbereitschafts-Befund (F6: nur 5/20 „Ja“;
H5b eher nicht gestützt). Es handelt sich um eine kleine, nicht repräsentative
Gelegenheitsstichprobe (Verbreitung über WhatsApp-Status); die Erhebung läuft
weiter (Ziel mindestens 40 Antworten). Es gibt **keine** erfundenen
Einzeldatensätze; aggregierte Werte in `data/survey_results_aggregated.csv`.

### 4.4 Deliverable 3 – Business Model Landscape (Phase III)

Analyse der Wettbewerber und Alternativen als **Geschäftsmodelle** entlang von
fünf Kriterien (Zielgruppen & Value Proposition; Kanäle & Kundenbeziehungen;
Erlös- & Kostenlogik; Partner & Ressourcen; digitale Skalierung/Daten/Netzwerk-
bzw. Plattformeffekte). Leitfrage: "Welche relevante Opportunity bleibt trotz der
bereits vorhandenen Lösungen bestehen?"

**Kernaussage / Opportunity (Hypothese, noch nicht validiert):** Kein bestehendes
Angebot bietet gleichzeitig eine **elternzentrierte, schul-/lernspezifische,
kindübergreifende und schul- bzw. app-übergreifend bündelnde** Klausurübersicht.
Direkte B2B-Schul-Apps sind schulzentriert (ein Klausur-/Klassenarbeiten-Modul
existiert bei Schulmanager Online bereits, aber pro Schule/Lizenz und ohne
Elternfokus über mehrere Kinder/Schulen). Indirekte B2C-Familien-Apps sind
generisch und erfordern manuelle Pflege. Substitute sind fehleranfällig und nicht
skalierbar. Die Lücke liegt also nicht darin, ob Klausurdaten digital existieren,
sondern in der elternzentrierten, app-übergreifenden Bündelung.

### 4.5 Deliverable 4 – Business Model Canvas v1.0 (Phase V)

Erstellt **vor** der Datenerhebung; alle Einträge sind **Hypothesen, noch nicht
validiert**. Kernpunkte:

- **Customer:** Eltern mit schulpflichtigen Kindern; besonders Mehr-Kind-Haushalte
  und berufstätige Eltern.
- **Value Proposition:** zentrale, elternorientierte Übersicht aller
  Klausurtermine, Lernumfänge und Überschneidungen; weniger Stress, rechtzeitige
  Vorbereitung.
- **Solution:** App/Dienst zur Bündelung von Terminen aus mehreren Kanälen,
  automatische Erinnerungen, Überschneidungs-Erkennung, Mehr-Kinder-Ansicht
  (Import/Abgleich aus Schul-Apps: technische Machbarkeit noch zu prüfen).
- **Channels & Relationships:** App-Stores, Elternnetzwerke, ggf. Kooperationen
  mit Schulen/Elternvertretungen; Self-Service mit proaktiven Erinnerungen.
- **Revenue & Costs:** Freemium mit Abo (Hypothese); Kosten für Entwicklung,
  Betrieb/Hosting, Support, Datenschutz-Compliance.
- **Resources & Partners:** Produktteam, sichere Dateninfrastruktur; Partner:
  Schulen/Elternvertretungen, ggf. Anbieter bestehender Schul-Apps für
  Schnittstellen.
- **Digital Logic & Scalability:** plattformbasiert, zentrale Datenhaltung mit
  Datenschutzfokus; Skalierung über digitale Distribution, Netzwerkeffekte über
  Weiterempfehlung (Hypothese).

---

## 5. Wettbewerbs- / Marktüberblick kompakt

Dieselbe Faktenbasis wie Deliverable 3. Belegte Angaben stammen von öffentlichen
Anbieter-Websites, abgerufen im Projektverlauf; darüber hinausgehende Aussagen
sind als Annahme gekennzeichnet.

### Kategorie A – Direkte B2B-Schul-Apps

Kunde ist die Schule/der Schulträger; Eltern sind nur Endnutzer.

- **Schulmanager Online:** über 4.000 Schulen, 33 modulare Bausteine (kostenlos
  testbar), u. a. ein Klausur-/Klassenarbeiten-Modul, Kalender, Stunden-/
  Vertretungsplan, Messenger, Krankmeldung, Zahlungen; B2B-Onboarding über die
  Schulleitung, Import aus Schulverwaltungssoftware. **Wichtig:** Das
  Klausur-Modul existiert bereits auf Schulseite, ist aber pro Schule/Lizenz und
  ohne kindübergreifenden Elternfokus.
- **Sdui:** Teil von "Seven Education", vernetzte Bildungsplattform mit drei
  Suites (Schulverwaltung; Kommunikation inkl. Chat/Videotelefonie/digitalem
  Klassenbuch/Cloud; Lernmanagement inkl. Notenbuch/Unterrichtsplaner),
  DSGVO-konform; B2B über Schulen, Kommunen, Ministerien (Beispiele: Saarland,
  Solingen).
- **SchoolFox** (Marke "fox education"): Schulkommunikations-App (Schulchats,
  Mitteilungen mit Lesebestätigung, digitales Klassenbuch, Sprechtags-/
  Abwesenheitsorganisation, Videokonferenzen, DSGVO-Cloud), Übersetzung in 46+
  Sprachen, App in 26 Systemsprachen, FoxPay als Zahlungsmanagement;
  Schwesterprodukt KidsFox für Kitas.
- **WebUntis / Untis** (untis.com): schulzentrierte B2B-Plattform für Schulen,
  Schulträger und Länder (Stunden-/Vertretungsplanung, Klassenbuch,
  Schulkommunikation, Schulverwaltung). Für Erziehungsberechtigte kostenlos, Zugang
  über die Schullizenz. Konkrete Lizenzpreise öffentlich nicht beziffert; genaue
  Preis-/Tarifstruktur bleibt Annahme (noch nicht validiert). _Quelle:
  Anbieter-Website untis.com, abgerufen im Projektverlauf._

### Kategorie B – Indirekte B2C-Familien-Apps

Kunde ist die Familie; generische Terminkoordination ohne Schulbezug.

- **TimeTree:** geteilter Kalender, Freemium; Gratis-Version werbefinanziert,
  Premium 2,99 €/Monat (erster Monat gratis; Quelle: App Store (DE)) mit
  werbefreier Nutzung, Dateianhängen, Event-Priorisierung,
  vertikaler Ansicht, dediziertem Support.
- **Google/Apple Familienkalender:** Teil der Plattform-Ökosysteme, für Endnutzer
  kostenlos; Monetarisierung indirekt über Ökosystem/Gerätebindung (branchenüblich
  bekannt; konkrete Mechanik teils Annahme).

### Kategorie C – Substitute (analog & informell)

Analoge Wandkalender, Hausaufgabenhefte, WhatsApp-Elterngruppen,
Kühlschranknotizen. Kein eigentliches Geschäftsmodell, meist kostenlos,
fehleranfällig, unstrukturiert, nicht skalierbar.

### Digitale Business-Model-Typen (Marktlogik)

Dominierende Muster: **B2B-SaaS-Abo** und **Lock-in** (Kategorie A, teils Hidden/
Transaktions-Revenue via FoxPay), **Freemium** und **Werbefinanzierung/Hidden
Revenue** (TimeTree, Google/Apple). **DVC-Logik:** Bei Kategorie A fallen Wert
(Eltern/Schüler) und Monetarisierung ("Capture" bei der Schule) auseinander; genau
hier setzt die elternzentrierte Opportunity an.

---

## 6. Verbindliche Leitplanken

- **Sprache:** durchgehend Deutsch.
- **Keine echte PII:** Das Repository ist öffentlich; es werden keine echten
  personenbezogenen Daten verwendet, nur generische Platzhalter. Die Umfrage ist
  anonym.
- **IU-KI-Regel:** Empirische Primärdaten dürfen **nicht synthetisch erzeugt** und
  als echt ausgegeben werden. Die vorliegenden echten Umfrageergebnisse werden
  daher **nur aggregiert** dokumentiert (`data/survey_results_aggregated.csv` und
  `docs/03_customer_evidence.md`); da die exakte Kreuztabelle je Person nicht
  vorliegt, werden **keine erfundenen Einzeldatensätze** in
  `data/survey_responses.csv` geführt.
- **Annahmen kennzeichnen:** Alle Aussagen über belegte Fakten hinaus sind als
  "Annahme (Hypothese, noch nicht validiert)" zu markieren; BMC-Einträge gelten
  vor der Datenerhebung als Hypothesen.

---

## 7. Glossar der Frameworks aus dem Kurs

- **Business Model Canvas (BMC):** Werkzeug mit **neun Bausteinen**
  (Kundensegmente, Wertangebote, Kanäle, Kundenbeziehungen, Einnahmequellen,
  Schlüsselressourcen, Schlüsselaktivitäten, Schlüsselpartner, Kostenstruktur) zur
  Beschreibung eines Geschäftsmodells auf einer Seite.
- **DVC-Framework (Design – Value – Capture):** trennt die Gestaltung eines
  Angebots (Design), den geschaffenen Wert (Value) und die Abschöpfung eines
  Teils dieses Werts durch den Anbieter (Capture); hilfreich, um zu erkennen, wo
  ein Modell tatsächlich Geld verdient.
- **St. Galler Business Model Navigator:** basiert auf dem **Magic Triangle**
  (Wer sind die Kunden? / Was wird angeboten? / Wie wird es erstellt? / Warum ist
  es profitabel – Wert) und auf **55 wiederkehrenden Mustern**, darunter
  Subscription, Freemium, Razor & Blade, Long Tail, Lock-in und Hidden Revenue.
- **Long-Tail-Debatte (Anderson vs. Elberse):** Chris Anderson argumentiert, dass
  digitale Plattformen vor allem aus der Summe vieler Nischenprodukte ("long tail")
  Erlöse ziehen; Anita Elberse widerspricht und betont, dass wenige Blockbuster
  weiterhin den größten Umsatzanteil tragen.
