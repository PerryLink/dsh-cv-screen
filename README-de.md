# dsh-cv-screen

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | **Deutsch** | [Русский](README-ru.md)

100 % Offline-Plugin für Lebenslauf-Vorauswahl und Interview-Vorbereitung unter **DeepSeek Harness (DSH 0.4.x)** (Cordis ID: `perrylink-cv-screen`). Dedupliziert Mehrkanal-Bewerbungen, bewertet anhand strukturierter JD-Rubriken mit zeilengenauen Textbelegen, anonymisiert PII per Klick für Blind-Reviews und erstellt maßgeschneiderte STAR-Interviewfragen.

## Installation

```bash
dsh plugin --profile <name> add dsh-cv-screen
```

- **Kompatibilität**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den Standard-PTC-Modus von `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`, ohne native Abhängigkeiten.
- **Gescannte PDFs**: Bildbasierte Lebensläufe vorab lokal mit `dsh-ingest` per OCR in Text umwandeln.

## Werkzeuge

Reines Tool-Plugin (ohne eigene Web UI) mit 5 lokalen Werkzeugen:

| Werkzeug | Risikostufe | Beschreibung |
| --- | --- | --- |
| `cv_ingest_batch` | R1 Lokales Schreiben | Importiert Lebensläufe im Stapel und führt Dubletten über normalisierte Telefon-/E-Mail-Hashes zusammen. |
| `cv_parse_jd_rubric` | R0 Nur Lesen | Zerlegt Stellenbeschreibungen (JD) in gewichtete Muss- und Kann-Kriterien. |
| `cv_score_candidates` | R0 Nur Lesen | Bewertet Bewerbende strukturiert inkl. Ausschlussgründen und zeilenreferenzierten Belegen. |
| `cv_blind_anonymize` | R0 Nur Lesen | Erzeugt eine Blind-Review-Ansicht ohne Namen, Kontaktdaten, Alter, Geschlecht und Bias-Merkmale. |
| `cv_generate_questions` | R0 Nur Lesen | Erstellt gezielte STAR-Nachfragen auf Basis von Lebenslauflücken und JD-Schwerpunkten. |

## Typischer Ablauf

1. **Import & Anonymisierung**: Lebensläufe mit `cv_ingest_batch` deduplizieren und per `cv_blind_anonymize` anonymisieren.
2. **Belegbasierte Bewertung**: Mit `cv_parse_jd_rubric` und `cv_score_candidates` nachvollziehbare Rankings erzeugen.
3. **Interview-Leitfaden**: Für engere Wahl gezielte Fragen über `cv_generate_questions` erstellen.

## Konfiguration

Es sind keine Plugin-Konfigurationsschlüssel erforderlich. Alle 5 Werkzeuge sind nach der Installation sofort einsatzbereit.

## Sicherheit & Datenschutz

- **Netzwerkrichtlinie**: `Plugin Local-Only` / `Egress: Unknown (Host-Managed)`. Alle Schritte laufen lokal und offline; vor Weitergabe an entfernte Modelle empfiehlt sich `cv_blind_anonymize`.
- **Faire Auswahl & menschliche Entscheidung**: Gesetzlich geschützte Merkmale dürfen niemals als Ausschlusskriterium dienen; finale Entscheidungen treffen stets Menschen.

## Dokumentation & Lizenz

- Chinesische Marktbeschreibung: [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Englische Marktbeschreibung: [docs/MARKET-en.md](docs/MARKET-en.md)
- Screenshot-Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Lizenz: Apache-2.0 (siehe [LICENSE](LICENSE))
