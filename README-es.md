# dsh-cv-screen

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | **Español** | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

Plugin 100% offline de preselección de currículums y preparación de entrevistas para **DeepSeek Harness (DSH 0.4.x)** (Cordis ID: `perrylink-cv-screen`). Unifica candidaturas duplicadas multicanal, puntúa con rúbricas JD citando líneas exactas del CV, anonimiza PII en un clic para revisión ciega y genera preguntas STAR personalizadas.

## Instalación

```bash
dsh plugin --profile <name> add dsh-cv-screen
```

- **Compatibilidad**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adaptado al modo PTC predeterminado de `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`, cero dependencias nativas.
- **PDFs escaneados**: Combínalo con `dsh-ingest` para extraer texto OCR local antes de la ingesta masiva.

## Herramientas

Plugin solo de herramientas (sin Web UI independiente) con 5 herramientas locales:

| Herramienta | Nivel de riesgo | Descripción |
| --- | --- | --- |
| `cv_ingest_batch` | R1 Escritura local | Importa currículums en lote y fusiona duplicados multicanal mediante hash normalizado de teléfono/correo. |
| `cv_parse_jd_rubric` | R0 Solo lectura | Descompone la descripción del puesto (JD) en requisitos imprescindibles y valorables con pesos. |
| `cv_score_candidates` | R0 Solo lectura | Evalúa candidatos según la rúbrica, mostrando motivos de descarte y evidencia con número de línea. |
| `cv_blind_anonymize` | R0 Solo lectura | Genera una vista ciega ocultando nombre, contacto, edad, género y atributos propensos a sesgo. |
| `cv_generate_questions` | R0 Solo lectura | Crea preguntas STAR a medida a partir de huecos en el CV y prioridades del puesto. |

## Flujo habitual

1. **Ingesta y revisión ciega**: Ejecuta `cv_ingest_batch` para deduplicar y `cv_blind_anonymize` para anonimizar.
2. **Puntuación con evidencia**: Usa `cv_parse_jd_rubric` y `cv_score_candidates` para obtener rankings verificables.
3. **Guion de entrevista**: Genera preguntas específicas para finalistas con `cv_generate_questions`.

## Configuración

No requiere claves de configuración a nivel de plugin. Las 5 herramientas funcionan de inmediato tras la instalación.

## Seguridad y privacidad

- **Política de red**: `Plugin Local-Only` / `Egress: Unknown (Host-Managed)`. Todo el análisis y anonimización se ejecutan localmente sin conexión.
- **Contratación justa y supervisión humana**: Nunca uses atributos legalmente protegidos como filtro de descarte; la decisión final corresponde siempre a revisores humanos.

## Documentación y licencia

- Ficha de mercado en chino: [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Ficha de mercado en inglés: [docs/MARKET-en.md](docs/MARKET-en.md)
- Plan de capturas de pantalla: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licencia: Apache-2.0 (ver [LICENSE](LICENSE))
