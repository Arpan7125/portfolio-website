import { afterEach, expect, it, vi } from 'vitest';
import { GET } from '../api/wake';
import { featured, projects } from '../src/data/profile';
import { sleepingDemos } from '../src/lib/wakeDemos';

afterEach(() => vi.unstubAllGlobals());

it('wakes every demo on Render, and nothing else, even when they fail', async () => {
  const fetch = vi.fn(() => Promise.reject(new Error('asleep')));
  vi.stubGlobal('fetch', fetch);
  const response = await GET();
  const expected = [...featured, ...projects].map((p) => p.live).filter((url) => url?.includes('.onrender.com'));
  expect(expected.length).toBeGreaterThan(0);
  expect(fetch.mock.calls.map(([url]) => url)).toEqual(expected);
  expect(response.status).toBe(200);
  expect(response.headers.get('Cache-Control')).toContain('s-maxage=600');
});

it('skips projects without a demo or hosted elsewhere', () => {
  expect(sleepingDemos([{}, { live: 'https://example.com/a.onrender.com' }])).toEqual([]);
});
