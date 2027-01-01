import { featured, projects } from '../src/data/profile.js';
import { sleepingDemos } from '../src/lib/wakeDemos.js';

// Demos on Render's free plan stop after 15 minutes without visitors and take up to a minute to start again.
// The page calls this when it is opened, so that they start while the visitor is reading.
export async function GET() {
  // A request is enough to start a demo. Waiting until it is ready would only cost time here.
  await Promise.allSettled(sleepingDemos([...featured, ...projects]).map((url) => fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(8000) })));
  // Vercel answers from its cache (not with a 204, which it never keeps) for ten minutes, so many visitors still cause only one wake-up.
  return new Response('ok', { headers: { 'Cache-Control': 'public, max-age=0, s-maxage=600' } });
}
