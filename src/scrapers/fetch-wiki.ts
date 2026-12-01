import fetchRetry from 'fetch-retry';

const maxRetries = 7;
const fetchWithRetry = fetchRetry<typeof fetch>((url, init) =>
  fetch(url, { ...init, signal: AbortSignal.timeout(30_000) }));

export async function fetchWiki(url: string, expectedType: 'application/json' | 'text/plain') {
  let attempts = 0;
  let response: Response;
  let content: string;

  try {
    response = await fetchWithRetry(url, {
      async retryOn(attempt, error, response) {
        attempts = attempt + 1;
        const transient = error || response?.status === 429 || (response && response.status >= 500 && response.status < 600);
        if (!transient || attempt >= maxRetries)
          return false;

        await response?.arrayBuffer().catch(() => undefined);
        return true;
      },
      retryDelay(attempt, _error, response) {
        const retryAfter = response?.headers.get('retry-after') ?? '';
        const delay = /^\d+$/.test(retryAfter)
          ? Number(retryAfter) * 1000
          : Date.parse(retryAfter) - Date.now();
        const backoff = Math.min(1000 * 2 ** attempt, 30_000);
        const wait = Math.max(backoff, Number.isFinite(delay) ? delay : 0);
        console.warn(`Retrying ${url} after ${response ? `HTTP ${response.status}` : 'a fetch error'} (attempt ${attempts}, waiting ${wait} ms)`);
        return wait;
      },
    });
    content = await response.text();
  } catch (error) {
    throw new Error(`Failed to read ${url} after ${attempts} attempt(s): ${error}`);
  }

  const contentType = response.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase();
  const details = `HTTP ${response.status}, content type ${contentType || 'missing'}, ${attempts} attempt(s)`;
  if (!response.ok)
    throw new Error(`Failed to fetch ${url}: ${details}`);
  if (contentType !== expectedType || /^\s*(?:<!doctype\s+html\b|<html\b)/i.test(content))
    throw new Error(`Unexpected response from ${url}: ${details} (expected ${expectedType})`);

  return { response, content };
}
