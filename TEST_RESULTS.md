# Test results — serow-bd (factory run #690, 2026-12-20)

## Unit tests — `node tests/run-tests.js`

36/36 passed. Covers: 8 facts incl. exactly 1 safety card, full EN/বাংলা
bilingual + sourced facts, both taxonomy assessments present (rubidus /
sumatraensis / Vulnerable A2cd / CITES Appendix I), size range labelled,
never-tie safety text, 6 compare animals with bilingual fields, 8 places
(2 current / 2 rare / 1 historical / 3 habitat) bilingual + sourced, place
search (EN/BN/none) and status filters, 4 ID candidates + 6 bilingual clues,
ID ranking (serow/deer/gaur/goat/empty), size classifier (invalid, small,
below, within incl. 85/110 bounds, above, well-above), 8×4 bilingual quiz,
perfect/empty quiz scoring, log validation (valid, future, empty place, count
0/51/50 bounds, fractional count, over-long note), import validation
(valid/future/non-array), Bengali digits.

## Headless-Chrome smoke — `node tests/smoke.mjs`

40/40 passed (20 checks × 1280px and 390px, raw CDP, Playwright-cached
Chromium headless shell, file://): title, 8 tabs, 8 fact cards incl. safety
card, both scientific names present, no horizontal overflow, 6 compare cards,
8 place cards, Bangla search = 1, historical filter = 1 (Mymensingh), ID
helper ranks serow first from mane clue, size check 95 cm = within range +
overlap warning, empty-place log entry rejected, log added + persisted in
localStorage, 32 quiz options, quiz 8/8, Data tab (export/erase present),
Bangla toggle persisted, no overflow in Bangla mode, 0 page errors, 0 http(s)
network requests.

Both suites passed on the first run; no repair cycles were needed.
