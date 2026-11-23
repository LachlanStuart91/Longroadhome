# Active task: UX-007 production release

**Task ID:** UX-007
**Status:** Live and verified on 23 November 2026
**Implementation:** Production `main`, release commit `f73888b1d3f06aea1d70e406a3b6203df8eaf5a9`
**Reviewer:** Codex
**Deliverable type:** Production release, excluding every `/prototype/*` route

## Production decision — 23 November 2026

Lachie approved the independently reviewed UX-007 story system for launch. The
production implementation must preserve the approved layout, interaction and
factual safeguards without merging the prototype commit. Release requires the
full `npm run verify` gate, responsive browser QA and a post-deployment check of
the canonical domain and fundraising endpoint.

The release is now complete. Post-launch field monitoring is the active backlog
item; further experience changes require a new scoped task.

## Prototype review decision — 17 November 2026

Codex conditionally approved the hybrid: Concept B's source order, Concept A's
desktop composition and a three-fact scale rail with the planned start kept as
a separate quiet line.

Implementation conditions:

- Approve `Schedule` as the rail label, but use `campaign.schedule` so the
  visible value remains `No rest days planned`.
- Move the existing hero purpose and fundraising strings into `campaign.ts`.
- Continue to source the participant from `campaign.participant`.
- Leave the repeated distance/daily-goal/rest-day prose in `#the-run` for
  backlog item 2 rather than expanding this task.
- Do not merge prototype commit `b207a31`; it emits public prototype routes.
  After Lachlan's approval, implement only the selected production changes on
  a clean branch from current `main`.
- Do not merge or deploy until Codex reviews the implementation at all four
  required viewport sizes and the full verification suite passes.

## Current problem

The homepage hero is visually strong and already communicates the campaign's
purpose, $500,000 fundraising target, Donate action and planned start date. The
physical scale that makes the campaign exceptional appears later: approximately
4,426 km, a goal of 100 km per day and no planned rest days.

At 390 x 844, the current order is campaign identity, title, purpose, photograph,
fundraising line and Donate action. The primary action is visible near the bottom
of the first viewport, but the opening has little room for campaign scale.

This is not a broken hero. The task is to test whether it can become more
cinematic and faster to understand without adding clutter or weakening the
current purpose statement.

## Why it matters

A first-time visitor should understand three things quickly:

1. **What:** Lachlan is running across Australia.
2. **Why:** more boys should have someone who believes in them and the chance to
   discover what they are capable of.
3. **Action:** donate to Top Blokes Foundation.

The extraordinary scale is the proof that makes the story memorable. Bringing
that scale closer to the opening may improve comprehension and motivation. This
is a hypothesis; the prototype must earn the change.

## Recommended solution to prototype

Create two responsive hero concepts using the existing design system and exact
approved content.

### Concept A: Documentary scale

- Preserve the current two-column editorial composition on desktop.
- Keep the desert running photograph uncropped and visually dominant.
- Add a restrained campaign-facts rail at the hero boundary using only:
  - Approximately 4,426 km (provisional)
  - Goal: 100 km a day
  - No rest days planned
  - Planned start: 22 March 2027
- Keep Donate as the only filled primary action and email as a subordinate text
  action.
- The facts rail must feel like orientation, not four promotional cards.

### Concept B: Conversion-first mobile order

- Desktop may reuse Concept A if that is the stronger composition.
- At mobile widths, test this priority:
  1. Lachlan Stuart
  2. The Long Road Home
  3. Purpose statement
  4. Fundraising line
  5. Donate action
  6. Documentary photograph
  7. Email action and campaign facts
- Keep the photograph large enough to retain its sense of isolation and scale.
- Do not use an image overlay if it reduces readability or requires altering the
  source photograph.

Claude may recommend one concept or a considered hybrid. The recommendation
must explain the trade-off, not simply present alternatives.

## Expected user benefit

- Faster understanding of the campaign's purpose and scale.
- Earlier access to the primary action on mobile.
- A more memorable, cinematic first impression.
- No loss of trust, readability or performance.

## Required source content

Use the existing values from `src/data/campaign.ts`. Do not duplicate factual
strings in production code during the prototype and do not rewrite them without
a separate content decision.

Keep:

- Campaign name: The Long Road Home.
- Participant: Lachlan Stuart.
- Current purpose statement.
- Current $500,000 / Top Blokes Foundation fundraising line.
- Current Donate and email actions and their destinations.
- Current planned start date.
- Current `running-desert` photograph and approved alt text.

## Design direction

- Documentary endurance, not generic charity advertising.
- Vast landscape paired with grounded human purpose.
- Strong typography with fewer competing statements.
- Forest, road white and signal gold only, using existing tokens.
- Prefer a single composed facts rail to cards, pills or icon tiles.
- No gradients, glass cards, counters, parallax, autoplay, carousels or new
  illustrations.
- No new dependency.
- No motion in this first prototype. Motion can be considered after hierarchy is
  approved.

## Acceptance criteria

### Content and conversion

- A reviewer can identify what, why and primary action in five seconds.
- Donate is the only filled primary action.
- The email action remains present and subordinate.
- Every displayed fact matches `src/data/campaign.ts` exactly in meaning and
  retains the provisional qualifier where required.
- No finish date, amount raised or unapproved claim is introduced.

### Desktop

- Provide captures at 1440 x 900 and 1280 x 720.
- The full primary Donate control is visible without scrolling at 1280 x 720.
- The hero does not collide with the sticky header.
- The photograph retains its full composition and does not distort.
- The transition into “The story behind the run” feels intentional.

### Mobile

- Provide captures at 390 x 844 and 320 x 700.
- At 390 x 844, the campaign purpose and full Donate control are visible without
  scrolling in the recommended concept.
- At 320 x 700, the header, title and controls have no horizontal overflow or
  clipped focus treatment.
- The title remains legible and does not create orphaned or ambiguous words.
- Email and campaign facts remain reachable in a logical reading order.

### Accessibility and performance

- Semantic order matches the visual and keyboard order.
- Existing heading structure, focus behaviour and touch targets are preserved.
- Contrast continues to meet WCAG 2.2 AA.
- No essential content is conveyed only through colour or image.
- No additional font, script, tracking request or client framework is added.
- The same responsive photograph pipeline is used.

### Scope control

- Do not redesign the header, the next homepage section or the rest of the site.
- Do not edit campaign facts, external destinations or third-party accounts.
- Do not deploy.
- Do not modify production application code on `main` for the prototype.

## Instructions for Claude Code

1. Read `docs/PROJECT_BRIEF.md`, `docs/UX_AUDIT.md`,
   `docs/DESIGN_STANDARDS.md`, this file, `README.md`,
   `src/data/campaign.ts`, `src/components/Hero.astro`,
   `src/components/SiteHeader.astro`, `src/components/Challenge.astro`,
   `src/styles/tokens.css` and `src/styles/global.css`.
2. Work in a separate branch/worktree or another isolated prototype location.
   Do not edit the shared `main` working tree while Codex is reviewing docs.
3. Create working responsive prototypes for Concepts A and B. Reuse local
   assets; do not fetch replacements.
4. Record assumptions and any constraint that prevents an acceptance criterion.
5. Run the relevant local build/checks in the isolated environment.
6. Capture the four required viewport sizes for each viable concept.
7. Deliver:
   - prototype location and files changed;
   - screenshots;
   - verification results;
   - recommendation and trade-offs;
   - confirmation that nothing was deployed.
8. Stop for Codex project-manager review. Do not merge or implement the chosen
   design in production until Lachlan approves it.

## Review gate

Codex will compare the working prototype, not only screenshots, against every
acceptance criterion and record the result in `docs/QA_REPORT.md`. A design that
is merely more dramatic but less clear, slower or harder to use will be rejected.
