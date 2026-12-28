import { Link, Navigate } from 'react-router-dom';
import type { PageDef } from '../routes/types';

/** Old address that moved (registry `kind: 'redirect'`, props.to). Replaces the history entry on the client;
 *  the visible link covers server rendering and any case where the redirect does not run. */
export default function Redirect({ def }: { def: PageDef }) {
  const { to, label } = (def.props ?? {}) as { to: string; label?: string };
  return (
    <main className="min-h-screen grid place-items-center bg-canvas text-body p-6 text-center">
      <Navigate to={to} replace />
      <p className="text-sm">
        This page has moved. Continue to <Link to={to} className="text-brand-ink font-semibold underline underline-offset-4">{label ?? to}</Link>.
      </p>
    </main>
  );
}
