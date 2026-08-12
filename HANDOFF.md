# Pathfinder — Stakeholder Concept Dashboard — Handoff

Status snapshot for continuing this work in a different tool (Codex or otherwise).
Written 2026-08-12. Everything below reflects the code as it exists on disk right now.

## 1. What this is

A standalone, self-contained Next.js app that mocks up what the real **Pathfinder**
product (Rwanda labor-market intelligence platform) could show four different
stakeholders: academic institutions, government/policy, employers, and students.
It is a **pitch/concept artifact** — realistic UI, illustrative (hand-authored) data,
no backend, no auth, no database. Purpose: get stakeholder/investor buy-in on the
product direction before building the real thing.

**This is intentionally a separate project from the real Pathfinder app.**

- Real app: `/home/innocent/Downloads/Olga/pathfinder` — a genuine Next.js 16 + Prisma +
  Neon Postgres multi-tenant SaaS with real auth, already has Institution and Government
  dashboards live (F-01 to F-08 per its own `CLAUDE.md`). Read `pathfinder/CLAUDE.md`
  before touching it.
- This app: `/home/innocent/Downloads/Olga/Mock` — no dependency on the real app, no
  shared code, no shared database. Built this way **on explicit user instruction** — an
  earlier attempt was made inside the `pathfinder` repo directly and the user asked for
  it to be reverted and moved here instead. **Do not merge this into `pathfinder` or
  import from it without asking the user first** — that reversal was deliberate.

## 2. How to run it

```bash
cd /home/innocent/Downloads/Olga/Mock
npm install      # if node_modules isn't already present
npm run dev      # Next.js dev server, Turbopack
```

Opens on `http://localhost:3000` (or next free port). No `.env` needed — there is no
backend, no database, nothing to configure. `npx tsc --noEmit` and `npx eslint app
components lib` should both come back clean; keep them that way.

## 3. Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.3.0, App Router, Turbopack |
| React | 19.2.8 |
| Styling | Tailwind CSS v4 (`@import "tailwindcss"` in `globals.css`, not a config file) |
| Charts | Recharts 3.10.1 |
| Icons | lucide-react |
| Fonts | Inter (UI text) + Geist Mono (tabular numbers only, via `.tnum` class) |
| State | Plain React `useState` in `app/page.tsx` — no router, no store |

**Important — this Next.js version has real API differences from training-data-era
Next.js.** There's an `AGENTS.md` file at the repo root that says as much and points
at `node_modules/next/dist/docs/` for the authoritative docs. Concretely hit during
this build: `LayoutProps<"/">` typed prop instead of `{ children: React.ReactNode }`
on the root layout — don't "fix" that back to the old signature, it's correct for this
version.

## 4. Navigation architecture

Everything lives in one client component: `app/page.tsx`. There is no Next.js
routing — navigation is `useState<TabId>('institution')` for the stakeholder plus
`useState<string>('overview')` for the section within it. Two-level nested nav:

- 4 stakeholders (`tabs` array) = primary sidebar nav
- Each stakeholder has its own sub-nav (`sectionsByTab` record) rendered indented
  under the active stakeholder only — collapsed for the other three
- Clicking a stakeholder resets `section` to `'overview'`
- Main canvas renders one focused section at a time via a long chain of
  `{tab === 'x' && section === 'y' && (...)}` blocks in `page.tsx` — **this is the
  pattern to follow when adding a new section**: add its `SectionDef` to
  `sectionsByTab`, add its render block, done.

Current sections:

```
institution: overview, explorer, catalog, forecast, outcomes, employer-signals
government:  overview, gaps, targets, roi, trends
employers:   overview, scarcity, regions, sources, difficulty
students:    overview, profile, roi, pathway
```

## 5. The centerpiece: the taxonomy graph

This is what the whole institution section was rebuilt around, after the user
explicitly pushed back twice on earlier card/accordion-based attempts and asked for
an actual node-link graph.

**Data model** — `lib/curriculumData.ts`:

```
Degree (1, hardcoded name "Master's in Information Technology")
  └─ Concentration[] (3: Software Engineering, Cybersecurity, Data Science)
       ├─ Course[] (each has .skills: string[] — what's taught)
       └─ occupation: { name, requiredSkills: RequiredSkill[] }
            RequiredSkill = { skill, demandPct, trend: 'rising'|'stable'|'falling', history: number[] }
```

Helper functions on that module: `getTaughtSkills(concentration)` (union of course
skills), `getGapAnalysis(concentration)` → `{ taught, matched, gap, matchPct }`,
`courseTeaches(course, skillName)`. **This is the single source of truth** — the
graph, the catalog, the forecast panel, and the employer "talent sources" panel all
derive from it. If you add a 4th concentration or change skill lists, everything
downstream updates automatically except `TalentSourceRanking.tsx` and
`SkillsTrendChart.tsx`, which have their own separately hand-authored illustrative
data (see §7).

**Rendering** — `components/institution/TaxonomyGraph.tsx`:

- Two-layer composition: an absolutely-positioned `<svg viewBox="0 0 100 100"
  preserveAspectRatio="none">` for the bezier link paths, with absolutely-positioned
  HTML `<div>` nodes on top, both driven from the same `{x, y}` percentage
  coordinates computed in `useLayout()`. This is what keeps the lines and the boxes
  perfectly aligned without any ResizeObserver/ref-measurement code.
- Four columns at fixed x-percentages (`COL` constant): concentration (11%) →
  courses (38%) → skills (65%) → occupation (89%).
- Skill nodes are **one continuous evenly-spaced list** (`[...surplus, ...matched,
  ...gap]` in that order), not three separately-banded zones. An earlier version
  used fixed-height bands per category and it overlapped badly whenever one category
  had more items than its allotted band — **do not go back to fixed bands**; the
  single-sequential-list-with-dynamic-container-height approach is what fixed it.
- Container height is computed dynamically: `rowCount = max(courseCount,
  skillCount)`, `heightPx = rowCount * ROW_PX(60) + TOP_PAD(60) + BOTTOM_PAD(40)`.
  The outer wrapper caps this at `maxHeight: 560` with `overflow-auto` so the panel
  doesn't blow out the page — you scroll inside it instead.
- Node color state: green = taught AND required ("matched"/"Covered"), amber =
  required but no course teaches it ("gap" — the missing edge on the course side
  *is* the visual), gray = taught but not required by this occupation ("surplus").
- Hover a node → `hovered` state → connected edges/nodes get emphasized, everything
  else dims to 0.3 opacity. Edges use `vectorEffect="non-scaling-stroke"` with
  explicit pixel widths (1.5 / 2.4) — **do not drop these below ~1.2px**, an earlier
  version used 0.35/0.6 and the lines were essentially invisible hairlines.

**`SkillsGapExplorer.tsx`** wraps this: concentration-picker cards (with their own
mini match-% bar) above the graph, an "Analysis & Insights" panel below it (ring +
matched/gap chip lists, plain text summary). This is the section rendered at
`institution → explorer`.

**`TaxonomyCatalog.tsx`** (`institution → catalog`) is the deliberately
*non-interactive, non-filtered* complement to the graph — every concentration, every
course, every skill, every occupation, all visible at once, no clicking required.
The user asked for this explicitly as "complete information," separate from the
filtered/interactive explorer.

**`CurriculumForecast.tsx`** (`institution → forecast`) flattens `getGapAnalysis()`
gap skills across all three concentrations, sorts by `demandPct` descending, shows
top 6 with a sparkline of `.history` and a hardcoded "suggested course name" lookup
table (`suggestedCourseName()` — a plain object literal, not derived from anything;
extend it if you add new gap skills that need a course-name suggestion).

## 6. Design system

All theming is CSS custom properties in `app/globals.css`, switched via
`data-theme="light"|"dark"` on `<html>`. **Light is the default** (per explicit user
request — this was flipped from an earlier dark-only version). Three layers, in this
priority order: `:root[data-theme="light"|"dark"]` (explicit, set by the toggle) >
`@media (prefers-color-scheme: dark) { :root:not([data-theme]) {...} }` (pure-CSS
fallback for OS preference, before JS runs) > bare `:root` (= light values, the
hard default).

Token names: `--bg`, `--surface`, `--surface-solid`, `--surface-hover`, `--border`,
`--border-strong`, `--label` / `--label-secondary` / `--label-tertiary`, `--fill` /
`--fill-strong`, `--row-hover`, `--shadow`, plus semantic hues `--blue --indigo
--purple --pink --orange --yellow --green --teal --red` (Apple's actual light/dark
system-color values, deliberately — that's what "make it look like Apple" cashed out
to). **Never hardcode a hex color or `rgba(255,255,255,...)` in a component** — every
existing hardcode of that form was a real light-mode bug found and fixed during this
session (search history if you want the specifics; the fix pattern was always "route
it through one of the tokens above").

`.glass` / `.glass-strong` utility classes = the card surface treatment
(background + border + backdrop-blur + shadow, all token-driven). `.tnum` = tabular
numerals in the mono font, use on every numeric value that appears in a table column
or stat card so digits align. `.reveal` = a CSS-only (not JS-driven) fade-up entrance
animation — **do not switch this back to Framer Motion or any rAF-driven animation
library**, see §8.

Typography: Inter, base 16px, line-height 1.55. Type scale across the app runs
roughly 12–12.5px (tertiary labels/captions) → 13–14px (body/secondary) → 14–16px
(primary text/values) → 26–28px (page/section headings) → 40–44px (hero numbers).
This was deliberately bumped up from an earlier pass that was "too small" per user
feedback — if you add new text, match this scale, don't default back to 11–12px.

Logo (`components/ui/Logo.tsx`) is now a plain "P" monogram in a small indigo
rounded square plus the wordmark — no icon/mark artwork. The previous version had a
gradient SVG mark (staircase path + concentric circles) that the user called "too
childish" and asked to be replaced; don't reintroduce decorative SVG iconography
for the brand mark without checking first.

There is **no "concept preview" / "illustrative data" / "not connected to a live
database" chrome anywhere in the UI anymore** — it was removed on explicit request
(three separate places: the top-bar badge, the `Logo` subtitle, and a sidebar
footer card). If you're tempted to re-add a disclaimer like that for a similar
reason, ask first — it was a deliberate removal for pitch-readiness, not an
oversight.

## 7. Component/data inventory

| File | Purpose | Data source |
|---|---|---|
| `components/charts/ActivityRings.tsx` | Concentric progress rings (Apple Activity-style), hand-rolled SVG + CSS transition (not JS animation) | props |
| `components/charts/Sparkline.tsx` | Tiny embedded area chart for stat cards | props |
| `components/charts/HorizontalBarChart.tsx` | Ranked horizontal bar chart (Recharts) | props |
| `components/charts/SkillRadar.tsx` | Radar/spider chart, 1–2 series | props |
| `components/charts/ScarcityScatter.tsx` | Supply-vs-demand scatter with quadrant reference line | hardcoded `scarcityData` in `page.tsx` |
| `components/charts/DonutChart.tsx` | Category share donut | props |
| `components/charts/TrendArea.tsx` | Gradient-fill area chart, single series | props |
| `components/charts/SupplyDemandBars.tsx` | Grouped horizontal bars, two series | props |
| `components/institution/TaxonomyGraph.tsx` | **The node-link graph** — see §5 | `lib/curriculumData.ts` |
| `components/institution/SkillsGapExplorer.tsx` | Concentration picker + graph + insights panel | `lib/curriculumData.ts` |
| `components/institution/TaxonomyCatalog.tsx` | Full non-interactive reference listing | `lib/curriculumData.ts` |
| `components/institution/CurriculumForecast.tsx` | Ranked gap-skill recommendations w/ trend | `lib/curriculumData.ts` |
| `components/panels/GraduateOutcomesTable.tsx` | Employment/relevance table | hardcoded `programs` in `page.tsx` (unrelated to curriculumData — different mock dataset, 6 generic concentrations, not the same 3 as the graph; this is a known inconsistency, see §9) |
| `components/panels/TopEmployersPanel.tsx` | Employer table w/ inline bar | hardcoded `employers` in `page.tsx` |
| `components/government/NST2Tracker.tsx` | Progress bars vs. national targets | hardcoded `targets` internal |
| `components/government/TrainingROI.tsx` | Donor program budget/outcome table | hardcoded `programs` internal |
| `components/government/SkillsTrendChart.tsx` | Multi-line 2021–2024 skill demand | hardcoded `data` internal |
| `components/employers/TalentSourceRanking.tsx` | Ranked institutions/programs by skill match | hardcoded `sources` internal (references but doesn't compute from curriculumData) |
| `components/employers/HiringDifficulty.tsx` | Difficulty index + days-to-fill per role | hardcoded `roles` internal |
| `components/students/SkillROI.tsx` | Marginal postings/fit gained per skill | hardcoded `impact` internal |
| `components/students/CareerPathway.tsx` | Horizontal stepper, role progression | hardcoded `stages` internal |
| `components/ui/StatCard.tsx` | Metric card w/ count-up number + sparkline | props |
| `components/ui/Panel.tsx` | Generic glass card wrapper w/ title/subtitle/eyebrow/action slot | props |
| `components/ui/DataBadge.tsx` | "LMIS Data · 2024" provenance pill — kept, this is not "concept preview" chrome, it's meant to look like real data provenance | props, default text |
| `components/ui/ThemeToggle.tsx` | Light/dark toggle button | `lib/useTheme.ts` |
| `components/ui/Logo.tsx` | Wordmark, see §6 | props (optional subtitle, currently unused) |
| `lib/curriculumData.ts` | **Source of truth for the institution graph/catalog/forecast** | hand-authored |
| `lib/useCountUp.ts` | Timer-based (not rAF) count-up animation hook | — |
| `lib/useTheme.ts` | Theme state, localStorage-persisted, SSR-safe lazy init | — |

## 8. A real bug worth knowing about (already fixed, but don't reintroduce it)

Mid-session, `requestAnimationFrame` was discovered to **never fire** in this
particular Browser-pane preview environment. This broke three things silently: a
`useCountUp` hook driving stat-card numbers via rAF (stuck at 0 forever), Framer
Motion's `AnimatePresence mode="wait"` gating tab-switch content (clicking a tab did
*nothing* — the exiting panel's rAF-driven exit animation never completed, so the
new panel never mounted), and Recharts' own default entrance animation
(`isAnimationActive`, also rAF-backed — bars/lines/points never appeared, 0-width
paths).

Fixes applied and now load-bearing:
- `useCountUp` uses `setInterval`, not `requestAnimationFrame`.
- Framer Motion was removed entirely (`npm uninstall framer-motion`) — tab
  switching is now plain conditional rendering + the CSS-only `.reveal` class.
- Every Recharts element that had `isAnimationActive` explicitly sets it to
  `false` across every chart component.

**If you reach for `requestAnimationFrame`, Framer Motion, or leave
`isAnimationActive` at its Recharts default anywhere, verify it actually renders
content in whatever environment you're testing in — don't assume it "just didn't
finish animating yet."** This class of bug is invisible in a quick glance and only
shows up as "nothing happens" or "chart is empty."

Separately: the `computer` screenshot tool timed out consistently in this session's
Browser pane (confirmed unrelated to the app — happened on a blank tab too). All
visual verification in this session was done via `get_page_text`,
`read_console_messages`, and `javascript_tool` DOM inspection (bounding rects,
computed styles, node counts) rather than actual screenshots. If screenshots work
in your environment, use them — they'd be strictly better for verifying node
overlap.

## 9. Known inconsistencies / things not to be surprised by

- **`programs` (institution overview + graduate outcomes + top employers) is a
  separate, unrelated dataset from `concentrations` (the graph/catalog/forecast)** —
  6 generic-named concentrations in one, 3 named ones (Software Engineering,
  Cybersecurity, Data Science) in the other, with different numbers. This wasn't
  reconciled. If a stakeholder asks "why does overview say 6 concentrations but the
  explorer only has 3," that's why. Fixing it means either expanding
  `curriculumData.ts` to 6 concentrations or trimming `programs` to the same 3 — not
  done, flagged instead.
- `TalentSourceRanking.tsx` (employers → sources) and `CareerPathway.tsx` (students
  → pathway) reference concentration/role names that exist in `curriculumData.ts`
  but are hardcoded separately, not computed from it. Same for `SkillsTrendChart`
  and `HiringDifficulty`. None of this is wired to a single global dataset — each
  panel is independently illustrative. Fine for a pitch mock, worth knowing if the
  next step is "make this real."
- No mobile-specific testing was done beyond the existing `md:hidden` /
  responsive Tailwind classes already in place from earlier in the build. The graph
  in particular (`minWidth: 900` inner scroll area) has not been checked on a phone
  viewport.
- No accessibility pass beyond what fell out naturally (semantic HTML, `title`
  attributes on graph nodes for hover text). No keyboard navigation was tested for
  the graph or the nested sidebar nav.
- Recharts chart tooltips, axis labels, and legends are theme-aware (use the CSS
  vars), but this hasn't been screenshot-verified in dark mode specifically for
  every single chart — spot-checked NST2Tracker, TrainingROI, HiringDifficulty,
  CareerPathway via `get_page_text` only (which doesn't catch color contrast
  issues). Worth a visual pass if screenshots work in the next environment.

## 10. Suggested next steps, roughly in priority order

1. Reconcile the `programs` vs `concentrations` dataset split (§9) if this needs to
   look fully coherent rather than "assembled from parts."
2. Visual QA pass with actual screenshots (blocked here, see §8) — particularly
   dark mode across every chart, and the graph on a narrow viewport.
3. If this moves toward being real (not just a pitch mock): decide whether it stays
   standalone or gets absorbed into the real `pathfinder` app's institution/
   government dashboards — that's a bigger call involving the real Prisma schema,
   not a small patch.
4. Wire the currently-independent employer/student panels (`TalentSourceRanking`,
   `CareerPathway`, `SkillsTrendChart`, `HiringDifficulty`) to derive from
   `curriculumData.ts` the same way the institution panels do, for internal
   consistency.

## 11. Current repo state

`Mock/` has no git repo of its own (removed intentionally when scaffolded, to avoid
a nested repo inside `Olga/`, which does have its own git history — check
`git -C /home/innocent/Downloads/Olga status` if you need to see what's tracked
there). `.next/` build cache is present but gitignored-equivalent (delete freely,
regenerates on `npm run dev`). `node_modules/` is installed and current as of this
session — `npm run dev` should work immediately with no setup.

`npx tsc --noEmit` and `npx eslint app components lib` both pass clean as of this
handoff. Keep them that way — both were run repeatedly through this session as the
actual verification gate (real browser testing supplemented, not replaced, type/lint
checking).
