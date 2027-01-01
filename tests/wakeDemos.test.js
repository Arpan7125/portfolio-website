import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { featured, projects } from '../src/data/profile';
import { sleepingDemos, wakeDemos } from '../src/lib/wakeDemos';

beforeEach(() => sessionStorage.clear());
afterEach(() => vi.unstubAllGlobals());

const all = [...featured, ...projects];

it('wakes every demo on Render, and nothing else', () => {
  const fetch = vi.fn(() => Promise.reject(new Error('asleep')));
  vi.stubGlobal('fetch', fetch);
  wakeDemos(all);
  const asked = fetch.mock.calls.map(([url]) => url);
  expect(asked).toEqual(all.map((p) => p.live).filter((url) => url?.includes('.onrender.com')));
  expect(asked.length).toBeGreaterThan(0);
  expect(fetch.mock.calls.every(([, options]) => options.credentials === 'omit')).toBe(true);
});

it('wakes them once per tab', () => {
  const fetch = vi.fn(() => Promise.resolve());
  vi.stubGlobal('fetch', fetch);
  wakeDemos(all);
  const first = fetch.mock.calls.length;
  wakeDemos(all);
  expect(fetch).toHaveBeenCalledTimes(first);
});

it('skips projects without a demo or hosted elsewhere', () => {
  expect(sleepingDemos([{}, { live: 'https://example.com/a.onrender.com' }])).toEqual([]);
});
