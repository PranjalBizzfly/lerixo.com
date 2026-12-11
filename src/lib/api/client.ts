import { API_BASE_URL, API_TIMEOUT_MS } from './config';
import { getEndpoint } from './endpoints';

export type Params = Record<string, string | number | boolean | undefined | null>;

/** The request could not be sent because the backend is not connected or the contract is unknown. */
export class ApiUnavailableError extends Error {
  readonly key: string;
  readonly reason: 'no-base-url' | 'no-contract';
  constructor(key: string, reason: 'no-base-url' | 'no-contract') {
    super(reason === 'no-base-url'
      ? 'The backend is not connected (VITE_API_BASE_URL is not set).'
      : `No API contract is defined yet for "${key}".`);
    this.name = 'ApiUnavailableError';
    this.key = key;
    this.reason = reason;
  }
}

/** The backend answered with a non-2xx status, or the network request failed. */
export class ApiError extends Error {
  readonly status: number;
  readonly body: unknown;
  constructor(message: string, status: number, body?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
  }
}

/** Returns why an integration point cannot be called right now, or null if it can. */
export function unavailableReason(key: string): ApiUnavailableError | null {
  const ep = getEndpoint(key);
  if (!ep.path) return new ApiUnavailableError(key, 'no-contract');
  if (!API_BASE_URL) return new ApiUnavailableError(key, 'no-base-url');
  return null;
}

let authTokenProvider: (() => string | null) | null = null;
/** Optional: supply a bearer token (e.g. when the backend uses token auth instead of the session cookie). */
export function setAuthTokenProvider(fn: (() => string | null) | null) {
  authTokenProvider = fn;
}

function buildUrl(path: string, params: Params = {}, includeQuery: boolean) {
  const used = new Set<string>();
  const filled = path.replace(/:([A-Za-z_]\w*)/g, (_, name) => {
    used.add(name);
    const v = params[name];
    if (v === undefined || v === null || v === '') throw new ApiError(`Missing path parameter "${name}"`, 0);
    return encodeURIComponent(String(v));
  });
  const url = new URL(API_BASE_URL + filled);
  if (includeQuery) {
    for (const [k, v] of Object.entries(params)) {
      if (!used.has(k) && v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
    }
  }
  return url.toString();
}

export async function apiRequest<T = unknown>(
  key: string,
  opts: { params?: Params; body?: unknown; signal?: AbortSignal } = {},
): Promise<T> {
  const blocked = unavailableReason(key);
  if (blocked) throw blocked;
  const ep = getEndpoint(key);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new DOMException('Request timed out', 'TimeoutError')), API_TIMEOUT_MS);
  opts.signal?.addEventListener('abort', () => controller.abort(opts.signal?.reason), { once: true });

  const headers: Record<string, string> = { Accept: 'application/json' };
  if (opts.body !== undefined) headers['Content-Type'] = 'application/json';
  const token = authTokenProvider?.();
  if (token) headers.Authorization = `Bearer ${token}`;

  let res: Response;
  try {
    res = await fetch(buildUrl(ep.path!, opts.params, ep.method === 'GET' || ep.method === 'DELETE'), {
      method: ep.method,
      headers,
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
      credentials: 'include',
      signal: controller.signal,
    });
  } catch (err) {
    if ((err as Error)?.name === 'AbortError' && opts.signal?.aborted) throw err;
    const timedOut = controller.signal.aborted;
    throw new ApiError(timedOut ? 'The request timed out.' : 'Could not reach the backend. Check your connection.', 0);
  } finally {
    clearTimeout(timer);
  }

  const text = await res.text();
  let data: unknown = null;
  if (text) {
    try { data = JSON.parse(text); } catch { data = text; }
  }
  if (!res.ok) {
    const msg = (data && typeof data === 'object' && 'message' in data && typeof (data as { message: unknown }).message === 'string')
      ? (data as { message: string }).message
      : `Request failed (${res.status} ${res.statusText})`;
    throw new ApiError(msg, res.status, data);
  }
  return data as T;
}
