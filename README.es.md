<p align="center"><img src="assets/demo.gif" alt="ARA 1573 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1573 logo" width="120"></p>

# ARA 1573 — Cuaderno de Derechos Quilombolas

**Cuaderno del territorio comunitario para registros, documentos y etapas de reconocimiento quilombola — privado y sin conexión.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1573/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1573 mantiene registros de derechos de la comunidad quilombola (título de la tierra, reconocimiento, cultura, infraestructura, memoria), sigue documentos y etapas pendientes y arma una lista de seguimiento para la asociación comunitaria.

- Panel oscuro premium con panel héroe propio (Mapa del territorio comunitario), registros clicables y barras de prioridad
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico generado por el propio código

## Interfaz

![ARA 1573](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutar

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1573 demo
./bin/ara1573 notebook exemplo/records.json
./bin/ara1573 grafico > assets/grafico.svg
./bin/ara1573 serve   # http://127.0.0.1:15730
make check
```

## Demo determinista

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

## Ejemplo de entrada

Ver [`exemplo/`](exemplo/) — datos ficticios fijos (fecha de referencia 2026-12-18), totalmente sin conexión. Cada ítem: `name`, `kind`, `level` (1–5), `status`, `evidence` (nº de evidencias/documentos archivados).

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1573","porta":15730}` |
| GET | `/api/demo` | deterministic demo |
| POST | `/api/notebook` | analyze `{"items":[...]}` |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Funciona solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN predeterminado, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Límites jurídicos honestos: este es un organizador local y guía en lenguaje sencillo, basado solo en los datos que aportas. NO es asesoramiento jurídico y no sustituye a un abogado, la defensoría pública ni organismos oficiales. Las leyes, plazos y procedimientos varían según el lugar y cambian con el tiempo: confirma siempre en fuentes oficiales y con profesionales cualificados antes de actuar.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
