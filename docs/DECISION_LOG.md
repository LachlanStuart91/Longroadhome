# Decision log

## 17 November 2026

### D-001: Build on the existing Astro site

**Decision:** Retain the current static Astro architecture and component system.

**Reason:** The site is healthy, dependency-light, tested and already carries a
distinctive visual identity. No compelling replatforming benefit was found.

### D-002: Preserve the campaign design system

**Decision:** Keep the forest/gold/road palette, existing font roles,
documentary photography and first-person voice.

**Reason:** These are the strongest and most recognisable parts of the current
experience. “Make it pop” will mean stronger hierarchy and pacing, not a trend-
driven reskin.

### D-003: Codex owns requirements and QA; Claude Code owns prototypes and implementation

**Decision:** Codex is the accountable delivery project manager, requirements
owner and independent reviewer. Claude Code produces prototypes and implements
approved work. Lachlan is the product owner and approves meaningful decisions.

**Reason:** A single requirements owner prevents two competing backlogs while
still using Claude as an independent creative and implementation partner.

### D-004: No production code changes during the first task

**Decision:** The first deliverable is documentation and an isolated hero
prototype only. Production application code, deployment and external accounts
remain unchanged until Lachlan approves the direction.

**Reason:** The current hero works. A prototype should demonstrate a material
improvement before production risk is introduced.

### D-005: First prototype is homepage hero and campaign orientation

**Decision:** Test whether the opening can connect purpose, campaign scale and
Donate more effectively, including a conversion-first mobile order.

**Reason:** The homepage is the main entry point, and the opening has the highest
leverage. The task is bounded enough to review without triggering a full-page
redesign.

### D-006: Conversion claims require measurement

**Decision:** Recommendations without behavioural data are labelled hypotheses.
No uplift will be claimed from screenshots or opinion.

**Reason:** No analytics baseline or authorisation was supplied. Quality can be
verified now; conversion impact cannot.

### D-007: Original facts and asset safeguards remain non-negotiable

**Decision:** `src/data/campaign.ts`, `src/data/team.ts`, route qualifiers,
approved destinations and photograph-integrity rules continue to govern all
work.

**Reason:** Factual credibility and documentary authenticity are central to
visitor trust.

### D-008: Select the UX-001 hybrid hero direction

**Decision:** Use Concept B's semantic mobile order, Concept A's desktop
composition and a three-fact scale rail, with the planned start retained as a
separate quiet line.

**Reason:** Independent browser measurements confirmed that the hybrid moves
the Donate control from 63 px below the fold to 110 px above it at 320 x 700,
while the full photograph still fits at 390 x 844. It preserves the strongest
documentary composition without sacrificing mobile action priority.

### D-009: Approve `Schedule` with the planned wording

**Decision:** Approve `Schedule` as the rail's structural label. Its value must
come from `campaign.schedule` and render `No rest days planned`.

**Reason:** The label is clear and neutral. Keeping `planned` preserves factual
precision, and browser simulation showed the longer approved string causes no
overflow or rail-height change at the tested widths.

### D-010: Implement cleanly; do not merge the prototype commit

**Decision:** Treat `b207a31` as review evidence only. A production change must
move approved copy into `campaign.ts`, source the participant from campaign
data, replace the production hero cleanly and exclude all prototype routes and
unused concept components.

**Reason:** Astro correctly emits the four prototype pages as public HTML when
the prototype commit is built. Merging it unchanged would ship review artifacts
and introduce a second source for hero copy.

## 23 November 2026

### D-011: Approved public planning distance is approximately 4,426 km

**Decision:** The approved public planning distance is **approximately 4,426 km,
provisional**. It is stated with the “Approximately … (provisional)” qualifier
wherever it appears.

Supporting facts that must not be conflated:

- **Approved public planning figure:** approximately 4,426 km, provisional.
- **Working route-file measurement:** approximately 4,375.7 km, the
  coordinate-summed distance of the FIT route supplied on 4 December 2026 in
  `src/data/proposed-route.json`.
- The exact route and the start and finish endpoints remain subject to change.
- The public planning figure came from Lachie's explicit approval during the
  design review: “The plan distance: it's 4,426 km.”

**Reason:** The figure was approved by the owner but had not been recorded in the
governing files, which still carried 4,400 km. That gap meant the change reached
`campaign.ts` and the editorial safeguard before the decision existed in writing,
which is the wrong order. This record closes it.

**Safeguard:** `scripts/check-editorial.mjs` asserts the rendered pages contain
“Approximately 4,426 km (provisional)”, and 4,400 km is added to the superseded
facts regex so the previous figure cannot return unnoticed. Do not replace the
public figure with the route-file measurement, and do not weaken either check.

### D-012: Launch the approved UX-007 story system as a clean production port

**Decision:** On 23 November 2026, Lachie authorised the independently reviewed
UX-007 story system to go live. Implement the approved experience on a clean
production branch, include the three confirmed team profiles and partnership
path, and exclude every prototype route and prototype-only component.

**Reason:** Commit `0fb114d` passed the final correction review, but it also
contains public prototype routes and review-only variants. Shipping it directly
would publish those artefacts. A clean port preserves the approved experience
without exposing the design process.

**Release gate:** `npm run verify`, responsive browser QA at 320, 390 and 1440
pixels, a clean production build with no `/prototype/*` routes, and post-release
checks against the canonical domain.

### D-013: Replace the displayed route with the 4 December FIT course

**Decision:** Use `Long_Road_Home___Proposed_4380_km_route.fit`, supplied by
Lachie on 4 December 2026, as the source for the proposed route map and elevation
profile. Keep the original FIT file outside the public repository and store only
derived display geometry, elevation samples and provenance in
`src/data/proposed-route.json`.

**Measured facts:** The FIT file contains 35,193 route records and reports
4,380.541 km. Summing haversine distances between its coordinates produces a
working measurement of approximately 4,375.7 km. It begins at Scarborough Beach,
Western Australia and ends at the updated Scarborough Beach, Queensland point.

**Public-copy safeguard:** This replacement updates route geometry, not the
separately approved public planning figure. Continue to publish approximately
4,426 km (provisional) until Lachie explicitly approves a copy change. Do not
silently substitute either FIT-derived measurement for that public figure.

### D-014: Update the public planning distance to approximately 4,380 km

**Decision:** On 4 December 2026, Lachie approved changing the public planning
distance from approximately 4,426 km to **approximately 4,380 km
(provisional)**, following review of the replacement FIT course.

**Reason:** The supplied FIT file reports 4,380.541 km. The rounded 4,380 km
public figure communicates the current plan without presenting the
coordinate-summed 4,375.7 km working measurement as false precision.

**Safeguard:** This decision supersedes D-011 for current public copy.
`scripts/check-editorial.mjs` requires “Approximately 4,380 km (provisional)”
on every rendered page and treats 4,426 km as a superseded fact.

### D-015: Confirm the crossing from Scarborough Beach to Scarborough Beach

On 6 December 2026, Lachie confirmed the course from Scarborough Beach, Western
Australia to Scarborough Beach, Queensland. Use approximately 4,380 km on public
pages, maps and search previews. This supersedes the provisional wording in
D-014. The daily goal is 100 km and the planned start is 22 March 2027.
Intermediate stops and arrival times await confirmation.

## Pending decisions

- Approve two or three concrete public partnership propositions before that
  section is expanded.
- Decide whether privacy-reviewed conversion measurement is authorised.
- Choose an owner-approved email address for a real MailerLite double-opt-in QA
  test when that backlog item becomes active.
