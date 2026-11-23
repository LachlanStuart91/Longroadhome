# Improvement backlog

**Updated:** 23 November 2026
**Rule:** Only one item may be active for Claude Code at a time.

| Order | Item | Impact | Evidence | Status | Dependency |
| ---: | --- | --- | --- | --- | --- |
| 1 | UX-007 campaign story system production release | High | Independent review passed keyboard access, mobile visibility, motion timing, facts and regressions | Active; launch authorised | Full release gate |
| 2 | Post-launch field monitoring | High | New homepage, team profiles, partnership page and fundraising progress are shipping together | Next | Production deployment |
| 3 | Email value proposition and end-to-end subscription QA | High | Provider form visually integrated; real double opt-in remains untested | Backlog | Owner-approved test email; MailerLite limits |
| 4 | Capable of More external signup continuity | High | On-site dialog hands off to Raisely | Backlog | Raisely account owner |
| 5 | Sponsor contribution stories | High | Production has a scalable partner space without invented sponsors | Blocked for content | Approved partner, logo, contribution and URL |
| 6 | Email value proposition and end-to-end subscription QA | High | Provider form visually less integrated; real opt-in not tested here | Backlog | Owner-approved test email; MailerLite limits |
| 7 | Capable of More external signup continuity | High | On-site journey hands off to Raisely | Backlog | Raisely account owner |
| 8 | Specific partnership proposition | High | Current section is brief and generic | Blocked for content | Two or three approved support propositions |
| 9 | Privacy-reviewed conversion measurement plan | Medium | No conversion baseline supplied | Requires decision | Explicit analytics/privacy approval |
| 10 | Recurring performance, SEO and accessibility baseline | Medium | Strong code checks; no current field/search/a11y matrix | Backlog | Search Console or approved tools |
| 11 | Restrained progress/route motion exploration | Low | Potential creative enhancement only | Later | Approved hierarchy and reduced-motion plan |
| 12 | Privacy-page visual changes | Low | No current UX defect identified | Not recommended | Reconsider only if content changes |

## Prioritisation principles

- Fix confirmed barriers before visual polish.
- Protect approved facts, destinations and original assets.
- Prefer one strong prototype over multiple speculative features.
- Do not add a dependency to save a small amount of CSS or native JavaScript.
- Do not label a hypothesis as a conversion improvement until it is measured.
- External account work stays separate from repository implementation.

## Next review gate

The full release gate and responsive browser QA must pass on the clean production
branch. After deployment, verify the canonical domain, primary navigation,
donation destination, team profiles, partnership page and fundraising endpoint.
