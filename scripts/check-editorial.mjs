import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const photos = {
  'on-the-road.jpeg': 'c0689f172a5d53d178b80abb6d99a2f76e89d3182c0d91b9eb11374f47c95ef6',
  'behind-the-scenes.jpeg': '766971fab12a7354ba62cba5805e18a421c014f38ec7846b6edeaf5be1b272c4',
  'between-runs.png': '90c18af8bda0eb258a797d354ee2d3e55ed92e04966266b42340e3dbf2e940d3',
  'running-together.png': 'c5a8773f71a92ebb8287add5f497a83c952e86607290f0f2be06557b161633cc',
  'running-desert.png': '503fac8a2a31c7ef0ed79eb08a88acba5940ad8f6381907625b5b8cab4cd1fd8',
  'running-woodland.png': '71ec6b66221b0082476f413f606dd08ab571418981e77d5a820efd0e31d5c284',
};
for (const [file, expected] of Object.entries(photos)) {
  for (const root of ['public', 'dist']) {
    const actual = createHash('sha256').update(readFileSync(join(root, 'images', file))).digest('hex');
    assert.equal(actual, expected, root + '/images/' + file + ' must remain unchanged');
  }
}

const pageFiles = new Map([
  ['/', 'dist/index.html'],
  ['/capable-of-more', 'dist/capable-of-more.html'],
  ['/partners', 'dist/partners.html'],
  ['/privacy', 'dist/privacy.html'],
  ['/team/lachlan-stuart', 'dist/team/lachlan-stuart.html'],
  ['/team/kelly-stewart', 'dist/team/kelly-stewart.html'],
  ['/team/liam-sheppard', 'dist/team/liam-sheppard.html'],
  ['/team/etienne-ory', 'dist/team/etienne-ory.html'],
  ['/team/paul-peglar', 'dist/team/paul-peglar.html'],
]);
const pages = new Map([...pageFiles].map(([route, file]) => [route, readFileSync(file, 'utf8')]));
const outputFor = path => path === '/' ? 'dist/index.html' : 'dist' + path + '.html';

for (const [route, html] of pages) {
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, route + ': one H1');
  assert(!/\u2014|&mdash;|&#8212;|&#x2014;/i.test(html), route + ': no em dashes');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, route + ': duplicate IDs');
  assert(!/long[- ]lunch/i.test(html), route + ': completed lunch is not published');
  assert(!html.includes('https://www.trybooking.com/au/event/1636486'), route + ': no completed-event ticket links');
  assert(!html.includes('mja250876.pdf'), route + ': no broken MJA PDF link');
  assert(!/4,000\s*km|4,400\s*km|4,426\s*km|\bRedcliffe\b|Cottesloe|Manly|\$162,000/.test(html), route + ': superseded facts are not published');
  assert(/approximately 4,380 km/i.test(html), route + ': approved rounded distance');
  assert(!/proposed route|provisional|endpoints subject to change/i.test(html), route + ': no superseded route caveats');
  assert(html.includes('Planned start 22 March 2027'), route + ': planned start remains explicit');
  assert(!/\b(?:40|44)[- ]days?\b/i.test(html), route + ': no inferred duration or finish date');
  assert(!html.includes('/prototype/'), route + ': no prototype routes are published');

  for (const [, json] of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    const schema = JSON.parse(json);
    const nodes = [schema, ...(schema['@graph'] ?? [])];
    assert(!nodes.some(node => [node['@type']].flat().includes('Event')), route + ': no completed Event schema');
  }
  for (const [, href] of html.matchAll(/\bhref="([^"\s]+)"/g)) {
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    const [path, fragment] = href.split('#');
    const target = path || route;
    const targetHtml = pages.get(target);
    if (targetHtml) {
      if (fragment) assert(targetHtml.includes('id="' + fragment + '"'), route + ': missing ' + href);
    } else {
      assert(existsSync(outputFor(target)) || existsSync(join('dist', target)), route + ': missing local link ' + href);
    }
  }
  for (const [, src] of html.matchAll(/\b(?:src|poster)="(\/[^"\s]+)"/g)) {
    assert(existsSync(join('dist', src)), route + ': missing asset ' + src);
  }
  console.log('ok   ' + route + ': headings, anchors, assets, facts and punctuation');
}

const home = pages.get('/');
const heroDigits = [...home.matchAll(/<span\b([^>]*\bclass="meter__digit"[^>]*)>(\d)<\/span>/g)];
assert.equal(heroDigits.map(([, , digit]) => digit).join(''), '4380', 'Visible hero distance is 4,380 km');
for (const [index, [, attributes, digit]] of heroDigits.entries()) {
  const rollingDigit = attributes.match(/\bdata-roll-digit="(\d)"/)?.[1];
  assert.equal(rollingDigit, index === 0 ? undefined : digit, 'Hero wheels keep the correct digit during replay');
}
const sectionOrder = ['hero', 'why', 'top-blokes', 'follow', 'the-run', 'plan', 'proposed-route', 'track-record', 'team', 'partners'];
for (let index = 1; index < sectionOrder.length; index += 1) {
  const previous = sectionOrder[index - 1];
  const current = sectionOrder[index];
  assert(home.indexOf('id="' + previous + '"') < home.indexOf('id="' + current + '"'), 'Homepage keeps ' + previous + ' before ' + current);
}

const teamStart = home.indexOf('id="team"');
const teamEnd = home.indexOf('id="partners"');
const team = home.slice(teamStart, teamEnd);
assert(teamStart >= 0 && teamEnd > teamStart, 'Homepage has the team chapter');
assert.equal((team.match(/data-member=/g) || []).length, 5, 'All five revealed crew members have cards');
assert.equal((team.match(/<img\b/g) || []).length, 5, 'All five crew portraits render');
for (const member of ['Lachlan Stuart', 'Dr Kelly Stewart', 'Paul Peglar', 'Liam Sheppard', 'Étienne Ory']) assert(team.includes(member), member + ' appears in the crew');
for (const slug of ['lachlan-stuart', 'kelly-stewart', 'paul-peglar', 'liam-sheppard', 'etienne-ory']) assert(team.includes('href="/team/' + slug + '"'), slug + ' profile is linked');
assert(!team.includes('The crew is still growing'), 'All crew places are filled');
const etienne = pages.get('/team/etienne-ory');
assert(etienne.includes('The Second Rower'));
assert(etienne.includes('href="https://www.instagram.com/etienneYor/"'));
assert(!/href="#"|<form\b/.test(team), 'Crew chapter has no fake links or data collection');

const liam = pages.get('/team/liam-sheppard');
assert(liam.includes('somewhere near Adelaide') && liam.includes('day one to day 58'), 'Liam’s profile includes both crossings');
assert(liam.includes('href="https://www.instagram.com/prodigywildfire/"'), 'Liam links to the company Instagram');

const kelly = pages.get('/team/kelly-stewart');
assert(kelly.includes('Advanced Sports Dietitian') && kelly.includes('fifth Australian Grand Prix'), 'Kelly profile includes approved role and life detail');
assert(kelly.includes('666 young men') && kelly.includes('zero chance of me saying no'), 'Kelly profile includes approved reasons');
assert(kelly.includes('https://www.physiquescience.com.au/') && kelly.includes('https://www.linkedin.com/in/kelly-stewart-qut/'), 'Kelly profile includes approved links');

const paul = pages.get('/team/paul-peglar');
assert(paul.includes('Medical Support Lead') && paul.includes('Chief &amp; General Jack-of-All-Trades'), 'Paul profile includes approved titles');
assert(paul.includes('dual-qualified Accredited Exercise Physiologist') && paul.includes('Frodo and Sam journey'), 'Paul profile includes approved experience');
assert(paul.includes('purpose, challenge, resilience and leading by example') && paul.includes('the next adventure is just getting started'), 'Paul profile includes approved mission meaning');

assert(![...pages.values()].some(html => /\bLachy\b/.test(html)), 'Approved spelling Lachie is used');
assert(home.includes('$162,802 raised for Mental Awareness Foundation'), '2025 total remains attributed');
assert(home.includes('$500,000') && home.includes('Top Blokes Foundation'), 'Current fundraising goal remains separate');
assert(home.includes('100 km a day') && home.includes('No rest days planned'), 'Daily plan remains explicit');
assert(home.includes('Towns and updates') && home.includes('Get town announcements by email'), 'Route visitors can follow town announcements');
assert(home.includes('A bloke reached out') && home.includes('data-hero-total') && home.indexOf('data-hero-total') < home.indexOf('id="why"'), 'Opening links the fundraising total to the impact section');
const impact = home.slice(home.indexOf('id="top-blokes"'), home.indexOf('id="follow"'));
assert(impact.includes('id="fundraising"') && impact.includes('data-progress-total') && impact.includes('data-analytics="impact-donate"'), 'The impact chapter pairs the live fundraising total with the donation action');
assert(impact.includes('id="get-involved-from-home"') && !home.includes('data-final-call'), 'The at-home challenge remains available without a duplicate closing appeal');
const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
const sitemapURLs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]).sort();
const canonicals = [...pages.values()].map(html => html.match(/<link rel="canonical" href="([^"]+)"/)[1]).sort();
assert.deepEqual(sitemapURLs, canonicals, 'Sitemap lists every public canonical URL exactly once');


for (const name of ['description', 'og:description', 'twitter:description']) {
  const value = home.match(new RegExp('<meta (?:name|property)="' + name + '" content="([^"]+)"'))?.[1];
  assert(value?.includes('4,380 km'), name + ': approved rounded distance');
  assert(value?.includes('Scarborough Beach, Western Australia to Scarborough Beach, Queensland'), name + ': confirmed endpoints');
  assert(value?.includes('Planned start: 22 March 2027'), name + ': planned start date');
}

assert(home.includes('href="https://www.mja.com.au/journal/2021/214/3/suicide-young-australians-2006-2015-cross-sectional-analysis-national-coronial"'), 'MJA citation is verified');
assert(!/<iframe\b/i.test(home) && !home.includes('raiselysite.com/embed'), 'Donations use direct Raisely links');
for (const [route, html] of pages) {
  for (const [, href, label] of html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
    if (/\bdonate\b/i.test(label.replace(/<[^>]*>/g, ''))) assert.equal(href, 'https://lachiesrunacrossaustralia.raiselysite.com/', route + ': donations go to Raisely');
  }
  assert(html.includes('href="/#follow"'), route + ': email signup remains in the footer');
}

assert(home.includes('preload="none"') && (home.match(/<video\b/g) || []).length === 1, 'Homepage has one non-preloading video');
assert(home.includes('route-map-description') && home.includes('route-elevation-description'), 'Map and elevation have accessible descriptions');
assert(home.includes('data-route-distance') && home.includes('Explore the route'), 'Elevation uses a labelled native control');
assert(!home.includes('cdn.jsdelivr.net') && !home.includes('fonts.googleapis.com'), 'Route preview adds no rendering service');
assert(home.includes('data-campaign-progress') && home.includes('data-progress-bar'), 'Fundraising progress is published');
assert.equal((home.match(/<[^>]+data-campaign-progress(?:\s|>)/g) || []).length, 1, 'Fundraising progress selector has one owning element');
assert(home.includes('data-campaign-reading-progress'), 'Reading progress uses a separate selector');
assert(home.includes('data-progress-meter hidden') && home.includes('data-progress-percentage'), 'Progress waits for a verified total');
assert(/58 marathons\.<\/span><span[^>]*>58 states\.<\/span><span[^>]*>58 days\./.test(home), 'Approved track-record headline is retained');
assert(!/Name \(optional\)|Name, optional/i.test(home), 'Newsletter no longer asks for a name');
assert(pages.get('/privacy').includes('The signup form asks only for your email address.'), 'Privacy notice describes email-only signup');
assert(home.includes('<dialog') && home.includes('data-capable-close'), 'Capable of More uses a native dialog');
for (const [route, count] of [['/', 1], ['/partners', 2]]) {
  const partnerButtons = [...pages.get(route).matchAll(/<a\b([^>]*\bdata-analytics="partnership-email"[^>]*)>([^<]*)<\/a>/g)];
  assert.equal(partnerButtons.length, count, route + ': partnership enquiry links are present');
  for (const [, attributes, label] of partnerButtons) {
    assert.equal(label.trim(), 'Email Lachie');
    const href = attributes.match(/\bhref="([^"]+)"/)?.[1];
    assert.equal(href, "mailto:lachie@themanthatcanproject.com?subject=Lachie's%20Run%20Across%20Australia%20partnership%20enquiry", route + ': partnership email opens with the approved recipient and subject');
  }
}

const challenge = pages.get('/capable-of-more');
assert(challenge.indexOf('class="challenge-hero__copy"') < challenge.indexOf('class="challenge-hero__photo"'), 'Challenge explanation precedes its photo');
console.log('ok   all ' + Object.keys(photos).length + ' original photographs are unchanged in source and build');
