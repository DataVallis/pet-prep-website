# Animal register content (M5-R11)

| File | What | Who edits |
|---|---|---|
| `registry.json` | **Generated** in the `pet-prep` repo (`scripts/export-breed-registry.mjs`, schema 2) — never edit by hand. Species (slugs, names, status, fact groups, filters, comparison rows, species-wide facts, free plan), breeds (availability `in_app` / `coming_soon` / `info_only`, names, slugs, synonyms, facets, generic fact items with `source_ids`, health keys, suitability tags, game rules), sources. | export script |
| `registry.ts` | Types + loader (checks `schema_version`; `PETPREP_REGISTRY_FILE` builds from another file, e.g. a large test fixture — never in production). | dev |
| `en.ts`, `sl.ts` | Every word the register shows: units, qualifiers, field / category / statement words, stage names per species, game-rule sentences, filters, optional hand-written breed intros (`sources` must be in the breed's sources). | copy |

Availability lives in the export (pet-prep), not here: it is derived from `docs/research/app-release.json` there — "in the app" only for breeds in the last production release (store build or OTA), everything merged but not yet released is "coming soon" (David 2026-10-13). A release counts when at least one platform (iOS or Android) has it on production (David 2026-10-25).

**Automatic sync (2026-10-25):** `.github/workflows/registry-sync.yml` runs daily at 00:17 UTC, before the daily deploy (hourly until 2026-12-05; and on Run workflow). It fetches `docs/research/breed-registry.json` from pet-prep `main` (private since ~2026-11-30 — read with the repo secret `PET_PREP_READ_TOKEN`, root `README.md` »Repository secrets«), and when it differs: lint + build + tsc → commit `chore(register): sync breed registry from pet-prep <sha>` to `main` → dispatches "CI & Deploy" with target `none` (CI only; since 2026-11-04 petprep.si picks it up with the next daily deploy at 03:47 Europe/Ljubljana — up to ~1 day later, `DEPLOY.md`). It skips with a warning when the export does not build here yet (new words / portraits — the breed PR below carries it) or when pet-prep `main` lacks a breed the site already has. Manual refresh below is only needed for new breeds.

## Refresh the data

```bash
# in pet-prep
node scripts/export-breed-registry.mjs
node --test scripts/tests/export-breed-registry.test.mjs
# here
cp ../pet-prep/docs/research/breed-registry.json src/content/registry/registry.json
npm run lint && npm run build && npx tsc --noEmit
```

`next build` renders every value of the registry in both languages once (`validate()` in `src/lib/registry/views.ts`) and fails when words are missing — e.g. a new unit, category value, fact group, game rule or species. Add them to `en.ts` and `sl.ts`.

## Optional breed fields (read when the export provides them)

| Field | Type | Effect on the site |
|---|---|---|
| `updated` | `"YYYY-MM-DD"` | "Updated" date on the breed page, sitemap `lastmod`, JSON-LD `dateModified`; catalogue date = latest breed. Without it: `registryUpdated` in `src/lib/registry/views.ts`. |
| `portrait` | `{ file, width, height, kind: "ai_photo" \| "ai_illustration" } \| null` | Image at the top of the breed page (caption "AI-generated photo" / "Fotografija, ustvarjena z AI"; older `ai_illustration` exports: "AI-generated illustration"), `og:image` of the breed page and a lazy 48 px thumbnail in catalogue rows. The file must be at `public/animals/<species EN slug>/<file>` or the build fails. Without it the breed is not shown at all (next row). |
| `portrait` (absent) | — | A breed whose export has no `portrait` is **not shown anywhere on the site** (no page, list entry, index or sitemap URL) until the portrait arrives — David 2026-10-19: a breed never appears without its photo (`withPortraitsOnly()` in `registry.ts`; the build log names the hidden breeds). |
| `portrait.colours` | `Array<{ key, label: { en, sl }, file, default?: true }>` | Standard coat colours (M5-R11-08, David 2026-10-26). With two or more, the breed page shows a **Coat colour / Barva dlake** radio group of chips under the portrait; choosing one swaps the portrait to that colour's AI image (same box, the old image stays until the new one has loaded, hover/focus preloads; caption unchanged; alt `"Border collie, rdeče-bel — fotografija (AI)"`). `default` = first-selected colour (else the first). `file` is `"<file>"` or the pet-prep output path `"<species id>/<file>"` (e.g. `dog/border-collie--red-white.webp`) — both resolve to `public/animals/<species EN slug>/<file>`; a missing file, duplicate key, missing label or two defaults fails the build. Without JavaScript the default colour is shown and the chips stay invisible (space kept). Absent or fewer than two → the page is unchanged. Share card, `og:image` and catalogue thumbnail always use `portrait.file`. |
| `same_as` | `string[]` | Authority URLs of the breed (Wikidata / Wikipedia) in JSON-LD `about.sameAs`. |

Never ship a placeholder portrait: test with `PETPREP_REGISTRY_FILE=<fixture.json>` and a local image that is not committed.

## Generated from the data (no extra fields needed)

- **At a glance** (`<dl>` under the intro): the species' `compare_fields`, each with every sourced value.
- **Questions and answers** (visible + `FAQPage` JSON-LD): exercise, lifespan, size, grooming and "who it suits", only for topics with facts; every answer lists each source's value with its source ids.

## Add a species or breed

Species and breeds are data: add them in the pet-prep export. Here you only add the words the build asks for (and, optionally, an intro). No layout change is needed.

Rules: facts only with a source; standards paraphrased (no long quotes); never “hypoallergenic”; health = information only, not vet-reviewed, no cancer percentages; game numbers only in “How PetPrep simulates it”.
