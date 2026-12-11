import { useCallback, useEffect, useRef, useState } from 'react';
import { apiRequest, unavailableReason, type ApiUnavailableError, type Params } from './client';
import { useSampleMode } from '../sample';

export type QueryState<T> =
  | { status: 'loading'; data?: undefined; error?: undefined; isSample: false }
  | { status: 'success'; data: T; error?: undefined; isSample: boolean }
  | { status: 'error'; data?: undefined; error: Error; isSample: false }
  | { status: 'unavailable'; data?: undefined; error: ApiUnavailableError; isSample: false };

export type QueryResult<T> = QueryState<T> & { reload: () => void; endpoint: string };

const stableKey = (params?: Params) =>
  params ? JSON.stringify(Object.keys(params).sort().map((k) => [k, params[k]])) : '';

/**
 * Load data for an integration point.
 * - Contract known + backend configured → real request.
 * - Otherwise → 'unavailable', or labelled sample data when sample preview is on.
 */
export function useApiQuery<T = unknown>(key: string, params?: Params, options: { enabled?: boolean } = {}): QueryResult<T> {
  const { enabled: sampleOn } = useSampleMode();
  const enabled = options.enabled ?? true;
  const pKey = stableKey(params);
  const [nonce, setNonce] = useState(0);
  const [state, setState] = useState<QueryState<T>>({ status: 'loading', isSample: false });
  const paramsRef = useRef(params);
  paramsRef.current = params;

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    const blocked = unavailableReason(key);
    const p = paramsRef.current;

    if (blocked && !sampleOn) {
      setState({ status: 'unavailable', error: blocked, isSample: false });
      return;
    }
    setState({ status: 'loading', isSample: false });

    if (blocked) {
      import('../../sample/data').then(({ getSample }) => {
        if (cancelled) return;
        const data = getSample(key, p);
        // A short delay keeps loading states visible and honest-looking in preview.
        setTimeout(() => {
          if (cancelled) return;
          if (data === undefined) setState({ status: 'unavailable', error: blocked, isSample: false });
          else setState({ status: 'success', data: data as T, isSample: true });
        }, 250);
      });
      return () => { cancelled = true; };
    }

    const ac = new AbortController();
    apiRequest<T>(key, { params: p, signal: ac.signal })
      .then((data) => { if (!cancelled) setState({ status: 'success', data, isSample: false }); })
      .catch((error: Error) => { if (!cancelled && error.name !== 'AbortError') setState({ status: 'error', error, isSample: false }); });
    return () => { cancelled = true; ac.abort(); };
  }, [key, pKey, sampleOn, nonce, enabled]);

  const reload = useCallback(() => setNonce((n) => n + 1), []);
  return { ...state, reload, endpoint: key };
}

export type MutationState<T> =
  | { status: 'idle'; data?: undefined; error?: undefined }
  | { status: 'pending'; data?: undefined; error?: undefined }
  | { status: 'success'; data: T; error?: undefined }
  | { status: 'error'; data?: undefined; error: Error };

/** Send a change to the backend. Never reports success unless the backend actually answered 2xx. */
export function useApiMutation<T = unknown>(key: string) {
  const [state, setState] = useState<MutationState<T>>({ status: 'idle' });
  const run = useCallback(async (body?: unknown, params?: Params): Promise<{ ok: boolean; data?: T; error?: Error }> => {
    const blocked = unavailableReason(key);
    if (blocked) {
      setState({ status: 'error', error: blocked });
      return { ok: false, error: blocked };
    }
    setState({ status: 'pending' });
    try {
      const data = await apiRequest<T>(key, { body, params });
      setState({ status: 'success', data });
      return { ok: true, data };
    } catch (e) {
      const error = e as Error;
      setState({ status: 'error', error });
      return { ok: false, error };
    }
  }, [key]);
  const reset = useCallback(() => setState({ status: 'idle' }), []);
  return { ...state, run, reset, endpoint: key };
}
