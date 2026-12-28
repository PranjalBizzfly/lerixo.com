import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Home, RefreshCw } from 'lucide-react';
import type { PageDef } from '../routes/types';
import { LerixoLogo } from '../components/brand';
import { Button, ButtonLink } from '../components/ui/core';
import { PageScene } from '../components/scene3d/PageScene';
import { useDocumentTitle } from '../components/ui/page';

const COPY: Record<number, { title: string; text: string }> = {
  404: { title: 'Page not found', text: 'The page you are looking for does not exist or has moved.' },
  403: { title: 'Access denied', text: 'Your role does not allow access to this page. Ask a company admin for access.' },
  500: { title: 'Something went wrong', text: 'An unexpected error occurred. Try again, and contact support if it keeps happening.' },
  503: { title: 'Scheduled maintenance', text: 'Lerixo is being updated. Please check back shortly.' },
  0: { title: 'You are offline', text: 'Check your internet connection. This page will work again once you are back online.' },
};

const SCENE_PATH: Record<number, string> = { 404: '*', 403: '/403', 500: '/500', 503: '/maintenance', 0: '/offline' };

export function ErrorScreen({ code, detail }: { code: number; detail?: string }) {
  const c = COPY[code] ?? COPY[500];
  const { pathname } = useLocation();
  const [online, setOnline] = useState(typeof navigator === 'undefined' ? true : navigator.onLine);
  useDocumentTitle(c.title);
  useEffect(() => {
    if (code !== 0) return;
    const up = () => setOnline(true), down = () => setOnline(false);
    window.addEventListener('online', up); window.addEventListener('offline', down);
    return () => { window.removeEventListener('online', up); window.removeEventListener('offline', down); };
  }, [code]);
  return (
    <main className="min-h-screen bg-canvas flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
      <div aria-hidden className="wt-hero-glow absolute inset-0 -z-10 opacity-60" />
      <Link to="/" className="mb-10"><LerixoLogo /></Link>
      <PageScene path={SCENE_PATH[code] ?? '/500'} className="mb-4 max-w-md" />
      {code > 0 && <div className="font-mono text-sm text-brand-ink font-semibold">Error {code}</div>}
      <h1 className="text-3xl sm:text-4xl font-extrabold text-ink mt-1">{c.title}</h1>
      <p className="text-body mt-3 max-w-md">{c.text}</p>
      {code === 404 && <p className="mt-2 font-mono text-xs text-muted break-all">{pathname}</p>}
      {detail && <p className="mt-2 font-mono text-xs text-muted max-w-lg break-words">{detail}</p>}
      {code === 0 && <p className="mt-2 text-xs font-mono text-muted">Status: {online ? 'online' : 'offline'}</p>}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button variant="secondary" onClick={() => window.history.back()} icon={<ArrowLeft className="w-4 h-4" />}>Go back</Button>
        {(code === 500 || code === 0 || code === 503) && <Button variant="secondary" onClick={() => window.location.reload()} icon={<RefreshCw className="w-4 h-4" />}>Retry</Button>}
        <ButtonLink to="/" icon={<Home className="w-4 h-4" />}>Home</ButtonLink>
        <ButtonLink to="/app" variant="soft">Dashboard</ButtonLink>
      </div>
    </main>
  );
}

export function ErrorPage({ def }: { def: PageDef }) {
  return <ErrorScreen code={(def.props as { code: number }).code} />;
}
