# Texts that go out of date

Statements on the site that are true today (23 November 2026) and need an edit on or after the date shown.
Search the page data in `src/content/pages-json/` (and `src/content/apartments.ts`, `src/content/daei.ts`) for the quoted words.

| When | What to change | Where |
| --- | --- | --- |
| Mid-December 2026 | "ships from mid-December 2026", "Available from mid-December 2026", "New from mid-December 2026" → available now | AFIR page, VOOL Charger page, installer FAQ |
| December 2026 | "Price will be announced in December 2026" → the price or "ask your reseller" | AFIR page (controller upgrade) |
| 16 December 2026 | "Launching December 2026", "Join the waiting list" → DAEI is open, sign-up link | Home (What's new), DAEI page (EN, LT) |
| 1 January 2027 | "4G … from 1 January 2027" → drop "from" | Pricing, Software |
| 1 January 2027 | "LMC S … From January 2027", "Need load management before January?" → available now | LMC S page, LMC page, Home |
| 1 January 2027 | "Can I still install the current VOOL charger in December 2026?" → remove or rewrite; "What changes on 1 January 2027" → past tense | AFIR page, FAQ page |
| Q1 2027 | "V2G by firmware update, Q1 2027" → released, or a new date | AFIR, Charger, Integrations, Software |
| When KIK budget (€900,300) is used up | "Open until the budget runs out" → closed; check kik.ee | KIK page (EN, ET), Home pins |
| When a follow-up programme is announced | Germany: "Applications were accepted until 10 November 2026" | Germany page |
| Next Portuguese round | "The 2026 round was fully taken on 11 June 2026" | Portugal page |
| Every quarter | "20,000+ devices sold", "15 countries", partner list | Home, distributor programme, installer finder |

Also out of date and not replaceable from here: the seven translated charger and LMC datasheets in `public/downloads/datasheets/` are the 2024 versions.

| Beginning of 2027 | "Reading the car’s battery level returns at the beginning of 2027" and "The vehicle and inverter integration returns at the beginning of 2027" → available, or a new date | Software page, Solar charging page |
| Any time | "225 sites in nine countries have solar charging switched on (December 2026)" → refresh the count from Databot | Solar charging page |
| January 2027 | "VOOL LMC S from January 2027" → available | Solar charging page |

## Prices and crawlers (3 December 2026)

- No hardware prices are published anywhere: not on pages, not in structured data, not in `public/llms.txt`.
- `public/robots.txt` blocks all crawlers while this is a preview. Open it on launch day.
