import { afterEach, expect, it, vi } from 'vitest';
import { GET, wake } from '../api/wake';
import { featured, projects } from '../src/data/profile';
import { sleepingDemos } from '../src/lib/wakeDemos';

afterEach(() => vi.unstubAllGlobals());

const answer = (status) => Promise.resolve(new Response('', { status }));

it('wakes every demo on Render, and nothing else', async () => {
  const fetch = vi.fn(() => answer(200));
  vi.stubGlobal('fetch', fetch);
  const response = await GET();
  const expected = [...featured, ...projects].map((p) => p.live).filter((url) => url?.includes('.onrender.com'));
  expect(expected.length).toBeGreaterThan(0);
  expect(fetch.mock.calls.map(([url]) => url)).toEqual(expected);
  expect(await response.json()).toEqual({ awake: expected.length, of: expected.length });
  expect(response.headers.get('Cache-Control')).toContain('s-maxage=600');
});

it('asks again while a demo answers with an error or not at all', async () => {
  const fetch = vi.fn(() => answer(200)).mockImplementationOnce(() => answer(502)).mockImplementationOnce(() => Promise.reject(new Error('reset')));
  vi.stubGlobal('fetch', fetch);
  expect(await wake('https://demo.example', { pause: 1 })).toBe(true);
  expect(fetch).toHaveBeenCalledTimes(3);
});

it('gives up on a demo that stays broken', async () => {
  vi.stubGlobal('fetch', vi.fn(() => answer(502)));
  expect(await wake('https://demo.example', { patience: 30, pause: 1 })).toBe(false);
});

it('skips projects without a demo or hosted elsewhere', () => {
  expect(sleepingDemos([{}, { live: 'https://example.com/a.onrender.com' }])).toEqual([]);
});
