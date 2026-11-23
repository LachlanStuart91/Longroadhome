# UX audit

**Audit date:** 17 November 2026
**Scope:** Current local source and build, current production availability,
desktop and mobile visual evidence, existing review history
**Status:** Audit only; no production application code changed

## Executive assessment

The current website is a strong foundation, not a redesign candidate. It has a
recognisable campaign identity, clear factual controls, credible documentary
assets and unusually good technical discipline for a small campaign site. The
homepage hero, route visualisation, 58-marathon proof, team material and Top
Blokes donation context form a coherent story.

The opportunity is to make the story easier to absorb and the action pathways
more deliberate. The homepage remains long, the physical scale of the challenge
is not fully expressed in the first screen, the most trustworthy fundraising
context appears late, the team section becomes lengthy on mobile, and the
partnership proposition is too thin to do much commercial work.

No critical production-blocking issue was confirmed in this audit.

## Evidence and limitations

### Verified

- The working tree began clean on `main` at commit `4facef5`.
- The source contains three public content pages and a sitemap.
- The production homepage, challenge page, privacy page, sitemap and robots file
  returned HTTP 200 on 17 November 2026.
- The production fundraising endpoint returned valid aggregate AUD values on
  17 November 2026: `$21,555` raised against a `$500,000` goal.
- The local build completed successfully.
- Fresh local captures measured:
  - Homepage: 8,460 px tall at 1440 px wide; 12,027 px tall at 390 px wide.
  - Challenge page: 2,586 px tall at 1440 px wide; 4,067 px tall at 390 px wide.
- The homepage hero contains the purpose, target, primary Donate action, email
  action and planned start date.
- The challenge page contains timing, participation, a direct signup action and
  a repeated closing action.
- The code includes semantic headings, a skip link, visible focus roles,
  responsive typography, a keyboard-operated mobile menu and native disclosure
  controls.
- Original campaign photographs are delivered through responsive derivatives;
  the self-hosted video uses `preload="none"`.
- Canonical metadata, social metadata, sitemap and robots configuration exist.

### Not verified in this audit

- Conversion rates, click-through rates or user drop-off. No analytics baseline
  was supplied and analytics are not authorised by this audit.
- Real-user Core Web Vitals or a throttled Lighthouse benchmark.
- Search Console indexing, rankings or search demand.
- A complete WCAG conformance audit or screen-reader matrix.
- Completion of a real donation, challenge registration or email double opt-in.
- Cross-browser testing beyond Chromium-based visual capture.
- Whether external Raisely and MailerLite pages can be visually changed by this
  project.

Any recommendation tied to an unmeasured behaviour is marked as a hypothesis.

## Current experience assessment

### Visual design and brand consistency

**Strong.** Forest green, road white and signal gold feel owned rather than
generic. The type system is distinctive, photographs are credible and the route
map is a memorable brand asset. The restraint should be preserved.

The main weakness is rhythm. Several sections rely on the same pattern of small
uppercase label, large heading, copy and image. This is a design judgement, not
a functional defect. A more varied chapter structure could make the long page
feel intentional rather than sequential.

### Navigation and information architecture

**Good.** Desktop navigation exposes the main content areas and the mobile menu
supports the same journeys. The persistent action correctly changes from Donate
to Start my challenge on the challenge page.

The information architecture is broad for a single homepage. A visitor must
move through run logistics, route, community challenge, personal motivation,
track record and team before reaching the full fundraising context. The direct
Donate action remains available, but the trust-building explanation behind it
arrives late.

### Desktop experience

**Strong but long.** The hero, route, track record, team and fundraising panel
each hold up at desktop sizes. Large photographs and typography create impact.
The 8,460 px homepage height is a verified measurement, not automatically a
problem; the concern is repeated or low-priority material before key decisions.

### Mobile experience

**Usable and carefully engineered.** The header remains compact, actions are
large and content stacks logically. The challenge page is particularly clear.

The 12,027 px homepage height is a verified measurement. Team profiles and the
sequence of full campaign chapters create substantial scrolling. The primary
hero Donate action appears within the first 844 px viewport, but only after the
opening photograph. Whether moving it earlier improves conversion is a testable
hypothesis, not a confirmed defect.

### Calls to action and conversion pathways

**Clear but not measured.** Donate and Start my challenge are prominent and use
plain language. Email and partnership are available. The project has no supplied
conversion data, so relative performance is unknown.

The partnership area is materially less persuasive than the other pathways. It
does not yet explain what support is needed or why a business should enquire.
Those details must be confirmed before copy is expanded.

### Accessibility

**Strong implementation foundation.** The source demonstrates deliberate focus,
contrast, heading, form-error, keyboard and touch-target work. Existing checks
also protect anchors and rendered structure.

This is not a formal accessibility certification. Every prototype still needs
keyboard, reduced-motion, zoom/reflow and assistive-technology review.

### Performance

**Strong architecture; measurement gap remains.** Static output, self-hosted
fonts, responsive images, lazy media and minimal JavaScript are the right
foundation. Original source photographs are large but current rendered
components select generated WebP derivatives. The 21 MB video is not requested
until a visitor presses play.

The homepage HTML is approximately 223 KB, largely because the route map and
profile are server-rendered for progressive enhancement. This is not classified
as a defect without network and Core Web Vitals evidence.

### Trust and credibility

**Very strong.** Specific challenge details, exact historical results, the route
qualifiers, named team members, Top Blokes Foundation identity and a live
fundraising total create credibility. The factual safeguards are a competitive
strength and should not be weakened for a more dramatic design.

## Findings by priority

### Critical issues

No critical issue was confirmed.

### High-impact improvements

1. Refine the homepage first screen so purpose, physical scale and primary
   action are understood as one story.
2. Reduce homepage repetition and scroll burden while preserving the strongest
   chapters and evidence.
3. Test an earlier fundraising-progress/trust cue without duplicating or
   weakening the full Top Blokes explanation.
4. Create more deliberate visual chapter rhythm across the homepage.
5. Make the team section more efficient on mobile as additional members are
   revealed.
6. Strengthen and validate the email signup promise and end-to-end journey.
7. Improve continuity between the Capable of More page and the Raisely signup
   handoff.
8. Replace the vague partnership strip with an approved, specific proposition.

### Nice-to-have enhancements

9. Add privacy-reviewed conversion measurement after explicit approval.
10. Establish recurring performance, SEO and accessibility benchmarks.

## The 10 highest-impact opportunities

### 1. Homepage hero and campaign orientation

**Finding:** Verified content is strong, but the first screen states the purpose
and fundraising target without showing the 4,426 km scale, 100 km daily goal or
no-rest-days plan. On mobile the Donate action follows the opening image.

**Why it matters:** The campaign's exceptional scale is a primary reason to care
and share. The first screen should connect scale, purpose and action without
making the hero busier.

**Recommendation:** Prototype a restrained campaign-facts treatment and two
mobile content orders. Do not rewrite approved facts or add animation in the
first prototype.

**Expected benefit:** Faster comprehension and a more memorable opening.

**Status:** Hypothesis to prototype; first active task.

### 2. Homepage narrative compression

**Finding:** The homepage is 8,460 px on desktop and 12,027 px on mobile.
Campaign facts and motivations recur across the hero, run, route, Why, track
record, team and footer.

**Why it matters:** Repetition reduces the force of the strongest moments and
pushes lower-page actions further away.

**Recommendation:** After the hero direction is approved, map every section to
one job, remove duplicated explanations and target a 15-20% reduction in page
height without shrinking type or removing required evidence.

**Expected benefit:** Better pacing and a clearer path through the story.

**Status:** Verified length; impact on behaviour remains a hypothesis.

### 3. Earlier fundraising trust cue

**Finding:** Donate is prominent from the header and hero, but the live total,
Top Blokes identity and detailed donation context appear after the team section.

**Why it matters:** Some visitors need proof and destination clarity before
leaving for Raisely.

**Recommendation:** Prototype a compact in-page trust cue or anchor path. Keep a
single source for the live total and retain the complete Top Blokes section.
Do not duplicate the total or create an additional API request casually.

**Expected benefit:** More confidence at the donation decision.

**Status:** Hypothesis; requires a conversion and technical review.

### 4. Stronger homepage chapter rhythm

**Finding:** Multiple sections reuse similar heading/copy/media compositions.

**Why it matters:** A long page needs changes in pace to keep attention and make
important moments feel important.

**Recommendation:** Give each chapter a distinct role: orientation, scale,
participation, personal reason, proof, people, impact and action. Use full-width
photography, asymmetry or quieter text-only moments selectively; do not add a
grid of decorative cards.

**Expected benefit:** A more cinematic, intentional reading experience.

**Status:** Design judgement.

### 5. Scalable team presentation

**Finding:** Two profiles are now revealed and three are pending. Detailed card
content is useful, but the section grows substantially on mobile as members are
added.

**Why it matters:** The team builds trust, but it should not overwhelm the
campaign narrative.

**Recommendation:** Keep concise identity and role visible; retain native
disclosures for deeper stories. Prototype a more compact mobile arrangement for
announced and pending members before the remaining profiles are published.

**Expected benefit:** Stronger human proof with less scroll cost.

**Status:** Verified scaling concern; exact solution is a hypothesis.

### 6. Email signup value and end-to-end QA

**Finding:** The form is functional and its error handling has been improved,
but the embedded provider presentation remains visually plainer than the rest
of the site. A real double-opt-in journey was not tested in this audit.

**Why it matters:** Email is the durable owned-audience conversion after a
visitor decides not to donate or participate today.

**Recommendation:** Clarify the weekly value, align labels/button styling where
MailerLite safely permits it and run an owner-approved test subscription through
confirmation and unsubscribe.

**Expected benefit:** Greater confidence and fewer abandoned signups.

**Status:** Visual judgement plus unverified end-to-end journey.

### 7. Capable of More handoff continuity

**Finding:** The on-site page is clear and action-oriented. Registration then
moves to a Raisely-owned experience outside this repository.

**Why it matters:** A noticeable change in branding or terminology can make a
visitor question whether they reached the correct place.

**Recommendation:** Review the current Raisely signup with its owner. Align the
challenge name, promise and visual cues where the platform permits; otherwise
make the external handoff more explicit on the website.

**Expected benefit:** Less uncertainty during challenge registration.

**Status:** External-account dependency; conversion impact is a hypothesis.

### 8. Partnership proposition

**Finding:** The current strip asks businesses to get involved and provides
Jason's contact, but gives no approved reason or concrete way to help.

**Why it matters:** Partnership can be a high-value campaign outcome, yet this
path currently has the least persuasive information.

**Recommendation:** Lachlan and Jason should approve two or three concrete
support needs and the value of a conversation. Then prototype a concise
partnership section without publishing packages or invented benefits.

**Expected benefit:** More qualified enquiries.

**Status:** Confirmed content gap; blocked on approved propositions.

### 9. Privacy-reviewed measurement plan

**Finding:** No conversion data was provided and the repository does not claim
analytics authorisation.

**Why it matters:** Without a baseline, design changes cannot credibly claim to
improve donations, registrations, subscriptions or enquiries.

**Recommendation:** Define the minimum events and privacy position before adding
any tool: Donate click, challenge-start click, email success and partnership
email click. Prefer the smallest viable, consent-appropriate implementation.

**Expected benefit:** Evidence-based prioritisation and testing.

**Status:** Requires explicit authorisation; do not implement yet.

### 10. Recurring quality benchmarks

**Finding:** The repository has excellent correctness checks but no current
record of real-user performance, search visibility or a complete accessibility
matrix.

**Why it matters:** As content, team profiles and campaign updates grow, quality
can regress without a repeatable baseline.

**Recommendation:** Add documented quarterly checks for Core Web Vitals/Search
Console, keyboard/reflow/reduced-motion accessibility and broken external
destinations. Keep them separate from every small content update.

**Expected benefit:** Stable quality through the March 2027 campaign period.

**Status:** Process enhancement.

## Recommended implementation order

1. Prototype and approve the homepage hero/campaign-orientation feature.
2. Compress and restructure the remaining homepage narrative around the
   approved opening.
3. Review donation trust placement and live-total architecture.
4. Make the team section scalable before the next profile reveal.
5. Improve email signup presentation and complete real end-to-end QA.
6. Review and align the Capable of More external handoff.
7. Obtain partnership propositions, then improve that section.
8. Authorise and define measurement before adding analytics.
9. Establish recurring performance, SEO and accessibility benchmarks.
10. Consider restrained motion only after hierarchy and measurement are stable.

## Page-level summary

- **Homepage:** Strong identity and evidence; prioritise opening hierarchy,
  length, chapter rhythm, donation context and scalable team presentation.
- **Capable of More:** Clear, concise and action-oriented. Preserve the current
  on-site structure; focus later on the external handoff and measurement.
- **Privacy:** Readable and appropriately separated from campaign marketing. No
  design task is recommended now; legal compliance was not assessed.

## Recommendation

Build on the existing site. Do not replatform, replace the design system or add
features before the information hierarchy work. The first prototype brief is
defined in `ACTIVE_TASK.md`.
