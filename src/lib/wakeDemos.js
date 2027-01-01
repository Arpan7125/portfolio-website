/** Demos that stop when nobody uses them. api/wake.js starts them again. */
export function sleepingDemos(projects) {
  return projects.map((p) => p.live).filter((url) => url && new URL(url).hostname.endsWith('.onrender.com'));
}
