# AI_USAGE_LOG.md – Transparente Dokumentation des KI-Einsatzes

> **IU-Pflichtdokument.** Dieses Log dokumentiert nachvollziehbar, an welchen
> Arbeitsschritten KI-Werkzeuge eingesetzt wurden, wofür sie genutzt wurden und
> wie das Ergebnis geprüft wurde (übernommen, verändert oder verworfen). Ziel ist
> ein transparenter, verantwortungsvoller und reflektierter Umgang mit KI.

## Einsatzprotokoll

| Arbeitsschritt | KI-Werkzeug | Wofür eingesetzt? | Übernommen / verändert / verworfen |
| --- | --- | --- | --- |
| Erstellen des Repository-Grundgerüsts (README, PROJECT_CONTEXT, AI_USAGE_LOG, docs/01–05) | Kiro (CLI/IDE) | Anlegen der Verzeichnis- und Dateistruktur sowie Erstentwürfe der Markdown-Deliverables auf Basis des vorgegebenen Projektkontexts | Verändert: Entwürfe wurden inhaltlich geprüft, an die vorgegebene Terminologie und das wörtliche Problem Statement angepasst; keine erfundenen empirischen Daten übernommen |
| Ausarbeitung Deliverable 3 (Business Model Landscape) inkl. Recherche öffentlich zugänglicher Wettbewerber-Websites (Sdui, Schulmanager Online, SchoolFox, TimeTree) | Kiro | Strukturierung der Wettbewerbs-/Marktanalyse und Zusammentragen öffentlich zugänglicher Anbieterangaben als Faktenbasis | Verändert: Ergebnisse geprüft; belegte Angaben übernommen, unsichere oder nicht verifizierbare Angaben ausdrücklich als Annahme/Hypothese gekennzeichnet; keine erfundenen Zahlen übernommen |
| Erstellung der Kontextdatei NOTEBOOKLM_CONTEXT.md | Kiro | Konsolidierung des gesamten Projektkontexts in einer einzigen, in sich geschlossenen Datei als alleinige Quelle für Google NotebookLM | Verändert: Inhalt gegen die Repository-Dateien abgeglichen und auf Konsistenz (Terminologie, Deliverable-Nummern) geprüft; keine PII, Annahmen als Hypothese markiert |
| Erstellung der Projektdokumentations-Website (`website/`) und additive Integration der Doku in die Live-App (gh-pages) | Kiro | Aufbau einer statischen HTML/CSS/JS-Doku-Website sowie ergänzende Einbindung der Projektdoku in die bestehende Klausurplaner-App, ohne deren Funktionalität zu verändern | Verändert/übernommen: Inhalte aus den Deliverables übernommen und redaktionell geprüft; nur additive Ergänzungen, keine externen Abhängigkeiten, keine PII |
| Verschlankung der Umfrage auf 6 Fragen und Erstellung der Microsoft-Forms-Anleitung (`docs/forms_anleitung.md`) | Kiro | Reduktion des Fragenkatalogs auf je eine Frage pro Abschnitt (5 Pflicht + 1 optionale offene Frage) und Erstellung einer manuellen Anlege-Anleitung | Verändert; zuvor erzeugter, untauglicher Datei-Schnellimport wurde verworfen und durch die manuelle Anleitung ersetzt |
| Aktualisierung der Repo-Dokumentation (README, AI_USAGE_LOG, PROJECT_CONTEXT, HANDOVER) | Kiro | Abgleich von Repository-Struktur, Deliverable-Nummerierung, Live-Links und Statusangaben mit dem tatsächlichen Projektstand | Verändert: Angaben gegen `git ls-files` und den realen Stand geprüft; keine inhaltlichen Aussagen verfälscht, keine PII, keine erfundenen Primärdaten |
| Erweiterung der Umfrage auf 7 Fragen (neue verhaltensnahe Zahlungsbereitschaftsfrage F6) und konsistente Aktualisierung der Doku (01_problem_brief, 02_umfragebogen, forms_anleitung, survey_responses.csv, methodik-umfrage.html sowie index/README/NOTEBOOKLM_CONTEXT) | Kiro | Nachziehen der Doku an die in Microsoft Forms ergänzte 7. Frage; Schärfung von H5 in H5a (Nutzung, F5) und H5b (Zahlung, F6) | Verändert: Fragetexte über alle Dateien konsistent gehalten, Mapping- und Strukturangaben aktualisiert; keine echten Antwortdaten, keine PII (CSV bleibt Vorlage mit Platzhaltern) |
| Aufnahme und Dokumentation der Literaturquellen (Literaturverzeichnis und In-Text-Belege in projektbericht.md und literatur.md sowie Literatur-Ansicht der Projektwebseite); betrifft u. a. Osterwalder, Gassmann/Frankenberger/Choudury, Steiner & Benesch, Kandolf, Schwarz-Musch, Statista/DAK sowie die Long-Tail-Quellen Eckert/Hinz/Skiera und Elberse | Kiro | Analyse und Einordnung der vom Projektinhaber bereitgestellten Quellen (hochgeladene PDFs bzw. Rechercheergebnisse); Relevanzprüfung für das Projektthema; Vorauswahl-Empfehlungen; Formatierung der Angaben nach IU-APA; Formulierung dezenter In-Text-Belege (Seitenangaben); Klärung bibliografischer Details (z. B. korrekter dritter Autorenname des St. Galler Navigators = Choudury statt Csik; Zitierjahr des Springer-Sammelbands) sowie ein Vorschlag zur Argumentationsverknüpfung (Long Tail als Muster des St. Galler Business Model Navigators) | Verändert/übernommen nach Prüfung durch den Projektinhaber: Alle Quellen wurden vom Projektinhaber selbst bereitgestellt; es wurden keine Quellen, Seitenzahlen oder Inhalte durch die KI erfunden; finale Auswahl und inhaltliche Prüfung lagen beim Projektinhaber; KI-generierte Inhalte wurden nicht als Primärquelle/Primärdaten verwendet |
| Elternzentrierte Überarbeitung der Marktanalyse (Deliverable 3): neue Kategorie D „Eltern-/Familien-Schulplaner" (SchulPlaner-Eltern-Modus, FamilyPlan, FamilyWall, Dal Cin), Präzisierung der Eltern-Zugänge in Kategorie A, Korrektur des TimeTree-Preises von US-Dollar auf den verifizierten deutschen App-Store-Preis (2,99 €/Monat), zusätzliche Vergleichsspalte „Kollisions-Erkennung + Prüfungsfokus?" sowie belegte Neufassung des WebUntis/Untis-Eintrags (untis.com; für Eltern kostenlos über die Schullizenz). Betrifft docs/04_market_landscape.md, report/deliverable3_business_model_landscape.html, website/pages/markt-wettbewerb.html, docs/wettbewerber-apps-eltern-recherche.md und NOTEBOOKLM_CONTEXT.md sowie die Markt-Ansicht der Live-App. | Kiro | Strukturierung der elternfokussierten Wettbewerbsgruppen, Abgleich der vom Projektinhaber recherchierten Anbieterangaben und Euro-Preise (Store-Region Deutschland), Einarbeitung der Korrekturen in Bericht und Live-App sowie Ablage der Untis-Belegführung als reine Recherche-Notiz (ohne Literaturverzeichnis-Eintrag) | Verändert/übernommen nach Prüfung durch den Projektinhaber: Preise und Anbieterangaben vom Projektinhaber aus offiziellen Store-/Hersteller-Quellen bereitgestellt und verifiziert (u. a. TimeTree-Preis per App-Store-Screenshot); keine Preise oder Zahlen durch die KI erfunden; nicht öffentlich bezifferte Lizenzpreise ausdrücklich als Annahme markiert; keine PII |

> Weitere Einträge werden fortlaufend ergänzt (z. B. Umfrageauswertung,
> Business Model Canvas v2.0, Berichtserstellung).

## Grundsätze des KI-Einsatzes in diesem Projekt

- KI-Ausgaben werden grundsätzlich **geprüft und redigiert**, nicht ungeprüft übernommen.
- **Empirische Primärdaten** werden **nicht** von KI erzeugt. Umfrageergebnisse,
  Zahlen und Zitate stammen ausschließlich aus der tatsächlichen Erhebung.
- **Annahmen und Hypothesen** (z. B. im Business Model Canvas und in der
  Marktanalyse) werden explizit als solche gekennzeichnet.
- Es werden **keine echten personenbezogenen Daten** in das öffentliche
  Repository übernommen.

## Abschlussreflexion (Platzhalter – wird am Projektende ausgefüllt)

> _Dieser Abschnitt wird nach Abschluss des Projekts anhand der folgenden
> Leitfragen ausgefüllt._

- **Wo hat KI die Qualität verbessert?**
  _(wird am Projektende ausgefüllt)_
- **Wo hätte ungeprüfte Übernahme geschadet?**
  _(wird am Projektende ausgefüllt)_
