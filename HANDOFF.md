# N7 Commander Companion — Agent Handoff

This document lets a fresh LLM/agent take over the `LE-Guide` folder and continue working on it without the previous session's context. Read it top to bottom before touching anything.

## 1. What this project is

An **offline, static, single-page web app** — a fan-made companion/codex for **Mass Effect Legendary Edition** (the LE trilogy). No build step, no server, no framework; opens straight from `file://`. All state lives in `localStorage`, so the page works completely offline.

The site is **tailored to exactly one run profile** (see below) — content, orderings, equipment picks, and mod notes all assume that playthrough. Do not "generalize" it.

`index.html` is the only HTML file. It loads six scripts, in this order (do not reorder):

1. `js/storage.js` — persistence layer
2. `js/data-me1.js` — ME1 content (`window.ME1`)
3. `js/data-me2.js` — ME2 content (`window.ME2`)
4. `js/data-me3.js` — ME3 content (`window.ME3`)
5. `js/data-db.js` — reference databases (`window.DB`)
6. `js/app.js` — the render engine (expects 1–5 to exist)

## 2. The run profile (canonical)

Every data file repeats this in its header comment. It is the north star for all content decisions:

- Difficulty: **Insanity**
- Scaling: **Classic 1–60** (Legendary scaling toggle exists in the UI; Classic is the MWBC-compatible default)
- Morality: **100% Paragon**
- Class: **Soldier**, bonus power **Barrier** (from the German guide: Soldat + Barriere)
- Core squad: **Liara + Tali** (ME1); later games keep Liara/Tali where applicable. ME3's "delete everything" build is Garrus + N7 Typhoon, but the run plan is still Liara + Tali.
- Romance: **Tali** (ME2/ME3); **Liara** in ME1, with Tali's loyalty intact for ME2 import
- Import chain: **same character ME1 → ME2 → ME3**
- Modlist: **Milky Way Bar Crawl (MWBC)** installed for all three games (LE1–LE3); Pinnacle Station DLC restored; full achievements
- ME3: **Destroy** ending assumed (Shepard survives / highest EMS)

## 3. File inventory and responsibilities

| File | Size | Role |
|---|---|---|
| `index.html` | 6.1 KB | HTML shell; sidebar nav (3 ME groups + Galaxy Map, Equipment DB, Enemy DB, Mod Notes); search box; 8 empty `.view` sections |
| `css/style.css` | 27.5 KB | All styling, dark N7 theme (do not add inline styles) |
| `js/app.js` | 43.5 KB | Render engine — see §5 |
| `js/storage.js` | 2.9 KB | `N7Store` wrapper, see §6 |
| `js/data-me1.js` | 45.8 KB | `window.ME1`: profile, char creation, skill planner, squad builds, equipment guide, mission order, side quests, Pinnacle & BDTS, romance & morality, achievements, import checklist |
| `js/data-me2.js` | 15.7 KB | `window.ME2`: char & bonus, recruit/mission order, suicide mission plan, equipment, Tali romance, achievements, import checklist |
| `js/data-me3.js` | 14.7 KB | `window.ME3`: char & bonus, priority order, Rannoch peace, war assets, equipment, Tali romance, achievements, endings |
| `js/data-db.js` | 10.1 KB | `window.DB`: equipment (16), enemies (12), galaxy (3), MWBC mod notes (3) |
| `ME1_Insanity_Guide.html` | 4.8 KB | Original **German** source guide (Soldat + Bonus Barriere, Stammteam Liara + Tali, Kaidan "nur für Dämpfung-Erfolg"). The site content was derived from it. Keep as reference |
| `tools/n7test.js` | — | Vendored jsdom smoke-test harness (§8). Do not change without re-running it |
| `package.json` | — | Dev metadata; pins `jsdom@^30`; `npm test` runs the harness. `node_modules/` is a dev artifact |

## 4. Data shapes

All data files assign plain objects to `window.ME1` / `ME2` / `ME3` / `DB`. Familiarize yourself with each before editing:

- **profile** — array of rows rendered on the dashboard (exactly 7 rows, `data-profile-row` style)
- **char / skills / squads / equip / order / side / dlc / romance / ach / import** — block objects with `title`, `html` or `tips` / list items; accordions are generated from these (`n7-acc` sections with `data-game` + `data-acc` id matching the nav links in `index.html`)
- **skill planner** — `ME1.skills`: 12 skill rows + 4 level-phase rows; tiers tagged `.tag.s` / `.tag.c`; budget panel "100 talent points"; "Barrier Mastery" bonus-talent explanation; classic/legendary scaling tables; veteran plan (12 rows, leads with Assault Rifles, skips First Aid); spec panel recommends **Commando** with Shock Trooper fallback
- **DB.equipment** (16 cards, 4 tagged ME2) / **DB.enemies** (12, 2 ME1) / **DB.galaxy** (3) / **DB.mods** (3) — see §7 for the schema and the gear audit already done

## 5. Render engine (`js/app.js`)

- **Views**: 8 total (`dashboard`, `me1`, `me2`, `me3`, `galaxy`, `equipment`, `enemies`, `mods`). Exactly one `.view` has `.active`; dashboard is active by default.
- **Rendering**: `esc()` for escaping, `parseKey()` / `tag()` helpers, `skillsView(skills, veteran, classic)` re-renders the skill planner; plan switch buttons (`data-set="exp"` / `data-set="scale"`) call `N7Store.setPref` and re-render.
- **Accordions**: 25 total (10 ME1 / 7 ME2 / 8 ME3), ids match nav `data-acc` values (`me1-char`, `me1-order`, `me2-suicide`, `me3-rannoch`, `me3-ach`, …).
- **Search**: filters `ME1/ME2/ME3/DB` content, dropdown results in `#search-results`, navigates to the owning view/accordion (e.g. "HMWA X" → equipment view). Search must return ≥1 result for HMWA.
- **Checklists**: `n7-check` class, state persisted; "Reset progress" button clears the store.
- **Dashboard**: 7 profile rows, 4 progress bars (`#prog-me1`, `#prog-me2`, `#prog-me3`, `#prog-total`), 4 stat chips.

## 6. Persistence (`js/storage.js`)

- `window.N7Store`, localStorage key **`n7codex.state.v1`**.
- API: `getPref(key, dflt)` / `setPref(key, val)`. **Gotcha:** `setPref` persists `!!val` — writing `false` must not delete the key, and defaults like `N7Store.getPref("skillsClassic", true)` mean Classic is the default.
- Pref keys in use: `skillsVeteran`, `skillsClassic`.

## 7. Reference databases (`js/data-db.js`) — gear audit already done

A web-verified audit corrected several bogus entries. **Do not revert these.**

ME1 fixes:
- **Savant X** retagged **Omni-Tool / Biotic Amp** (Savant is NOT a pistol) — source "Bring Down the Sky reward (level-scaled) / high-level loot"; note says save BDTS for late. Real ME1 weapons are the Spectre Requisitions "Master X" line.
- **HMWSG Master X** (ME1 Shotgun) — replaced bogus "Pride of the Reckoning X"; source Spectre Requisitions.
- **HMWSR Master X** (ME1 Sniper) — replaced bogus "Fulcrum X"; 336 dmg / 86 acc; source Spectre Requisitions.
- **Colossus Heavy Armor X** — source now includes "Pinnacle Station convoy / BDTS reward / random loot".

ME2 fixes:
- Replaced bogus "Black Widow (ME2)" with **M-96 Mattock** — Firepower Pack DLC (armor locker), free; note: upgrade first (per ME2 skills).
- **M-920 Cain** — source fixed to "Normandy research — 25,000 iridium (after Heavy Weapon Ammo ×4)" (was wrongly "Vault on Freedom's Progress — Lair of the Shadow Broker").
- **Widow** — source fixed to "Collector Ship choice (Soldier takes the Revenant instead)" (was "Random find early").
- Praetorian enemy strat: "use Cain/Widow" (was "Cain/Black Widow").

ME3 fixes:
- **Cerberus Harrier** — "Spectre Requisitions (Citadel Embassies) — 150K credits".
- **M-7 Lancer** — "Citadel DLC — Archives vault (Citadel Archives: Escape)" (was bogus "Arena completion").
- **N7 Typhoon** — "Spectre Requisitions (Citadel Embassies) — 150K credits" (was bogus "Prize from Banshee/Sabre missions"; real source is Groundside Resistance Pack / Spectre Requisitions).
- **Black Widow** — "Spectre Requisitions (Citadel Embassies) — 250K (125K in LE)" (was bogus "Kassa Fabrication").
- Armor entry "Aegis / Kestrel armor" (nonexistent) → "Kassa Fabrication / Rosenkov / Armax Arsenal pieces" via Spectre Requisitions.

Counts are intentionally stable: **16 equipment cards (4 ME2), 12 enemies (2 ME1), 3 galaxy cards, 3 mod cards**. Any edit that changes these counts will break the harness.

## 8. Verification — how to run checks

The test harness is now vendored into the repo. Two checks:

1. **Syntax**: `node --check js/<file>.js` for each edited file (Node is at `C:\Program Files\nodejs`; prepend to `$env:Path` on Windows if `node` is not found).
2. **Harness**: jsdom smoke test at `tools/n7test.js` (jsdom dev dependency is installed in the repo). Run with workdir = project root:
   `node tools/n7test.js`   (or `npm test`)
   It reads `index.html`, inlines the six scripts, and asserts ~100 invariants (view/accordion/card counts, skill-planner behavior, pref persistence, search navigation). It exits non-zero on any failure.

Setup notes for a fresh machine: `npm install` in the repo root installs jsdom. If `node` is not on `PATH` (Windows), prepend `C:\Program Files\nodejs` to `$env:Path`. If you ever need to reinstall jsdom: `npm i -D jsdom@^30`.

## 9. Suggested next steps (in priority order)

1. Continue content work if requested (e.g. expand a game's section) — always keeping §2's profile and §7's counts intact, and re-running both checks after every change.
2. Optional: this document + the vendored harness should be enough for any future agent; extend the harness if new UI surfaces (views, accordions, cards) get added.

## 10. Guardrails

- Do not reorder scripts in `index.html`.
- Do not break the invariant counts in §7.
- Do not add external CDNs, frameworks, or build steps — the app must keep working from `file://`.
- Content must stay tuned to the §2 run profile.
- Keep styling in `css/style.css`; don't add inline styles.
- The German guide file is source material; do not delete it.
