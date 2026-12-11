import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

// "Sample data preview" lets reviewers see populated layouts while the backend is not
// connected. It is opt-in, persisted per browser, clearly labelled in the UI, and only
// ever applies to integration points that cannot be called. Mutations are never faked.

const KEY = 'wt-sample-preview';

type SampleMode = { enabled: boolean; setEnabled: (v: boolean) => void };
const SampleContext = createContext<SampleMode>({ enabled: false, setEnabled: () => {} });

const readInitial = () => {
  try { return typeof localStorage !== 'undefined' && localStorage.getItem(KEY) === '1'; } catch { return false; }
};

export function SampleModeProvider({ children }: { children: ReactNode }) {
  const [enabled, setState] = useState(readInitial);
  const setEnabled = useCallback((v: boolean) => {
    setState(v);
    try { localStorage.setItem(KEY, v ? '1' : '0'); } catch { /* storage unavailable */ }
  }, []);
  const value = useMemo(() => ({ enabled, setEnabled }), [enabled, setEnabled]);
  return <SampleContext.Provider value={value}>{children}</SampleContext.Provider>;
}

export const useSampleMode = () => useContext(SampleContext);
