import { featured, projects } from '../src/data/profile.js';
import { sleepingDemos } from '../src/lib/wakeDemos.js';

const PATIENCE = 55_000;
export const maxDuration = 60;

/** Asks until the demo answers properly. A demo that fails to start gives a 502 at once, and only asking again helps. */
export async function wake(url, { patience = PATIENCE, pause = 2000 } = {}) {
  const giveUp = AbortSignal.timeout(patience);
  while (!giveUp.aborted) {
    try {
      const response = await fetch(url, { signal: giveUp });
      await response.body?.cancel();
      if (response.ok) return true;
    } catch {
      // Not reachable yet, or out of time.
    }
    await new Promise((resolve) => setTimeout(resolve, pause));
  }
  return false;
}

// Demos on Render's free plan stop after 15 minutes without visitors and take up to a minute to start again.
// The page calls this when it is opened, so that they start while the visitor is reading.
export async function GET() {
  const awake = await Promise.all(sleepingDemos([...featured, ...projects]).map((url) => wake(url)));
  const all = awake.every(Boolean);
  // Vercel keeps a good answer for ten minutes, so many visitors still cause only one wake-up.
  return Response.json(
    { awake: awake.filter(Boolean).length, of: awake.length },
    { status: all ? 200 : 503, headers: { 'Cache-Control': all ? 'public, max-age=0, s-maxage=600' : 'no-store' } },
  );
}
