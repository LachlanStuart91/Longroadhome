import sax from 'sax';
import { playlistId } from '../lib/road-journal.js';

// Use the video publication date, not its position or the date it joined the playlist.
function newest(episodes) {
  const valid = episodes.filter(e => /^[\w-]{11}$/.test(e.id || '') && e.title?.trim() && Number.isFinite(Date.parse(e.published)));
  if (!valid.length) throw new Error('No public episodes');
  return valid.reduce((a, b) => Date.parse(b.published) > Date.parse(a.published) ? b : a);
}

export function readPlaylistFeed(xml) {
  const parser = sax.parser(true);
  const path = [];
  const entries = [];
  let source = '';
  let entry;
  const fields = { 'yt:videoId': 'id', title: 'title', published: 'published' };
  parser.onopentag = ({ name }) => {
    path.push(name);
    if (path.join('/') === 'feed/entry') entry = { id: '', title: '', published: '' };
  };
  parser.ontext = parser.oncdata = text => {
    if (path.join('/') === 'feed/yt:playlistId') source += text;
    if (entry && path.length === 3 && Object.hasOwn(fields, path[2])) entry[fields[path[2]]] += text;
  };
  parser.onclosetag = () => {
    if (path.join('/') === 'feed/entry') { entries.push(entry); entry = undefined; }
    path.pop();
  };
  parser.write(xml).close();
  if (source.trim() !== playlistId) throw new Error('Unexpected feed');
  return { episode: newest(entries), complete: entries.length < 15 };
}

async function readFullPlaylist(key, fetchImpl, signal) {
  const url = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
  url.search = new URLSearchParams({ playlistId, part: 'snippet,contentDetails,status', maxResults: '50',
    fields: 'nextPageToken,items(snippet/title,contentDetails(videoId,videoPublishedAt),status/privacyStatus)' });
  const episodes = [];
  do {
    const response = await fetchImpl(url, { signal, headers: { 'X-Goog-Api-Key': key } });
    if (!response.ok) throw new Error('Playlist unavailable');
    const page = await response.json();
    for (const item of page.items) {
      if (item.status?.privacyStatus === 'public') episodes.push({
        id: item.contentDetails.videoId, title: item.snippet.title, published: item.contentDetails.videoPublishedAt,
      });
    }
    if (!page.nextPageToken) break;
    url.searchParams.set('pageToken', page.nextPageToken);
  } while (!signal.aborted);
  signal.throwIfAborted();
  return newest(episodes);
}

export async function latestResponse(request, fetchImpl = fetch, key = process.env.YOUTUBE_DATA_API_KEY) {
  if (!['HEAD', 'GET'].includes(request.method)) return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  try {
    const signal = AbortSignal.timeout(7000);
    let result;
    if (key) {
      result = { episode: await readFullPlaylist(key, fetchImpl, signal), complete: true };
    } else {
      const feed = await fetchImpl('https://www.youtube.com/feeds/videos.xml?playlist_id=' + playlistId, { signal });
      if (!feed.ok) throw new Error('Feed unavailable');
      result = readPlaylistFeed(await feed.text());
    }
    return new Response(request.method === 'HEAD' ? null : JSON.stringify(result), { headers: {
      'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=60, s-maxage=600, stale-while-revalidate=60',
    } });
  } catch {
    return new Response(null, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}

export default { fetch: request => latestResponse(request) };
