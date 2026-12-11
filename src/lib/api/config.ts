// Backend connection settings. The backend lives in a separate repository; point the
// frontend at it with VITE_API_BASE_URL (see .env.example). Nothing is assumed to be
// reachable when it is unset: every data view shows a "not connected" state instead.

const env = import.meta.env ?? ({} as ImportMetaEnv);

export const API_BASE_URL: string = String(env.VITE_API_BASE_URL ?? '').trim().replace(/\/+$/, '');
export const API_TIMEOUT_MS: number = Number(env.VITE_API_TIMEOUT_MS) || 20000;
export const isApiConfigured = API_BASE_URL.length > 0;
