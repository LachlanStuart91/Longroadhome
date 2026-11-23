# The Long Road Home

Campaign website for The Long Road Home. Static Astro pages with one read-only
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
To include the fundraising endpoint, also run `node scripts/preview-with-api.mjs`
and open `http://127.0.0.1:4322`. Plain Astro preview does not run Vercel functions.

## Fundraising total

`api/fundraising.js` is a Vercel Node function. It reads only the public campaign
endpoint at `https://api.raisely.com/v3/campaigns/the-long-road-home` and validates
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

The canonical production address is **https://thelongroadhome.com.au/**, the
non-www apex. `site` in `astro.config.mjs` is set to that origin, and every
canonical tag, `og:url`, social image URL, structured-data URL and sitemap entry
is derived from it. `public/robots.txt` points to
`https://thelongroadhome.com.au/sitemap.xml`.

The intended domain configuration, set in Vercel's Domains settings rather than
in this repository, is:

    thelongroadhome.com.au        Production
    www.thelongroadhome.com.au    permanent redirect to the apex
    thelongroadhome.run           permanent redirect to https://thelongroadhome.com.au
    www.thelongroadhome.run       permanent redirect to https://thelongroadhome.com.au

`thelongroadhome.run` was the original address. It stays owned and connected
only as a legacy redirect, so existing links and bookmarks keep working. It is
not a canonical address and the site does not reference it.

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

The homepage includes the owner-supplied GPX overview, requested on 27 October
2026. It is explicitly **proposed**, not an approved navigational course. Keep
the public distance at approximately 4,426 km (provisional), the exact endpoints
unconfirmed, and do not infer a finish date from the track.

`src/data/proposed-route.json` contains display geometry and elevation samples
derived from the supplied GPX, plus its SHA-256 and calculation method. Its
coordinate-summed distance is approximately 4,421.4 km, which is the working
route-file measurement and NOT the public figure: the approved public planning
distance is approximately 4,426 km (provisional), confirmed by Lachie. Do not
silently replace one with the other. The original file is not
modified, copied into public assets or offered as a download. Elevation is a
route-file estimate; no cumulative ascent claim is made.

`scripts/import-route.mjs /absolute/path/to/approved-input.gpx` rebuilds the
display data after a newly supplied route has been reviewed. Update the source
name/date and regression expectations deliberately for a replacement route.
The overview uses 75 m drawing simplification; elevation sampling retains
bucket endpoints, peaks and troughs. Neither changes the original file.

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
the original photograph hashes. Logo and approved social-card assets are unchanged.
