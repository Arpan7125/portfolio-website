// Demos on Render's free plan stop after 15 minutes without visitors and take up to a minute to start again.
// Starting them while somebody reads the page spares them most of that wait.
const DONE = 'demos-woken';

export function sleepingDemos(projects) {
  return projects.map((p) => p.live).filter((url) => url && new URL(url).hostname.endsWith('.onrender.com'));
}

/** Once per tab. Nothing about the visitor is sent, and a failure changes nothing on this page. */
export function wakeDemos(projects) {
  try {
    if (sessionStorage.getItem(DONE)) return;
    sessionStorage.setItem(DONE, '1');
  } catch {
    // Storage can be blocked. Then it happens on every load.
  }
  for (const url of sleepingDemos(projects)) {
    fetch(url, { mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer', priority: 'low' }).catch(() => {});
  }
}
