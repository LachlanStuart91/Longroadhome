# Lachie's Run Across Australia

Campaign website for Lachie's Run Across Australia. Static Astro pages with one read-only
Vercel function for public fundraising totals.

The build produces three public routes:

    /                  the campaign homepage
    /capable-of-more   the ongoing community challenge
    /privacy           the privacy page

## Runtime

The project requires **Node 24.x**. `package.json` declares `"node": "24.x"` in
`engines` and `.node-version` pins `24`, so the two agree.

The verified local runtime is **Node v24.20.0** (LTS "Krypton"), installed
project-scoped at `.tooling/node`. It was downloaded from nodejs.org and its
SHA-256 verified against the published SHASUMS256 file. Nothing is installed
globally, and `.tooling/` is not committed.

To use the project runtime in a shell:

    export PATH="$PWD/.tooling/node/bin:$PATH"

## Commands

    npm run dev       start the local dev server on port 4321
    npm run build     production build into dist/
    npm run preview   serve the built output
    npm run check     astro check, types and template diagnostics
    npm run generate:qr  regenerate the challenge signup QR asset
    npm run verify       test the fundraising API, verify the QR, run astro check,
                         build, and check output, editorial and photo safeguards
    npm run generate:photos  create responsive WebP copies from original photos

`npm run verify` is the gate. The structural check runs over every built page and
fails if anything appears between the doctype and `<html>`, or after `</html>`.
The editorial check verifies internal anchors and assets, completed-event
removal, em-dash-free output, direct Raisely links and original photograph hashes.

Use Astro's dev or preview server, not Python's plain HTTP server. The public
links use clean URLs such as `/capable-of-more`, while the static build contains
`.html` files. Astro preview and Vercel resolve these correctly; Python's server
does not. Use `npm run preview -- --host 127.0.0.1 --port 4321` for the built site.
To include the fundraising and road journal endpoints, also run `node scripts/preview-with-api.mjs`
and open `http://127.0.0.1:4322`. Plain Astro preview does not run Vercel functions.

## Fundraising total

`api/fundraising.js` is a Vercel Node function. It reads only the public campaign
endpoint at `https://api.raisely.com/v3/campaigns/lachiesrunacrossaustralia` and validates
the campaign identity, AUD currency and integer cent values. It returns only
`raisedCents` (from `grandTotal`), `goalCents`, currency, checked time and the campaign
link, not donor records.
No API key is required, and visitor headers/cookies are not forwarded to Raisely.

Successful responses use a 60-second shared cache with 60 seconds of stale-while-
revalidate. The homepage requests an update each minute while visible. This is
not an instantaneous donation feed. Failures show an honest unavailable/stale
message and leave the Raisely link usable; there is no hard-coded raised total.
The progress bar caps at 100% while the amount can exceed the goal.

`npm run check:fundraising` covers identity/amount validation, zero and over-goal
totals, cache headers, upstream/network failures, HEAD and rejected write methods.

## YouTube road journal

The road journal checks the public YouTube playlist by video publication date. The endpoint
has a ten-minute shared cache. For playlists of 15 or more videos, set the server-only
`YOUTUBE_DATA_API_KEY` (YouTube Data API v3) to enable selection across every page.
If only the capped public feed is available, the card uses “From the playlist”.

## Structure

    src/data/campaign.ts   single source of truth for every campaign fact, link
                           and pending value. Content changes belong here, not
                           in markup.
    src/layouts            page shell, metadata, fonts
    src/components         header, footer, section shells, ticket action
    src/pages              index, privacy, sitemap
    src/styles             tokens then global styles
    public/fonts           self-hosted woff2 with licences retained
    scripts                built-output structural check
    review/                stage review material: prototypes, comparison
                           screenshots and audit captures. Never built, never
                           deployed and not committed.

## Hosting configuration

The site is hosted on Vercel.

The canonical production address is **https://lachiesrunacrossaustralia.com/**,
the non-www apex. `site` in `astro.config.mjs` is set to that origin, and every
canonical tag, `og:url`, social image URL, structured-data URL and sitemap entry
is derived from it. `public/robots.txt` points to
`https://lachiesrunacrossaustralia.com/sitemap.xml`.

The intended domain configuration, set in Vercel's Domains settings rather than
in this repository, is:

    lachiesrunacrossaustralia.com       Production
    thelongroadhome.com.au              permanent redirect to the new apex
    www.thelongroadhome.com.au          permanent redirect to the new apex
    thelongroadhome.run                 permanent redirect to the new apex
    www.thelongroadhome.run             permanent redirect to the new apex

The former Long Road Home domains stay connected only as legacy redirects, so
existing links and bookmarks keep working. They are not canonical addresses.

Whole-domain redirects live in Vercel's Domains settings, not in `vercel.json`.
Adding host redirects there as well would risk a redirect loop.

`vercel.json` sets `cleanUrls` to `true` and `trailingSlash` to `false`, which
matches `build.format: 'file'` and `trailingSlash: 'never'` in
`astro.config.mjs`.

Nothing else about the hosting setup is documented here, because nothing else
has been verified from this repository: there is no statement about deployment
automation, build hooks, analytics, monitoring or account access. The domain
configuration above describes the intended setup and should be confirmed by
request once it is live.

## What is not committed

    review/                  stage review material, roughly 135 MB
    dist/ and .astro/        build output
    node_modules/            dependencies
    .tooling/                the project-scoped Node runtime
    .claude/                 local development launcher, depends on .tooling/
    .vercel/                 the Vercel CLI's local project link
    .pnpm-store/             local package store
    CLAUDE_BUILD_PROMPT.md   local project-management material

## Completed event

The Long Lunch finished on 22 October 2026. Its section, footer link and Event
structured data were removed on 23 October, without an archive banner. The old
components and event data are retained in source but are not rendered, and
`event.active` is false. Changing that flag alone does not restore the event.

The privacy page retains a short note about past TryBooking purchases. The
header supports donations on the homepage and registration on the community page.

## Proposed route overview

The opening map and detailed elevation overview share the course supplied by Lachie
on 4 December 2026 and confirmed on 6 December. Publish approximately 4,380 km
from Scarborough Beach, Western Australia to Scarborough Beach, Queensland.
Intermediate stops and arrival times will be announced separately.

The FIT file reports 4,380.541 km. Its coordinates sum to about 4,375.7 km,
which sets the elevation chart’s distance axis. The source hash, display
geometry and samples are stored in `src/data/proposed-route.json`. The original
file stays outside the public site. Regenerate the display data with
`node scripts/import-route.mjs /path/to/approved-file.fit`. The importer also
supports GPX. Review provenance and regression expectations for a new course.

The public-domain Natural Earth coastline is stored locally in
`src/data/australia-coastline.json`. D3's projection runs only at build time;
the deployed map and elevation are server-rendered SVG, with a small native
slider enhancement. The website loads no external maps, fonts or D3 scripts.
The map and chart remain visible without JavaScript. `npm run check:route`
checks provenance, valid coordinates, continuity, sampling and interpolation.

## Team introductions

The homepage has five team places at `/#team`, including Lachlan. Public,
approved profile content lives in `src/data/team.ts`. Lachlan, Kelly Stewart and
Paul Peglar are announced, with their supplied photographs used in their
profiles. Two entries are explicitly unannounced, with no names, roles,
portraits or social links invented for them.
Unannounced places are not clickable. Native disclosure controls let visitors
read revealed profiles without JavaScript.

For each reveal, replace one unannounced entry using the same stable ID. Add the
member-approved name, role, short introduction, reason for joining, original
portrait and HTTPS social profile URLs. Use the photograph's full composition:
the component resizes for delivery but does not crop, filter or retouch it.
Publish each reveal only after Lachlan's approval. Keep questionnaire responses,
unapproved bios, unreleased identities and photo-permission notes out of this
public repository. Update the announcement-count assertions in
`scripts/check-editorial.mjs` deliberately as members are unveiled.

## Original photographs

The four photographs supplied on 22 October and the desert running photo supplied
on 23 October 2026 live in `public/images/`. All five originals remain byte-for-byte
unchanged and are checked against their original integrity hashes.

On 24 October the owner approved smaller web delivery copies. `generate:photos`
runs before development and production builds, using pinned Sharp to generate
480, 768, 960, 1280, 1600 and 2400px WebP copies of the four displayed photos.
These generated files live in ignored `public/images/web/` and are rebuilt on
Vercel, not committed. Only width resizing and quality-85 encoding are applied:
no cropping, filters, retouching or colour adjustments. The complete composition
and natural proportions remain intact. `Photograph.astro` supplies `srcset`,
layout-specific `sizes` and explicit dimensions so browsers choose the delivery
size. Below-fold photographs load lazily; each opening image loads eagerly.

`check:photos` verifies all generated dimensions, file-size budgets, responsive
markup and challenge timing. The separate editorial checks continue to verify
the original photograph hashes. The sharing image uses the approved Brisbane photograph and the current rounded route distance.
