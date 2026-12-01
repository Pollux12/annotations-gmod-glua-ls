import { jest } from '@jest/globals';
import fetchMock from 'jest-fetch-mock';
import { fetchWiki } from '../../src/scrapers/fetch-wiki.js';

const url = 'https://wiki.facepunch.com/gmod/net.Start?format=text';
const markup = '<function name="Start" parent="net" type="libraryfunc"></function>';

beforeEach(() => {
  fetchMock.resetMocks();
  jest.useFakeTimers();
  jest.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

it.each([['0', 1000], ['3', 3000]])('recovers from HTTP 429 with Retry-After: %s', async (retryAfter, delay) => {
  fetchMock.mockResponseOnce('Rate limited', { status: 429, headers: { 'Retry-After': retryAfter } });
  fetchMock.mockResponseOnce(markup, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

  const result = fetchWiki(url, 'text/plain');
  await jest.advanceTimersByTimeAsync(delay - 1);
  expect(fetchMock).toHaveBeenCalledTimes(1);
  await jest.advanceTimersByTimeAsync(1);
  await expect(result).resolves.toMatchObject({ content: markup });
  expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('fails with the URL and status when rate limiting persists', async () => {
  fetchMock.mockResponse('Rate limited', { status: 429, headers: { 'Content-Type': 'text/plain' } });

  const rejection = expect(fetchWiki(url, 'text/plain'))
    .rejects.toThrow(`Failed to fetch ${url}: HTTP 429, content type text/plain, 8 attempt(s)`);
  await jest.runAllTimersAsync();
  await rejection;
});

it.each(['text/html', 'text/plain'])('rejects an HTML page served as %s', async (contentType) => {
  fetchMock.mockResponseOnce('<!DOCTYPE html><html>Unexpected page</html>', {
    headers: { 'Content-Type': contentType },
  });

  await expect(fetchWiki(url, 'text/plain'))
    .rejects.toThrow(`Unexpected response from ${url}: HTTP 200, content type ${contentType}`);
});
