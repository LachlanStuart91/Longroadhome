# Design standards

**Status:** Baseline standards for all prototypes and implementation
**Updated:** 17 November 2026

## Creative direction

The experience should feel like a documentary endurance campaign: grounded,
human, ambitious and distinctly Australian. It should not look like a generic
charity template, a sports supplement brand or a motivational-sales funnel.

The visual idea is **scale made personal**: a vast physical challenge connected
to a specific reason, specific people and a clear action.

## Brand system to preserve

### Colour

- Long Road Forest `#031307`: primary dark surface.
- Deep Terrain Green `#294A0A`: secondary campaign surface.
- Australia Green `#54871E`: accent and non-text graphic colour where contrast
  permits.
- Signal Gold `#F8C302`: primary action and high-value emphasis.
- Heritage Gold `#D6A506`: hover/secondary gold.
- Road White `#E6E3DA`: primary light surface and dark-surface text.
- Near Black `#020704`: primary light-surface text.

Use the existing role tokens rather than introducing ad hoc near-matches. Gold
should retain its signal value; do not spread it across every heading or card.

### Typography

- Bebas Neue: campaign name, very short chapter titles and large figures.
- Oswald: editorial headings, labels and actions.
- Inter: body copy, forms, notes and evidence.

Do not use the display face for long quotations or paragraphs. Preserve a clear
difference between campaign-scale statements and explanatory copy.

### Spacing and layout

- Retain the existing content wrappers and responsive gutters unless a prototype
  demonstrates a specific problem.
- Prefer generous negative space and editorial compositions over grids of small
  cards.
- Each section should have one visual job. Avoid repeating the same eyebrow,
  large heading and two-column block without a content reason.
- Mobile order is content priority, not a collapsed desktop layout.

## Photography

- Use only supplied and approved photography.
- Preserve full composition, natural colour and aspect ratio unless Lachlan
  explicitly approves a crop or alternate export.
- Do not retouch people, recolour photographs or use generated/stock people.
- Use images because they add evidence, place or emotion, not as filler.
- Every informative image needs concise, factual alternative text. Decorative
  repetition should use empty alternative text.
- Responsive delivery must remain in place and the original files must remain
  byte-for-byte unchanged where the existing safeguards require it.

## Content and facts

- `src/data/campaign.ts` remains the source of truth for campaign facts and
  approved destinations.
- `src/data/team.ts` contains approved public team information only.
- Use “approximately 4,426 km (provisional)” where the distance is stated.
  This is the approved public planning figure (see D-011). The working route
  file measures approximately 4,421.4 km; that is not the public figure.
- Do not infer a finish date from the 100 km daily goal.
- Keep the proposed route explicitly provisional and not for navigation.
- Do not strengthen charity, fundraising, partnership or performance claims.
- Keep the voice direct, first-person, emotionally intelligent and free of
  guru-style language.
- Prefer useful information to slogans and manufactured urgency.

## Calls to action

- One visually dominant action per decision area.
- Use clear labels: Donate, Start my challenge, Join my email list, Email Jason.
- Primary actions use Signal Gold on dark surfaces or Near Black on gold.
- Secondary actions should be visibly subordinate but still meet touch-target
  and contrast requirements.
- External handoffs must name or explain the destination where uncertainty could
  reduce trust.
- Do not add fake scarcity, countdowns or unsupported urgency.

## Motion and interaction

- Motion must explain state or progress, not decorate the page.
- Prefer short, one-time transitions for route/progress reveals and disclosure
  state.
- Respect `prefers-reduced-motion` and keep all content usable without animation.
- Do not autoplay video or audio.
- Preserve no-JavaScript access to core content.

## Accessibility baseline

- WCAG 2.2 AA is the minimum target.
- One H1 per page and logical heading order.
- Keyboard access for every interactive control.
- Visible focus with at least 3:1 contrast against the immediate surface.
- Minimum 44 px touch target where practical; never reduce existing controls.
- Body copy at least 16 px on small screens.
- Normal text contrast at least 4.5:1.
- Errors must be described in text and programmatically associated with fields.
- Do not communicate meaning by colour alone.
- Test at 320, 390, 768, 1280 and 1440 px, plus keyboard and reduced motion.

## Performance baseline

- Keep the site static-first and dependency-light.
- No new client framework for a layout or interaction CSS/native HTML can solve.
- Continue responsive WebP delivery for campaign photographs.
- Below-fold media should remain lazy; the opening image may load eagerly.
- The self-hosted video remains `preload="none"`.
- Any proposed animation, third-party script or new font needs a measured cost.
- Do not claim a performance improvement without a comparable measurement.

## Prototype review questions

1. Is the purpose clearer in five seconds?
2. Is the intended action unmistakable?
3. Does the layout feel more distinctive without becoming busier?
4. Does mobile preserve the same meaning and priority?
5. Are approved facts and destinations unchanged?
6. Has existing functionality been preserved?
7. Is the design achievable without unjustified dependencies or debt?
