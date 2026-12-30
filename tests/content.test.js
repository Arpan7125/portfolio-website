import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { calendar, channels, driver, featured, formatDate, projects, trophies } from '../src/data/profile';

const all = [...featured, ...projects];

describe('portfolio content', () => {
  it('gives every project a unique name and a description', () => {
    expect(new Set(all.map((p) => p.name)).size).toBe(all.length);
    for (const p of all) expect(p.blurb, p.name).toBeTruthy();
  });

  it('only links to https pages', () => {
    const links = all.flatMap((p) => [p.github, p.live]).filter(Boolean);
    for (const link of links) expect(link).toMatch(/^https:\/\//);
  });

  // These demos show invented data or are broken. Remove a line once it is fixed.
  it('does not link to demos that are known to be wrong', () => {
    const live = all.map((p) => p.live);
    expect(live).not.toContain('https://cloud-sentinel-z3.vercel.app');
    expect(live).not.toContain('https://vc-sourcing-app.vercel.app');
  });

  it('has a file and alt text for every image', () => {
    expect(existsSync(`public/${driver.photo}`)).toBe(true);
    for (const { name, image } of featured.filter((p) => p.image)) {
      expect(existsSync(`public/${image.src}`), name).toBe(true);
      expect(image.alt, name).toBeTruthy();
    }
  });

  it('dates every featured project as YYYY-MM-DD', () => {
    for (const p of featured) expect(p.updated, p.name).toMatch(/^\d{4}-(0[1-9]|1[0-2])-\d{2}$/);
  });

  it('never shows an unfinished award', () => {
    for (const t of trophies) expect(t.year && t.detail, t.title).toBeTruthy();
  });

  it('formats full dates and bare years', () => {
    expect(formatDate('2026-09-03')).toBe('Sep 2026');
    expect(formatDate('2027-05')).toBe('May 2027');
    expect(formatDate('2024')).toBe('2024');
  });

  it('lists career stints oldest first', () => {
    const starts = calendar.map((c) => c.from);
    expect(starts).toEqual([...starts].sort());
  });

  it('offers email, LinkedIn and GitHub', () => {
    expect(channels.map((c) => c.label)).toEqual(['Email', 'LinkedIn', 'GitHub']);
  });
});
