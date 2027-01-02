# dsh-cv-screen

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | **Français** | [Deutsch](README-de.md) | [Русский](README-ru.md)

Plugin 100 % hors ligne de présélection de CV et de préparation d'entretiens pour **DeepSeek Harness (DSH 0.4.x)** (Cordis ID : `perrylink-cv-screen`). Déduplique les candidatures multicanaux, note selon une grille JD avec citations de lignes exactes, anonymise les PII en un clic pour une revue à l'aveugle et génère des questions STAR sur mesure.

## Installation

```bash
dsh plugin --profile <name> add dsh-cv-screen
```

- **Compatibilité** : DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC par défaut de `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`, zéro dépendance native.
- **PDF scannés** : Associez `dsh-ingest` pour extraire le texte OCR en local avant l'importation par lots.

## Outils

Plugin uniquement composé d'outils (sans Web UI dédiée) enregistrant 5 outils locaux :

| Outil | Niveau de risque | Description |
| --- | --- | --- |
| `cv_ingest_batch` | R1 Écriture locale | Importe un lot de CV et fusionne les doublons multicanaux via hachage normalisé téléphone/e-mail. |
| `cv_parse_jd_rubric` | R0 Lecture seule | Décompose la fiche de poste (JD) en critères indispensables et atouts pondérés. |
| `cv_score_candidates` | R0 Lecture seule | Note les candidats selon la grille avec motifs d'élimination et preuves ancrées par ligne. |
| `cv_blind_anonymize` | R0 Lecture seule | Génère une vue à l'aveugle masquant nom, coordonnées, âge, genre et champs biaisants. |
| `cv_generate_questions` | R0 Lecture seule | Produit des questions d'entretien STAR ciblées selon les lacunes du CV et priorités du poste. |

## Utilisation typique

1. **Import et anonymisation** : Lancez `cv_ingest_batch` puis `cv_blind_anonymize` pour la revue à l'aveugle.
2. **Notation sourcée** : Utilisez `cv_parse_jd_rubric` et `cv_score_candidates` pour classer avec extraits vérifiables.
3. **Préparation d'entretien** : Créez des questions sur mesure pour les finalistes via `cv_generate_questions`.

## Configuration

Aucune clé de configuration n'est requise. Les 5 outils fonctionnent immédiatement après installation.

## Sécurité et confidentialité

- **Politique réseau** : `Plugin Local-Only` / `Egress: Unknown (Host-Managed)`. Analyse, déduplication et anonymisation s'exécutent hors ligne en local.
- **Recrutement équitable et décision humaine** : N'utilisez jamais d'attributs protégés par la loi comme filtres d'exclusion ; la décision finale reste humaine.

## Documentation et licence

- Fiche marché en chinois : [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Fiche marché en anglais : [docs/MARKET-en.md](docs/MARKET-en.md)
- Scénario de captures d'écran : [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licence : Apache-2.0 (voir [LICENSE](LICENSE))
