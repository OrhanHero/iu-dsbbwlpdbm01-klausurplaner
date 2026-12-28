# Microsoft Forms – Schnellimport der Kurzumfrage

> Diese Anleitung importiert den Fragenblock der verschlankten Umfrage
> (6 Pflichtfragen + 1 optionale offene Frage) über die Schnellimport-Funktion
> von Microsoft Forms. Inhaltlich konsistent zu `02_umfragebogen.md`.

## Schritt für Schritt

1. **Fragenblock kopieren:** Den unten stehenden Import-Fragenblock (Fragen 1–7)
   komplett nach Microsoft Word kopieren.
2. **Als `.docx` speichern:** Das Word-Dokument als `.docx` ablegen.
3. **In Forms importieren:** In Microsoft Forms oben "Schnellimport" (bzw.
   "Fragen importieren") wählen → "Von diesem Gerät hochladen" → die gespeicherte
   `.docx` auswählen.
4. **Nach dem Import manuell nachziehen:**
   - **Screening-Verzweigung:** Bei **F1** die Verzweigung setzen – Antwort
     **"Nein"** → **Ende des Formulars** ("Verzweigung hinzufügen").
   - **F6 als optional markieren:** Bei allen Fragen außer F6 die Option
     "Erforderlich" aktivieren; **F6** bleibt **optional**.
   - **Einleitungstext einfügen:** Den Einleitungstext aus `02_umfragebogen.md`
     als **Formularbeschreibung** (unter dem Formulartitel) einfügen.
   - **Fragetypen prüfen:** Jede Frage auf den korrekten Typ kontrollieren
     (Einfachauswahl / Mehrfachauswahl / Text).
   - **"Anderes"-Felder:** Bei F2 und F4 die Option "Anderes" als freie
     Texteingabe aktivieren (Option "Andere Option hinzufügen").
   - **Kombinationshinweis F4:** Im Fragetext bzw. als Unterzeile ergänzen, dass
     "gar nicht" nicht mit anderen Optionen kombiniert werden soll.
5. **Hinweis zum Schnellimport:** Der Schnellimport erkennt Einfach- und
   Mehrfachauswahl sowie Textfragen zuverlässig. Likert ist hier als
   **5-stufige Einfachauswahl** umgesetzt und wird entsprechend als Auswahlfrage
   importiert.

---

## Import-Fragenblock (kopierbar)

1. Haben Sie mindestens ein schulpflichtiges Kind?
Ja
Nein

2. Über welche Kanäle erfahren Sie von Klausur-/Prüfungsterminen Ihrer Kinder? (Mehrfachauswahl möglich)
Schul-App (z. B. Untis, SchoolFox)
Zettel & Hefte
mündlich vom Kind
Eltern-Chatgruppe
E-Mail der Schule
Anderes, und zwar:

3. Die Organisation der Prüfungsphasen Ihrer Kinder verursacht bei mir Stress.
1 – trifft überhaupt nicht zu
2 – trifft eher nicht zu
3 – teils/teils
4 – trifft eher zu
5 – trifft voll zu

4. Wie behalten Sie die Klausurtermine heute im Blick? (Mehrfachauswahl möglich)
manuelles Übertragen in den Familienkalender
Nachfragen bei den Kindern
Eltern-Chatgruppen
Schul-App
gar nicht
Anderes, und zwar:

5. Eine App, die alle Klausurtermine Ihrer Kinder zentral bündelt, wäre für mich hilfreich.
1 – trifft überhaupt nicht zu
2 – trifft eher nicht zu
3 – teils/teils
4 – trifft eher zu
5 – trifft voll zu

6. Was müsste eine ideale Lösung leisten, damit sie Ihren Alltag spürbar erleichtert? (optional) (Offene Antwort)

---

## Abschlusshinweis

- Die Likert-Fragen (F3, F5) sind als **5-stufige Einfachauswahl** umgesetzt.
  Falls gewünscht, können sie in Forms nach dem Import manuell auf den Fragetyp
  **"Bewertung"** (Likert) umgestellt werden; für die Auswertung ist das nicht
  erforderlich, da die Skala 1–5 bereits in den Antwortoptionen beschriftet ist.
- Die Nummerierung 1.–6. im Import entspricht F1–F6 (F1–F5 Pflicht, F6 optional).
  Die technischen CSV-Felder (`respondent_id`, `zeitstempel`) sind **keine**
  Formularfragen und erscheinen nicht im Import.
