# QA report

**Report date:** 23 November 2026
**Scope:** Baseline audit, prototype reviews and clean UX-007 production release
**Result:** Production release live and verified

## UX-007 production release

Lachie authorised launch on 23 November 2026. The approved prototype was ported
cleanly into production components and routes. The prototype commit was not
merged, and no `/prototype/*` route is present in the production build.

### Release gate

`npm run verify` passed on 23 November 2026:

- Fundraising tests: 7 passed, 0 failed.
- Route tests: 6 passed, 0 failed.
- QR destination decoded to the approved Raisely signup URL.
- Astro diagnostics: 53 files, 0 errors, 0 warnings, 0 hints.
- Static build: seven public content pages plus the sitemap.
- Output, editorial and responsive-photo safeguards passed.
- No `/prototype/*` route or source reference is present in the release.

### Responsive browser QA

- 320 x 700: Donate remained above the fold; no horizontal overflow; one H1;
  44 px Replay target; all four plan cards keyboard reachable.
- 390 x 844: Donate remained above the fold; no horizontal overflow; route
  elevation remained optional; newsletter name remained explicitly optional.
- 1440 x 900: no horizontal overflow; approved chapter order retained; native
  Capable of More dialog moved focus to Close and returned it to the trigger.
- Lachlan, Kelly, Paul and partnership pages each rendered one H1, correct
  canonical metadata and no horizontal overflow at 390 px.

### Production verification

- Vercel reported a successful deployment for production commit
  `f73888b1d3f06aea1d70e406a3b6203df8eaf5a9`.
- The canonical homepage, partners page, all three team profiles, Capable of
  More, privacy, sitemap, robots and fundraising endpoint returned HTTP 200.
- The superseded `/prototype/ux-007-story-system` route returned HTTP 404.
- `www.thelongroadhome.com.au` and `thelongroadhome.run` returned permanent
  redirects to `https://thelongroadhome.com.au/`.
- The live fundraising component resolved to $21,555 of the $500,000 goal from
  the approved Raisely aggregate endpoint.
- The live experience retained one H1, no horizontal overflow at 390 or 1440
  pixels, a visible mobile Donate action and the accessible 4,426 km odometer.
- A selector collision between reading progress and fundraising progress was
  detected during the live console review, corrected, protected by an editorial
  assertion and redeployed. The final mobile and desktop passes logged no
  warnings or errors.

The UX-007 release is live and the launch gate is complete.

## Change scope

Added project-management documentation under `docs/` and audit screenshots under
the ignored `review/pm-baseline-2026-11-17/` directory.

No files under `src/`, `public/`, `api/`, `lib/` or `scripts/` were intentionally
modified. Nothing was deployed. No external account or data was changed.

## Repository baseline

- Branch: `main`, tracking `origin/main`.
- Baseline commit: `4facef5` (`Add Kelly Stewart to team section`).
- Working tree was clean before documentation work.
- Runtime: project-scoped Node 24 as documented in `README.md`.

## Verification performed

### Full project gate

Command:

```text
npm run verify
```

Result: **passed** on 17 November 2026.

- Fundraising function tests: 7 passed, 0 failed.
- Route tests: 6 passed, 0 failed.
- Challenge QR decoded to the approved Raisely signup URL.
- Astro diagnostics: 28 files, 0 errors, 0 warnings, 0 hints.
- Static build: completed; homepage, challenge, privacy and sitemap generated.
- Output structure: all content pages passed.
- Editorial checks: all three content pages passed.
- Original photograph integrity: all 6 originals unchanged.
- Responsive photograph checks: dimensions, budgets, markup, priority and
  challenge timing passed.
- `git diff --check`: passed.

### Production availability

Read-only HTTP checks on 17 November 2026 returned 200 for:

- `https://thelongroadhome.com.au/`
- `https://thelongroadhome.com.au/capable-of-more`
- `https://thelongroadhome.com.au/privacy`
- `https://thelongroadhome.com.au/sitemap.xml`
- `https://thelongroadhome.com.au/robots.txt`

The live fundraising endpoint returned valid aggregate data:

```text
raisedCents: 2,155,500
goalCents: 50,000,000
currency: AUD
```

This was a read-only availability check, not a donation test.

## Visual baseline

Fresh local Chromium captures were taken from the existing local server. They
are review evidence only and are excluded from the production build.

### Full pages

- `review/pm-baseline-2026-11-17/home-1440-full.png`
- `review/pm-baseline-2026-11-17/home-390-full.png`
- `review/pm-baseline-2026-11-17/challenge-1440-full.png`
- `review/pm-baseline-2026-11-17/challenge-390-full.png`

Measured rendered dimensions:

| Page | Viewport | Full-page height |
| --- | ---: | ---: |
| Homepage | 1440 px | 8,460 px |
| Homepage | 390 px | 12,027 px |
| Capable of More | 1440 px | 2,586 px |
| Capable of More | 390 px | 4,067 px |

The full-page capture mechanism does not scroll every lazy photograph into view;
blank image areas in those compressed overview captures are not evidence of
missing production assets. Focused captures below loaded the relevant lazy
assets in view.

### Focused homepage evidence

- `review/pm-baseline-2026-11-17/home-hero-1440.png`
- `review/pm-baseline-2026-11-17/home-hero-390.png`
- `review/pm-baseline-2026-11-17/home-track-record-1440.png`
- `review/pm-baseline-2026-11-17/home-team-1440.png`
- `review/pm-baseline-2026-11-17/home-top-blokes-1440.png`
- `review/pm-baseline-2026-11-17/home-top-blokes-390.png`

The local Astro preview does not run the Vercel fundraising endpoint, so focused
local captures correctly show the component's unavailable fallback. The
separate production endpoint check returned valid data; this is a preview
limitation, not a confirmed production failure.

## Baseline findings relevant to the active task

- Desktop hero: the full Donate action is visible at 1440 x 900.
- Mobile hero at 390 x 844: title, purpose, photograph and Donate action are
  visible, with the action near the bottom of the viewport.
- The physical scale facts are introduced after the hero rather than as part of
  the opening orientation.
- The hero photograph is delivered through the existing responsive pipeline.
- No production defect needs to be fixed before an isolated hero prototype.

## Not tested

- No real payment, donation, registration or email subscription.
- No external account settings.
- No formal WCAG conformance or screen-reader certification.
- No real-user Core Web Vitals or throttled performance benchmark.
- No Search Console or analytics data.
- No cross-browser matrix.
- No production implementation of UX-001 has been reviewed; prototype-specific
  verification and remaining limitations are recorded below.

## UX-001 prototype review

### Reviewed artifact

- Branch: `prototype/ux-001-hero`.
- Commit: `b207a31` (`Add UX-001 hero prototypes: Concepts A, B and recommended hybrid`).
- Base: `4facef5`.
- Worktree: `../the-long-road-home-ux-001`.
- Handover and nine review captures: `review/ux-001-2026-11-17/`.

Isolation passed. The commit adds nine prototype-only files and does not modify
an existing production file. `git diff --check 4facef5..b207a31` passed.

### Design decision

**Conditionally pass the hybrid direction**: Concept B's source order, Concept
A's desktop composition and the restrained three-fact rail.

The hybrid is the strongest option because it preserves the documentary
desktop image/title relationship while moving the fundraising case and Donate
action ahead of the photograph on narrow screens. The source, reading, visual
and keyboard orders remain aligned; CSS `order` is not used.

Independent local-browser measurements reproduced the handover results:

| Viewport | Baseline Donate clearance | Hybrid Donate clearance | Hybrid photo bottom | Horizontal overflow |
| --- | ---: | ---: | ---: | --- |
| 320 x 700 | -63 px | +110 px | 771 px | None |
| 390 x 844 | +42 px | +253 px | 810 px | None |
| 1280 x 720 | n/a | +94 px | 569 px | None |
| 1440 x 900 | n/a | +275 px | 585 px | None |

Clearance is the distance from the Donate control's bottom edge to the viewport
fold; a negative value is below the fold. At 1280 x 720 the facts rail begins at
712 px, so only its top edge is visible. This is acceptable because the full
Donate control is the above-fold acceptance criterion and the rail remains
immediately next in the document.

The selected prototype has one H1, a 320 px document width equal to its viewport
width, and hero link order of Donate followed by email.

### Required implementation conditions

1. **Approve the new visible label `Schedule`, but render
   `campaign.schedule` (`No rest days planned`) as its value.** The prototype
   currently uses the shorter `campaign.noRestDays`. The longer approved hero
   wording retains the important planning qualifier. A browser simulation at
   320, 390 and 1280 px produced no overflow and did not increase rail height.
2. Restore `{campaign.participant}` rather than carrying the prototype's
   hardcoded `Lachlan Stuart` into production.
3. Move the existing purpose and fundraising strings into `campaign.ts` for
   the production implementation; do not add `hero-copy.ts` as a second
   production source of truth.
4. Keep the three-fact rail plus the separate quiet planned-start line. This is
   an approved refinement of the four-equal-fact concept because the date is a
   schedule marker, not a scale metric.
5. Do not merge or deploy commit `b207a31` unchanged. The static build emits
   all four `/prototype/ux-001-*` pages as real HTML routes even though they are
   excluded from the sitemap. Implement the chosen direction cleanly in the
   production hero from a current `main` base, without prototype routes or
   unused concept components.

The immediate `#the-run` section repeats distance, daily goal and rest-day
information. That repetition is not a blocker for the bounded hero
implementation and belongs to backlog item 2, the homepage narrative
compression and section-role pass.

### Independent verification

`npm run verify` passed in the isolated prototype worktree on 17 November 2026:

- Fundraising tests: 7 passed, 0 failed.
- Route tests: 6 passed, 0 failed.
- QR check: passed.
- Astro diagnostics: 37 files, 0 errors, 0 warnings, 0 hints.
- Static build, output, editorial and photograph checks: passed.
- Prototype routes were absent from the generated sitemap.

No donation, subscription, deployment, external-account change, cross-browser
matrix, assistive-technology session or field conversion measurement was
performed.

## Approval state

The UX-001 prototype direction is **conditionally approved by Codex for a clean,
isolated production implementation** subject to the five conditions above.
Lachlan's go-ahead is still required before Claude Code starts that
implementation. Merge and deployment remain separate review gates.
