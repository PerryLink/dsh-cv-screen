# dsh-cv-screen

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | **Português** | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

Plugin 100% offline de triagem em lote de currículos e roteiro de entrevistas para **DeepSeek Harness (DSH 0.4.x)** (Cordis ID: `perrylink-cv-screen`). Deduplica candidaturas multicanal, pontua por rubrica da vaga com evidências por número de linha, anonimiza PII em um clique para avaliação cega e gera perguntas STAR sob medida.

## Instalação

```bash
dsh plugin --profile <name> add dsh-cv-screen
```

- **Compatibilidade**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adaptado ao modo PTC padrão de `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`, zero dependências nativas.
- **PDFs digitalizados**: Use `dsh-ingest` previamente para OCR local de currículos em imagem.

## Ferramentas

Plugin somente de ferramentas (sem Web UI própria) com 5 ferramentas locais:

| Ferramenta | Nível de risco | Descrição |
| --- | --- | --- |
| `cv_ingest_batch` | R1 Escrita local | Importa currículos em lote e mescla duplicatas multicanal por hash normalizado de telefone/e-mail. |
| `cv_parse_jd_rubric` | R0 Somente leitura | Decompõe a descrição da vaga (JD) em critérios obrigatórios e diferenciais com pesos. |
| `cv_score_candidates` | R0 Somente leitura | Pontua candidatos na rubrica com justificativas claras e trechos ancorados por linha. |
| `cv_blind_anonymize` | R0 Somente leitura | Gera visão cega mascarando nome, contato, idade, gênero e campos sujeitos a viés. |
| `cv_generate_questions` | R0 Somente leitura | Cria perguntas STAR personalizadas a partir de lacunas do currículo e prioridades da vaga. |

## Fluxo típico

1. **Importação e anonimização**: Execute `cv_ingest_batch` e depois `cv_blind_anonymize` para triagem cega.
2. **Pontuação com evidências**: Use `cv_parse_jd_rubric` e `cv_score_candidates` para ranquear com citações literais.
3. **Preparo de entrevistas**: Gere perguntas direcionadas aos finalistas via `cv_generate_questions`.

## Configuração

Nenhuma chave de configuração do plugin é necessária. Todas as 5 ferramentas funcionam imediatamente após a instalação.

## Segurança e privacidade

- **Política de rede**: `Plugin Local-Only` / `Egress: Unknown (Host-Managed)`. Toda a análise e anonimização rodam offline no dispositivo.
- **Seleção justa e revisão humana**: Jamais utilize atributos legalmente protegidos como critério de eliminação; decisões finais de contratação cabem sempre a humanos.

## Documentação e licença

- Ficha de mercado em chinês: [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Ficha de mercado em inglês: [docs/MARKET-en.md](docs/MARKET-en.md)
- Roteiro de capturas de tela: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licença: Apache-2.0 (consulte [LICENSE](LICENSE))
