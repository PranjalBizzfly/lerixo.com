import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, ArrowLeft } from 'lucide-react';
import { WebsiteTesterLogo } from '../brand';
import { LoginShowcase } from '../auth/LoginShowcase';

const EXAMPLES = [
  { dot: 'critical-dot', title: 'DMARC policy missing', sub: 'Security · Email authentication', sev: 'CRITICAL' },
  { dot: 'major-dot', title: 'Largest Contentful Paint over 2.5 s', sub: 'Performance · Core Web Vitals', sev: 'MAJOR' },
  { dot: 'pass-dot', title: 'TLS 1.3 certificate valid', sub: 'Security · SSL / TLS', sev: 'PASS' },
];

/** Split-screen shell for sign-in, sign-up and onboarding (reuses the existing auth styles). */
export default function AuthLayout() {
  const isLogin = useLocation().pathname === '/login';
  return (
    <main className={isLogin ? 'auth-experience auth-login' : 'auth-experience'}>
      <section className="auth-left-panel">
        <div className="auth-topbar">
          <Link className="auth-brand" to="/" aria-label="Website Tester home"><WebsiteTesterLogo /></Link>
          <span className="auth-system-badge"><i /> 20 audit modules <span>·</span> 8 tools</span>
          <Link className="auth-back" to="/"><ArrowLeft size={15} /> Back to home</Link>
        </div>
        <Outlet />
        <div className="auth-left-footer">
          <span>© {new Date().getFullYear()} Website Tester</span>
          <span><Link to="/legal/privacy">Privacy</Link> · <Link to="/legal/terms">Terms</Link> · <Link to="/docs">Help</Link></span>
        </div>
      </section>
      {isLogin ? <LoginShowcase /> : <aside className="auth-showcase" aria-hidden>
        <div className="auth-showcase-grid" />
        <div className="auth-showcase-glow" />
        <div className="auth-showcase-head">
          <span className="auth-system-badge"><i /> 20 AUDIT ENGINES</span>
          <span className="auth-live-tag"><i /> EXAMPLE FINDINGS</span>
        </div>
        <div className="auth-orbit-scene">
          <motion.div className="auth-orbit-ring ring-a" animate={{ rotate: 360 }} transition={{ duration: 32, repeat: Infinity, ease: 'linear' }} />
          <motion.div className="auth-orbit-ring ring-b" animate={{ rotate: -360 }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }} />
          <motion.div className="auth-orbit-ring ring-c" animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }} />
          <div className="auth-engine-core"><div className="auth-core-glow" /><Activity size={25} /><b>20</b><span>ENGINES</span></div>
          {['SEO', 'A11Y', 'DNS', 'TLS', 'VITALS', 'PIXELS'].map((label, i) => (
            <motion.span key={label} className={`auth-orbit-node node-${i}`} animate={{ y: [0, -5, 0] }} transition={{ duration: 2.4 + i * 0.25, repeat: Infinity, ease: 'easeInOut' }}>{label}</motion.span>
          ))}
        </div>
        <div className="auth-telemetry">
          <div className="auth-telemetry-title"><span><i /> WHAT AN AUDIT FINDS</span><small>illustration</small></div>
          {EXAMPLES.map((r, i) => (
            <motion.div key={r.title} className="auth-telemetry-row" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.2 }}>
              <span className={`telemetry-dot ${r.dot}`} /><div><b>{r.title}</b><small>{r.sub}</small></div><em>{r.sev}</em>
            </motion.div>
          ))}
        </div>
        <div className="auth-showcase-caption"><span>Every site. Every signal.</span><b>One clear picture.</b></div>
      </aside>}
    </main>
  );
}
