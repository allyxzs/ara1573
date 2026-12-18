<p align="center"><img src="assets/demo.gif" alt="ARA 1573 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1573 logo" width="120"></p>

# ARA 1573 — Caderno de Direitos Quilombolas

**Caderno do território comunitário para registros, documentos e etapas de reconhecimento quilombola — privado e offline.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1573/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1573 mantém registros de direitos da comunidade quilombola (título da terra, reconhecimento, cultura, infraestrutura, memória), acompanha documentos e etapas pendentes e monta uma lista de acompanhamento para a associação comunitária.

- Dashboard escuro premium com painel-herói próprio (Mapa do território comunitário), registros clicáveis e barras de prioridade
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline, gráfico gerado pelo próprio código

## Interface

![ARA 1573](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1573 demo
./bin/ara1573 notebook exemplo/records.json
./bin/ara1573 grafico > assets/grafico.svg
./bin/ara1573 serve   # http://127.0.0.1:15730
make check
```

## Demo determinística

```text
ARA 1573 — Quilombola Rights Notebook (demo, 2026-12-18)
- Boundary survey documents · title · level 5/5 · pending · evidence 2
- Collective title application · title · level 5/5 · in_process · evidence 6
- Community self-recognition record · recognition · level 4/5 · recognized · evidence 3
- Water supply request · infrastructure · level 4/5 · pending · evidence 1
- Elders oral-history archive · memory · level 3/5 · in_process · evidence 0
- Traditional festival safeguarding · culture · level 3/5 · in_process · evidence 2
6 records · readiness 42% · urgent open 3 · avg level 4
```

## Exemplo de entrada

Veja [`exemplo/`](exemplo/) — dados fictícios fixos (data de referência 2026-12-18), totalmente offline. Cada item: `name`, `kind`, `level` (1–5), `status`, `evidence` (nº de evidências/documentos arquivados).

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1573","porta":15730}` |
| GET | `/api/demo` | deterministic demo |
| POST | `/api/notebook` | analyze `{"items":[...]}` |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com preferência salva em `localStorage`.

## Limites honestos

Limites jurídicos honestos: este é um organizador local e guia em linguagem simples, baseado apenas nos dados que você fornece. NÃO é aconselhamento jurídico e não substitui advogado, Defensoria Pública nem órgãos oficiais. Leis, prazos e procedimentos variam por lugar e mudam com o tempo — confirme sempre em fontes oficiais e com profissionais qualificados antes de agir.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
