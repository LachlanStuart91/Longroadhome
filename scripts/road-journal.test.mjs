import test from 'node:test';
import assert from 'node:assert/strict';
import { latestResponse, readPlaylistFeed } from '../api/latest-episode.js';
import { playlistId } from '../lib/road-journal.js';

const older = { id: 'u-HuMDXdoNA', title: 'First episode', published: '2026-09-15T20:09:08Z' };
const newer = { id: 'kmo0ej-wkvs', title: 'Training & filming', published: '2026-12-06T09:51:38Z' };
function xml(entries) {
  return `<feed><yt:playlistId>${playlistId}</yt:playlistId>${entries.map(e =>
    `<entry><yt:videoId>${e.id}</yt:videoId><title>${e.title.replace('&', '&amp;')}</title><published>${e.published}</published><media:group><media:title>Other title</media:title></media:group></entry>`
  ).join('')}</feed>`;
}
test('latest uses the publication date in either playlist order and decodes the title', () => {
  for (const entries of [[older, newer], [newer, older]]) {
    assert.deepEqual(readPlaylistFeed(xml(entries)), { episode: newer, complete: true });
  }
  assert.equal(readPlaylistFeed(xml(Array(15).fill(newer))).complete, false);
  assert.throws(() => readPlaylistFeed(xml([newer]).replace(playlistId, 'wrong')));
});
test('full playlist includes later pages and ignores non-public entries', async () => {
  const pages = [];
  const fetchPage = async url => {
    const token = url.searchParams.get('pageToken'); pages.push(token);
    const item = (e, privacyStatus) => ({ snippet: { title: e.title }, status: { privacyStatus },
      contentDetails: { videoId: e.id, videoPublishedAt: e.published } });
    return Response.json(token ? { items: [item(newer, 'public')] } : { items: [
      item(older, 'public'), item({ ...older, published: '2037-12-06T09:51:38Z' }, 'private')], nextPageToken: 'page2' });
  };
  const result = await latestResponse(new Request('http://localhost/'), fetchPage, 'test');
  assert.deepEqual(await result.json(), { episode: newer, complete: true });
  assert.deepEqual(pages, [null, 'page2']);
});
