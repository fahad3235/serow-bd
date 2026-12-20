# Serow BD — বন ছাগল Field Guide

Offline bilingual (English / বাংলা) field guide to the **serow** (বন ছাগল,
*bon chagol*), the goat-antelope of Bangladesh's hill forests.

**Taxonomy note (honest, unsettled):** the Bangladesh national assessment
treats it as *Capricornis rubidus* (red serow), **Endangered nationally**
(IUCN Bangladesh Red List Vol 2 Mammals, assessed 2015); the current global
IUCN assessment treats the mainland serow *Capricornis sumatraensis* as
**Vulnerable A2cd** (assessed 18 Feb 2020), population decreasing and severely
fragmented. This guide shows both, labelled — it never merges them. The serow
is also listed in CITES Appendix I.

**Live site:** https://fahad3235.github.io/serow-bd/
**Repository:** https://github.com/fahad3235/serow-bd
**Factory run:** #690 · 2026-12-20 (11:00 Asia/Dhaka slot)

## Problem

Most people in Bangladesh have never heard of the বন ছাগল, and those who meet
one may mistake it for a domestic goat — or worse, tie or handle a captured
animal, which can kill it through capture stress (myopathy). This guide
teaches recognition (serow vs goat vs gaur vs deer), where it is known from
(broad areas only), and the hands-off safety rule.

## Features

- **Guide** — 8 source-labelled fact cards: identity, the two taxonomy
  assessments shown separately, Bangladesh + global range, camera-trap and
  rescue records, size as a range across sources, behaviour, breeding, and a
  safety/threats card (never tie or handle; call the Forest Department).
- **Compare** — serow vs domestic goat vs gaur vs muntjac vs chital vs cow,
  qualitative look/life/telling-apart notes with overlap warnings.
- **Places** — 8 searchable, filterable entries (current / rare / historical /
  habitat type): Chittagong Hill Tracts evergreen forest, Greater Sylhet
  border forests, Rajkandi Reserve Forest, Sunamganj/Lawachhara rescue record,
  Greater Mymensingh (historical), and three habitat types. Broad areas only —
  no exact locations.
- **ID helper** — 6 observed clues rank serow / goat / gaur / deer
  possibilities. It never proves an identification.
- **Size check** — shoulder-height (cm) classifier against the reported
  ~85–110 cm range, with an explicit overlap warning at every band.
- **Sighting log** — date / general area (required) / count 1–50 / optional
  note, with validation (future dates rejected). Entries are personal notes,
  not proof and not a scientific record.
- **Quiz** — 8 bilingual questions drawn from the guide facts, with
  explanations and a persisted best score.
- **Data** — JSON export, validated JSON import (an invalid file changes
  nothing), and typed-`DELETE` erase.
- **EN/বাংলা toggle** persisted, Bengali digits in Bangla mode, fully
  offline: zero network requests, no tracking, data only in `localStorage`.

## Stack

Vanilla HTML/CSS/JavaScript. No build step, no dependencies, no backend.
`js/core.js` holds the data and pure logic (also loadable in Node for tests);
`js/app.js` renders the UI.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install / run

```sh
git clone https://github.com/fahad3235/serow-bd.git
cd serow-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Environment

No environment variables, no secrets, no API keys. Nothing leaves the browser.

## Testing

```sh
node tests/run-tests.js   # 36 unit checks on core logic
node tests/smoke.mjs      # 40 headless-Chrome checks (1280px + 390px, file://)
```

Smoke tests need a Playwright-cached Chromium headless shell under
`~/.cache/ms-playwright`. See `TEST_RESULTS.md` for the recorded run.

## Deployment

Static site — GitHub Pages from `main` branch, root folder. Any static host
works the same way.

## Sources (checked 2026-12-20)

- IUCN Red List, mainland serow *Capricornis sumatraensis* (assessed
  18 Feb 2020) — Vulnerable A2cd, decreasing, severely fragmented, >30%
  decline over three generations inferred, extant-resident country list,
  200–3,000 m elevation, CITES Appendix I:
  https://www.iucnredlist.org/species/162916735/162916910
- IUCN Bangladesh Red List Vol 2 Mammals, *Capricornis rubidus* (assessed
  2015) — Endangered nationally, Chittagong Hill Tracts / Greater Sylhet /
  historical Greater Mymensingh occurrence, Rajkandi camera-trap evidence,
  breeding: https://www.nationalredlist.org/assessments/nrld-327588
- Banglapedia, "Serow" — বন ছাগল name, size, coat/mane/ears, behaviour:
  https://en.banglapedia.org/index.php?title=Serow
- The Daily Star, "Rare red serow rescued in Sunamganj" — Dhulara BGB Camp
  rescue, Lawachhara Rescue Centre handover, ~95 cm / ~120 kg figures,
  capture-stress warning:
  https://www.thedailystar.net/environment/natural-resources/news/rare-red-serow-rescued-sunamganj-3504696

## Limitations

- Taxonomy is unsettled; both assessments are presented as published and are
  not reconciled here. Size figures differ between sources and are shown as a
  range. Birth-timing reports vary, so no firm birth month is stated.
- The ID helper and size check rank possibilities; neither can confirm an
  identification, and size bands overlap with goat, deer and young cattle.
- The sighting log is a personal notebook in your browser — it is not
  submitted anywhere, is not proof of a sighting, and is not a scientific
  record.
- No photos, exact locations or contact numbers are included, deliberately.

## Status

Built and tested locally (see `TEST_RESULTS.md`): 36/36 unit checks and
40/40 headless-Chrome smoke checks passed on 2026-12-20. Publication status
is recorded in the factory ledger. Never tie or handle a serow.
