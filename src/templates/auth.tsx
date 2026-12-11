import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, Github, Globe, KeyRound, Lock, Mail, ShieldCheck, Users } from 'lucide-react';
import type { PageDef } from '../routes/types';
import { MODULES, SEVERITIES, SEVERITY_META } from '../content/catalog';
import { useApiMutation } from '../lib/api/hooks';
import { ApiUnavailableError } from '../lib/api/client';
import { useDocumentTitle } from '../components/ui/page';
import { isValidEmail, normaliseUrl, parseEmailList } from '../lib/validation';

// ------------------------------------------------------------------ building blocks (existing auth-* styles)
const AuthField = ({ label, icon, error, children, extra }: { label: string; icon: ReactNode; error?: string; children: ReactNode; extra?: ReactNode }) => (
  <label className="auth-field">{label}{extra}<div style={error ? { borderColor: '#f43f5e' } : undefined}>{icon}{children}</div>{error && <span role="alert" className="block mt-1.5 text-[11px] font-medium text-rose-500">{error}</span>}</label>
);

function Notice({ status, error, success }: { status: string; error?: Error; success?: ReactNode }) {
  if (status === 'success' && success) return <motion.div className="auth-notice" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} role="status">{success}</motion.div>;
  if (status !== 'error' || !error) return null;
  const text = error instanceof ApiUnavailableError
    ? <>Not sent: the authentication service is not connected yet (<code>{error.key}</code>). Nothing was submitted.</>
    : error.message;
  return <motion.div className="auth-notice" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} role="alert">{text}</motion.div>;
}

const Card = ({ eyebrow, title, subtitle, children }: { eyebrow: string; title: string; subtitle: ReactNode; children: ReactNode }) => {
  useDocumentTitle(title);
  return (
    <motion.div className="auth-card" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <div className="auth-heading-row"><div><div className="auth-eyebrow">{eyebrow}</div><h1>{title}</h1><p className="auth-subtitle">{subtitle}</p></div></div>
      {children}
      <div className="auth-cookie-note"><ShieldCheck size={16} /><span><b>First-party cookies only:</b> 1 session cookie, no tracking cookies.</span></div>
    </motion.div>
  );
};

const Submit = ({ busy, children }: { busy: boolean; children: ReactNode }) => (
  <button type="submit" className="auth-primary" disabled={busy} aria-busy={busy}>{busy ? <span className="auth-spinner" /> : <>{children} <ArrowRight size={17} /></>}</button>
);

const strengthOf = (p: string) => (p.length === 0 ? 0 : p.length < 8 ? 1 : p.length < 12 ? 2 : /[A-Z]/.test(p) && /\d/.test(p) && /[^A-Za-z0-9]/.test(p) ? 4 : 3);
const STRENGTH = ['Too weak', 'Getting there', 'Good', 'Strong', 'Very strong'];

function PasswordInput({ value, onChange, placeholder, autoComplete, invalid }: { value: string; onChange: (v: string) => void; placeholder: string; autoComplete: string; invalid?: boolean }) {
  const [show, setShow] = useState(false);
  return (
    <>
      <input type={show ? 'text' : 'password'} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} autoComplete={autoComplete} aria-invalid={invalid || undefined} />
      <button className="auth-eye" type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff size={16} /> : <Eye size={16} />}</button>
    </>
  );
}

function OAuthRow() {
  const oauth = useApiMutation<{ url?: string }>('auth.oauthStart');
  const [provider, setProvider] = useState('');
  const start = async (p: string) => { setProvider(p); const r = await oauth.run({ provider: p.toLowerCase() }); if (r.ok && r.data?.url) window.location.assign(r.data.url); };
  return (
    <>
      <div className="auth-oauth-row">
        <button type="button" onClick={() => start('Google')} disabled={oauth.status === 'pending'}>{oauth.status === 'pending' && provider === 'Google' ? <span className="auth-spinner" /> : <b className="google-g">G</b>} Continue with Google</button>
        <button type="button" onClick={() => start('GitHub')} disabled={oauth.status === 'pending'}>{oauth.status === 'pending' && provider === 'GitHub' ? <span className="auth-spinner" /> : <Github size={17} />} Continue with GitHub</button>
      </div>
      <Notice status={oauth.status} error={oauth.error} />
      <div className="auth-divider"><span>OR WORK EMAIL</span></div>
    </>
  );
}

// ------------------------------------------------------------------ screens
function Login() {
  const navigate = useNavigate();
  const m = useApiMutation<{ twoFactorRequired?: boolean }>('auth.login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!isValidEmail(email)) errs.email = 'Enter your work email.';
    if (!password) errs.password = 'Enter your password.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const r = await m.run({ email: email.trim(), password, remember });
    if (r.ok) navigate(r.data?.twoFactorRequired ? '/two-factor' : '/app');
  };
  return (
    <Card eyebrow="YOUR WEBSITES, IN GOOD HANDS" title="Welcome Back" subtitle="Sign in to monitor domains, run audits and triage issues.">
      <OAuthRow />
      <form onSubmit={submit} noValidate>
        <AuthField label="Work email" icon={<Mail size={16} />} error={errors.email}><input type="email" placeholder="you@company.com" value={email} onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors((p) => ({ ...p, email: '' })); }} autoComplete="email" aria-invalid={Boolean(errors.email) || undefined} /></AuthField>
        <AuthField label="Password" icon={<Lock size={16} />} error={errors.password} extra={<Link className="auth-forgot" to="/forgot-password">Forgot password?</Link>}><PasswordInput value={password} onChange={(p) => { setPassword(p); if (errors.password) setErrors((prev) => ({ ...prev, password: '' })); }} placeholder="Enter your password" autoComplete="current-password" invalid={Boolean(errors.password)} /></AuthField>
        <label className="auth-remember"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me <span>(first-party cookie only)</span></label>
        <Submit busy={m.status === 'pending'}>Sign in</Submit>
        <Notice status={m.status} error={m.error} />
      </form>
      <p className="auth-magic-note" style={{ marginTop: 16 }}>No account? <Link to="/signup" className="auth-forgot" style={{ float: 'none' }}>Create a workspace</Link> · <Link to="/magic-link" className="auth-forgot" style={{ float: 'none' }}>Email me a link</Link> · <Link to="/sso" className="auth-forgot" style={{ float: 'none' }}>SSO</Link></p>
    </Card>
  );
}

function Signup() {
  const navigate = useNavigate();
  const m = useApiMutation('auth.signup');
  const [v, setV] = useState({ name: '', email: '', company: '', password: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const strength = strengthOf(v.password);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setV({ ...v, [k]: e.target.value });
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: '' }));
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!v.name.trim()) errs.name = 'Enter your name.';
    if (!isValidEmail(v.email)) errs.email = 'Enter a valid work email.';
    if (!v.company.trim()) errs.company = 'Enter your company or agency name.';
    if (strength < 2) errs.password = 'Use at least 8 characters.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const r = await m.run({ ...v, name: v.name.trim(), email: v.email.trim(), company: v.company.trim() });
    if (r.ok) navigate(`/verify-email?email=${encodeURIComponent(v.email.trim())}`);
  };
  return (
    <Card eyebrow="SET UP YOUR WORKSPACE" title="Create Your Workspace" subtitle="Free plan: 1 project, 10 audits a month and all 8 tools.">
      <OAuthRow />
      <form onSubmit={submit} noValidate>
        <AuthField label="Full name" icon={<Users size={16} />} error={errors.name}><input placeholder="Your name" value={v.name} onChange={set('name')} autoComplete="name" aria-invalid={Boolean(errors.name) || undefined} /></AuthField>
        <AuthField label="Work email" icon={<Mail size={16} />} error={errors.email}><input type="email" placeholder="you@company.com" value={v.email} onChange={set('email')} autoComplete="email" aria-invalid={Boolean(errors.email) || undefined} /></AuthField>
        <AuthField label="Company or agency name" icon={<Globe size={16} />} error={errors.company}><input placeholder="Company name" value={v.company} onChange={set('company')} autoComplete="organization" aria-invalid={Boolean(errors.company) || undefined} /></AuthField>
        <AuthField label="Password" icon={<Lock size={16} />} error={errors.password}><PasswordInput value={v.password} onChange={(p) => { setV({ ...v, password: p }); if (errors.password) setErrors((prev) => ({ ...prev, password: '' })); }} placeholder="Create a strong password" autoComplete="new-password" invalid={Boolean(errors.password)} /></AuthField>
        <div className="password-meter" aria-live="polite"><div>{[1, 2, 3, 4].map((n) => <i key={n} className={n <= strength ? 'filled' : ''} />)}</div><span>{STRENGTH[strength]}</span></div>
        <Submit busy={m.status === 'pending'}>Create workspace</Submit>
        <Notice status={m.status} error={m.error} />
      </form>
      <p className="auth-magic-note" style={{ marginTop: 16 }}>Already have an account? <Link to="/login" className="auth-forgot" style={{ float: 'none' }}>Sign in</Link>. By continuing you agree to the <Link to="/legal/terms" className="auth-forgot" style={{ float: 'none' }}>Terms</Link>.</p>
    </Card>
  );
}

function EmailOnly({ eyebrow, title, subtitle, endpoint, submit, success, redirectKey }: { eyebrow: string; title: string; subtitle: string; endpoint: string; submit: string; success: (email: string) => ReactNode; redirectKey?: string }) {
  const m = useApiMutation<{ url?: string }>(endpoint);
  const [email, setEmail] = useState('');
  const [err, setErr] = useState('');
  const go = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) { setErr('Enter a valid work email.'); return; }
    setErr('');
    const r = await m.run({ email: email.trim() });
    if (r.ok && redirectKey && r.data?.url) window.location.assign(r.data.url);
  };
  return (
    <Card eyebrow={eyebrow} title={title} subtitle={subtitle}>
      <form onSubmit={go} noValidate>
        <AuthField label="Work email" icon={<Mail size={16} />} error={err}><input type="email" placeholder="you@company.com" value={email} onChange={(e) => { setEmail(e.target.value); if (err) setErr(''); }} autoComplete="email" aria-invalid={Boolean(err) || undefined} /></AuthField>
        <div style={{ height: 14 }} />
        <Submit busy={m.status === 'pending'}>{submit}</Submit>
        <Notice status={m.status} error={m.error} success={success(email)} />
      </form>
      <Link to="/login" className="auth-back-dashboard" style={{ display: 'block', textAlign: 'center' }}>← Back to sign in</Link>
    </Card>
  );
}

function ResetPassword() {
  const [sp] = useSearchParams();
  const token = sp.get('token') ?? '';
  const m = useApiMutation('auth.resetPassword');
  const [p1, setP1] = useState('');
  const [p2, setP2] = useState('');
  const [errors, setErrors] = useState<{ p1?: string; p2?: string }>({});
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: { p1?: string; p2?: string } = {};
    if (strengthOf(p1) < 2) errs.p1 = 'Use at least 8 characters.';
    if (!p2) errs.p2 = 'Repeat your new password.';
    else if (p1 !== p2) errs.p2 = 'Passwords do not match.';
    setErrors(errs);
    if (Object.keys(errs).length || !token) return;
    m.run({ token, password: p1 });
  };
  return (
    <Card eyebrow="ACCOUNT RECOVERY" title="Choose a New Password" subtitle="Your reset link signs you in once you set a new password.">
      {!token && <div className="auth-notice" role="alert">This page needs the reset link from your email. <Link to="/forgot-password">Request a new link</Link>.</div>}
      <form onSubmit={submit} noValidate>
        <AuthField label="New password" icon={<Lock size={16} />} error={errors.p1}><PasswordInput value={p1} onChange={(v) => { setP1(v); if (errors.p1) setErrors((p) => ({ ...p, p1: '' })); }} placeholder="New password" autoComplete="new-password" invalid={Boolean(errors.p1)} /></AuthField>
        <AuthField label="Confirm new password" icon={<Lock size={16} />} error={errors.p2}><PasswordInput value={p2} onChange={(v) => { setP2(v); if (errors.p2) setErrors((p) => ({ ...p, p2: '' })); }} placeholder="Repeat password" autoComplete="new-password" invalid={Boolean(errors.p2)} /></AuthField>
        <div style={{ height: 14 }} />
        <Submit busy={m.status === 'pending'}>Save password</Submit>
        <Notice status={m.status} error={m.error} success={<>Password updated. <Link to="/login">Sign in</Link>.</>} />
      </form>
    </Card>
  );
}

function VerifyEmail() {
  const [sp] = useSearchParams();
  const token = sp.get('token');
  const verify = useApiMutation('auth.verifyEmail');
  const resend = useApiMutation('auth.resendVerification');
  const started = useRef(false);
  useEffect(() => { if (token && !started.current) { started.current = true; verify.run({ token }); } }, [token, verify]);
  const email = sp.get('email') ?? '';
  return (
    <Card eyebrow="ONE MORE STEP" title="Verify Your Email" subtitle={token ? 'Confirming your email address…' : <>We sent a verification link{email ? <> to <b>{email}</b></> : ''}. Open it to activate your workspace.</>}>
      {token ? (
        <>
          {verify.status === 'pending' && <div className="auth-notice" role="status"><span className="auth-spinner" style={{ borderTopColor: 'currentColor' }} /> Verifying…</div>}
          <Notice status={verify.status} error={verify.error} success={<>Email verified. <Link to="/onboarding/company">Continue setup →</Link></>} />
        </>
      ) : (
        <>
          <button type="button" className="auth-detect-button" disabled={!email || resend.status === 'pending'} onClick={() => resend.run({ email })}>{resend.status === 'pending' ? <span className="auth-spinner" /> : <><Mail size={16} /> Resend verification email</>}</button>
          <Notice status={resend.status} error={resend.error} success="A new verification email is on its way." />
        </>
      )}
    </Card>
  );
}

function TwoFactor() {
  const navigate = useNavigate();
  const m = useApiMutation('auth.twoFactor');
  const [code, setCode] = useState('');
  const [err, setErr] = useState('');
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(code)) { setErr('Enter all 6 digits from your authenticator app.'); return; }
    setErr('');
    const r = await m.run({ code });
    if (r.ok) navigate('/app');
  };
  return (
    <Card eyebrow="TWO-FACTOR AUTHENTICATION" title="Two-Factor Verification" subtitle="Enter the 6-digit code from your authenticator app.">
      <form onSubmit={submit} noValidate>
        <AuthField label="Verification code" icon={<KeyRound size={16} />} error={err || (code && !/^\d{6}$/.test(code) ? 'Enter all 6 digits.' : undefined)}>
          <input inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="123456" value={code} onChange={(e) => { setCode(e.target.value.replace(/\D/g, '')); if (err) setErr(''); }} aria-invalid={Boolean(err) || undefined} style={{ letterSpacing: 6, fontFamily: 'JetBrains Mono, monospace' }} />
        </AuthField>
        <div style={{ height: 14 }} />
        <Submit busy={m.status === 'pending'}>Verify</Submit>
        <Notice status={m.status} error={m.error} />
      </form>
    </Card>
  );
}

function AcceptInvite() {
  const navigate = useNavigate();
  const [sp] = useSearchParams();
  const token = sp.get('token') ?? '';
  const m = useApiMutation('auth.acceptInvite');
  return (
    <Card eyebrow="TEAM INVITATION" title="Accept Invitation" subtitle="You were invited to join a company workspace on Website Tester.">
      {!token && <div className="auth-notice" role="alert">This page needs the invitation link from your email.</div>}
      <button type="button" className="auth-primary" disabled={!token || m.status === 'pending'} onClick={async () => { const r = await m.run({ token }); if (r.ok) navigate('/app'); }}>{m.status === 'pending' ? <span className="auth-spinner" /> : <>Accept and continue <ArrowRight size={17} /></>}</button>
      <Notice status={m.status} error={m.error} />
      <p className="auth-magic-note" style={{ marginTop: 16 }}>Need an account first? <Link to="/signup" className="auth-forgot" style={{ float: 'none' }}>Create one</Link> with the invited email address.</p>
    </Card>
  );
}

export function AuthScreen({ def }: { def: PageDef }) {
  switch ((def.props as { screen: string }).screen) {
    case 'login': return <Login />;
    case 'signup': return <Signup />;
    case 'forgot': return <EmailOnly eyebrow="ACCOUNT RECOVERY" title="Reset Your Password" subtitle="Enter your work email and we will send a reset link." endpoint="auth.forgotPassword" submit="Send reset link" success={(e) => <>If an account exists for {e}, a reset link is on its way.</>} />;
    case 'reset': return <ResetPassword />;
    case 'verify': return <VerifyEmail />;
    case 'magic': return <EmailOnly eyebrow="PASSWORDLESS ACCESS" title="Sign In with a Link" subtitle="We will email you a one-time sign-in link. No password needed." endpoint="auth.magicLink" submit="Email me a sign-in link" success={(e) => <>Check {e} for your sign-in link.</>} />;
    case 'sso': return <EmailOnly eyebrow="SINGLE SIGN-ON" title="Single Sign-On" subtitle="Enter your work email and we will send you to your company’s identity provider." endpoint="auth.sso" submit="Continue with SSO" redirectKey="url" success={() => 'Redirecting to your identity provider…'} />;
    case 'twoFactor': return <TwoFactor />;
    case 'invite': return <AcceptInvite />;
    default: return null;
  }
}

// ------------------------------------------------------------------ onboarding
type Detected = Record<string, unknown>;
export function Onboarding({ def }: { def: PageDef }) {
  const { step, index, steps } = def.props as { step: string; index: number; steps: string[][] };
  const navigate = useNavigate();
  const next = steps[index + 1]?.[0];
  const endpoint = { company: 'onboarding.company', website: 'projects.create', modules: 'onboarding.modules', team: 'onboarding.team', alerts: 'onboarding.alerts', complete: 'onboarding.complete' }[step]!;
  const m = useApiMutation(endpoint);
  const detect = useApiMutation<Detected>('onboarding.detect');
  const [v, setV] = useState<Record<string, string>>({ role: 'Member', minSeverity: 'critical', digest: 'Daily' });
  const [mods, setMods] = useState<string[]>(MODULES.filter((x) => x.defaultEnabled).map((x) => x.slug));
  const [err, setErr] = useState('');
  useDocumentTitle(`${def.title} · Setup`);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (step === 'company' && !v.company?.trim()) { setErr('Enter your company name.'); return; }
    if (step === 'website' && !normaliseUrl(v.url ?? '')) { setErr('Enter a valid website URL, e.g. https://yourcompany.com'); return; }
    if (step === 'modules' && mods.length === 0) { setErr('Choose at least one audit module.'); return; }
    if (step === 'team') {
      const { emails, invalid } = parseEmailList(v.emails ?? '');
      if (invalid.length) { setErr(`Invalid email address: ${invalid[0]}`); return; }
      if (emails.length === 0) { setErr('Enter at least one teammate email address, or choose "Skip this step".'); return; }
    }
    setErr('');
    const normalisedUrl = step === 'website' ? normaliseUrl(v.url ?? '') : undefined;
    const body = step === 'modules' ? { modules: mods } : step === 'website' ? { url: normalisedUrl } : v;
    const r = await m.run(body);
    if (r.ok) navigate(next ? `/onboarding/${next}` : '/app');
  };

  return (
    <motion.div className="auth-card" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
      <ol className="flex gap-1.5 mb-6" aria-label="Setup progress">
        {steps.map(([s, label], i) => <li key={s} title={label} aria-current={i === index ? 'step' : undefined} className={`h-1.5 flex-1 rounded-full ${i <= index ? 'bg-brand' : 'bg-line'}`}><span className="sr-only">{label}{i < index ? ' (done)' : ''}</span></li>)}
      </ol>
      <div className="auth-eyebrow">STEP {index + 1} OF {steps.length}</div>
      <h1>{def.title}</h1>
      <p className="auth-subtitle">{{
        company: 'Tell us about the company this workspace is for.',
        website: 'Add the first website to audit. We can detect its stack and brand colours.',
        modules: 'Choose the audit modules to run by default. You can change this any time.',
        team: 'Invite teammates now, or skip and do it later from Team.',
        alerts: 'Choose when we email you. Lower severities go into a digest.',
        complete: 'Your workspace is ready. Open the dashboard to run your first audit.',
      }[step]}</p>
      <form onSubmit={submit} noValidate style={{ marginTop: 18 }}>
        {step === 'company' && <>
          <AuthField label="Company or agency name" icon={<Globe size={16} />} error={err || undefined}><input value={v.company ?? ''} onChange={(e) => { setV({ ...v, company: e.target.value }); if (err) setErr(''); }} placeholder="Company name" aria-invalid={Boolean(err) || undefined} /></AuthField>
          <AuthField label="Your role" icon={<Users size={16} />}><input value={v.jobTitle ?? ''} onChange={(e) => setV({ ...v, jobTitle: e.target.value })} placeholder="e.g. Head of Marketing" /></AuthField>
        </>}
        {step === 'website' && <>
          <AuthField label="Primary website URL" icon={<Globe size={16} />} error={err || undefined}><input value={v.url ?? ''} onChange={(e) => { setV({ ...v, url: e.target.value }); if (err) setErr(''); }} placeholder="https://yourcompany.com" inputMode="url" aria-invalid={Boolean(err) || undefined} /></AuthField>
          <button type="button" className="auth-detect-button" disabled={detect.status === 'pending'} onClick={() => { const target = normaliseUrl(v.url ?? ''); if (!target) { setErr('Enter a valid website URL before detecting.'); return; } setErr(''); detect.run({ url: target }); }}>{detect.status === 'pending' ? <><span className="auth-spinner" /> Detecting…</> : <>Detect stack & brand</>}</button>
          {detect.status === 'success' && detect.data && <div className="auth-detected"><b><Check size={15} /> Detected</b>{Object.entries(detect.data).filter(([, x]) => typeof x !== 'object').map(([k, x]) => <span key={k}>{k} <strong>{String(x)}</strong></span>)}</div>}
          <Notice status={detect.status} error={detect.error} />
        </>}
        {step === 'modules' && <>
          <div className="grid grid-cols-2 gap-1.5 max-h-72 overflow-y-auto pr-1">
            {MODULES.map((x) => (
              <label key={x.slug} className="auth-remember" style={{ margin: 0 }}><input type="checkbox" checked={mods.includes(x.slug)} onChange={(e) => { setMods(e.target.checked ? [...mods, x.slug] : mods.filter((s) => s !== x.slug)); if (err) setErr(''); }} /> {x.name}</label>
            ))}
          </div>
          {err && <div className="auth-notice" role="alert" style={{ marginTop: 10 }}>{err}</div>}
        </>}
        {step === 'team' && <>
          <AuthField label="Email addresses" icon={<Mail size={16} />} error={err || undefined}><input value={v.emails ?? ''} onChange={(e) => { setV({ ...v, emails: e.target.value }); if (err) setErr(''); }} placeholder="one@company.com, two@company.com" aria-invalid={Boolean(err) || undefined} /></AuthField>
          <label className="auth-field">Role<div><Users size={16} /><select value={v.role} onChange={(e) => setV({ ...v, role: e.target.value })} className="w-full bg-transparent text-xs text-ink focus:outline-none">{['Admin', 'Member', 'Viewer'].map((r) => <option key={r}>{r}</option>)}</select></div></label>
        </>}
        {step === 'alerts' && <>
          <label className="auth-field">Email me immediately for<div><ShieldCheck size={16} /><select value={v.minSeverity} onChange={(e) => setV({ ...v, minSeverity: e.target.value })} className="w-full bg-transparent text-xs text-ink focus:outline-none">{SEVERITIES.map((s) => <option key={s} value={s}>{SEVERITY_META[s].label} and above</option>)}</select></div></label>
          <label className="auth-field">Digest for everything else<div><Mail size={16} /><select value={v.digest} onChange={(e) => setV({ ...v, digest: e.target.value })} className="w-full bg-transparent text-xs text-ink focus:outline-none">{['Daily', 'Weekly', 'Off'].map((s) => <option key={s}>{s}</option>)}</select></div></label>
        </>}
        {err && !['company', 'website', 'modules', 'team'].includes(step) && <div className="auth-notice" role="alert">{err}</div>}
        <div className="auth-step-actions">
          {index > 0 && <Link className="auth-secondary" to={`/onboarding/${steps[index - 1][0]}`}><ArrowLeft size={15} /> Back</Link>}
          <Submit busy={m.status === 'pending'}>{step === 'complete' ? 'Open dashboard' : 'Continue'}</Submit>
        </div>
        <Notice status={m.status} error={m.error} />
        {next && step !== 'company' && <Link to={`/onboarding/${next}`} className="auth-back-dashboard" style={{ display: 'block', textAlign: 'center' }}>Skip this step</Link>}
      </form>
    </motion.div>
  );
}
