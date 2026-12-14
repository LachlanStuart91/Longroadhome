# Lachie's Run Across Australia website project brief

**Status:** Baseline audit complete; awaiting approval to prototype
**Updated:** 17 November 2026
**Product owner:** Lachlan Stuart
**Delivery project manager / requirements owner:** Codex
**Prototype and implementation lead:** Claude Code

## Purpose

Lachie's Run Across Australia website explains Lachlan Stuart's planned run across
Australia, raises funds for Top Blokes Foundation, invites people to undertake
their own Capable of More challenge, builds an email audience and opens a path
for campaign partnerships.

This is an existing live website. The objective is to refine it into a more
emotionally compelling and commercially effective experience without losing
its factual discipline, accessibility, performance or distinctive campaign
identity.

## Audiences

1. People considering a donation to Top Blokes Foundation.
2. Individuals, mates and workplaces considering a Capable of More challenge.
3. Supporters who want campaign updates.
4. Businesses considering a partnership.
5. Media, event and community stakeholders checking campaign credibility.

## Conversion hierarchy

1. **Donate:** reach the approved Raisely campaign for Top Blokes Foundation.
2. **Participate:** start a Capable of More challenge through Raisely.
3. **Follow:** join the MailerLite email list.
4. **Partner:** email Lachie directly at lachie@themanthatcanproject.com.

These paths serve different visitor intent. The website should not force every
visitor into one funnel, but each page must make its primary action obvious.

## Current architecture

- Astro 7 static site, TypeScript and component-scoped CSS.
- Three public content routes: `/`, `/capable-of-more` and `/privacy`, plus a
  generated sitemap.
- Static output hosted on Vercel at `https://lachiesrunacrossaustralia.com/`.
- One read-only Vercel function exposes the aggregate Raisely fundraising
  total. It accepts no visitor data and has explicit validation and caching.
- `src/data/campaign.ts` is the source of truth for approved campaign facts,
  labels and external destinations.
- `src/data/team.ts` contains only approved public team profiles.
- Self-hosted fonts, responsive local photographs and a self-hosted video.
- Server-rendered route map and elevation profile with a small progressive
  enhancement for route exploration.
- MailerLite provides the email form; Raisely provides donation and challenge
  registration; those external account experiences are not owned by this code.
- `npm run verify` is the release gate for tests, Astro diagnostics, build
  structure, editorial safeguards, QR integrity and photograph safeguards.

## What is working and must be preserved

- The forest, road-white and signal-gold visual identity.
- Bebas Neue for short display statements, Oswald for supporting headings and
  Inter for readable body copy.
- Original documentary photography and the restrained, credible campaign tone.
- The clear first-person purpose statement in the homepage hero.
- Direct donation and challenge actions.
- The proposed-route qualifier and the rule against inventing a finish date.
- The 58-marathon proof point and exact approved results.
- The current accessibility foundation: semantic headings, skip link, keyboard
  navigation, focus treatment, responsive controls and reduced-motion respect.
- Responsive image delivery, self-hosted fonts and minimal runtime JavaScript.
- The factual, editorial and asset-integrity checks already in the repository.

## Scope for the improvement programme

In scope:

- Information hierarchy, page flow and conversion clarity.
- Refinement of existing layouts and components.
- Mobile-first presentation.
- Stronger use of approved photography, campaign facts and social proof.
- Performance, accessibility and interaction quality.
- Page-specific metadata and measurement planning.
- Isolated prototypes and evidence-based implementation.

Out of scope without explicit approval:

- Replatforming, a CMS or a new framework.
- Deployment, Vercel or DNS changes.
- New dependencies without a documented need.
- Editing Raisely, MailerLite, Strava or Top Blokes Foundation accounts.
- Analytics or tracking before privacy and measurement approval.
- New public claims, route details, partnership benefits or team identities.
- Generated people, stock photography or unapproved edits to supplied images.
- Production application changes by Codex. Codex owns briefs and QA; Claude
  Code prototypes and implements only after Lachlan approves the active task.

## Working model

1. Codex defines one bounded task in `ACTIVE_TASK.md` with acceptance criteria.
2. Lachlan approves, rejects or redirects the task.
3. Claude Code prototypes in an isolated development environment and records
   changed files, screenshots and verification results.
4. Codex reviews the actual files and rendered evidence against the brief.
5. Claude Code revises until the task meets the acceptance criteria.
6. Lachlan gives final approval before any implementation is considered ready.
7. Deployment remains a separate, explicitly authorised action.

## Success measures

Until analytics are authorised, success is assessed through observable quality
criteria rather than conversion claims:

- A first-time visitor can explain the run, beneficiary and primary action
  after viewing the first screen.
- The primary action remains visible and understandable on desktop and mobile.
- Page length and repetition decrease without losing necessary context.
- No regression in accessibility, performance or approved facts.
- All project checks pass and visual QA is documented at agreed viewports.
- External handoffs clearly feel connected to the action the visitor selected.

Measured conversion improvement will require a separate, privacy-reviewed event
measurement plan and a baseline period. No uplift should be claimed before that
data exists.
