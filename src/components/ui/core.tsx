import { forwardRef, useId, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { headingCaseNode } from '../../lib/headingCase';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'soft';
type Size = 'sm' | 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary: 'bg-brand hover:bg-brand-strong text-white shadow-md shadow-brand/15',
  secondary: 'bg-surface hover:bg-subtle text-ink border border-line hover:border-line-strong',
  ghost: 'text-body hover:text-ink hover:bg-subtle',
  danger: 'bg-rose-600 hover:bg-rose-700 text-white',
  soft: 'bg-brand-soft text-brand-ink hover:bg-brand hover:text-white',
};
const sizes: Record<Size, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-[13px] gap-2',
  lg: 'h-12 px-6 text-sm gap-2',
};
export const buttonClass = (variant: Variant = 'primary', size: Size = 'md', extra?: string) =>
  cn('wt-btn inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed select-none', variants[variant], sizes[size], extra);

export const Spinner = ({ className }: { className?: string }) => (
  <span aria-hidden className={cn('inline-block w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin', className)} />
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size; loading?: boolean; icon?: ReactNode };
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ variant, size, loading, icon, className, children, disabled, type = 'button', ...rest }, ref) => (
  <button ref={ref} type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={buttonClass(variant, size, className)} {...rest}>
    {loading ? <Spinner /> : icon}
    {children}
  </button>
));
Button.displayName = 'Button';

export const ButtonLink = ({ to, variant, size, icon, className, children }: { to: string; variant?: Variant; size?: Size; icon?: ReactNode; className?: string; children: ReactNode }) =>
  /^(https?:|mailto:)/.test(to)
    ? <a href={to} className={buttonClass(variant, size, className)}>{icon}{children}</a>
    : <Link to={to} className={buttonClass(variant, size, className)}>{icon}{children}</Link>;

export const Card = ({ className, children, as: Tag = 'div', ...rest }: { className?: string; children: ReactNode; as?: 'div' | 'section' | 'article' } & Record<string, unknown>) => (
  <Tag className={cn('rounded-2xl bg-surface border border-line shadow-[0_2px_10px_rgba(15,23,42,0.04)]', className)} {...rest}>{children}</Tag>
);

export const CardHeader = ({ title, description, actions }: { title: ReactNode; description?: ReactNode; actions?: ReactNode }) => (
  <div className="flex flex-wrap items-start justify-between gap-3 px-5 pt-5 pb-3">
    <div className="min-w-0">
      <h2 className="text-sm font-bold text-ink">{headingCaseNode(title)}</h2>
      {description && <p className="text-xs text-muted mt-0.5">{description}</p>}
    </div>
    {actions && <div className="flex items-center gap-2">{actions}</div>}
  </div>
);

type Tone = 'neutral' | 'brand' | 'good' | 'warn' | 'bad' | 'info';
const tones: Record<Tone, string> = {
  neutral: 'bg-subtle text-body border-line',
  brand: 'bg-brand-soft text-brand-ink border-brand/25',
  good: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/30',
  warn: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/30',
  bad: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-400/30',
  info: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/30',
};
export const Badge = ({ tone = 'neutral', children, className }: { tone?: Tone; children: ReactNode; className?: string }) => (
  <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-semibold whitespace-nowrap', tones[tone], className)}>{children}</span>
);
export type { Tone };

const inputBase = 'w-full rounded-xl bg-subtle border border-line text-sm text-ink placeholder:text-muted transition focus:outline-none focus:border-brand focus:bg-surface focus:ring-4 focus:ring-brand/10 aria-[invalid=true]:border-rose-500/70 has-[[aria-invalid=true]]:border-rose-500/70 disabled:opacity-60';

export const Field = ({ label, hint, error, errorId, required, children, htmlFor }: { label: ReactNode; hint?: ReactNode; error?: ReactNode; errorId?: string; required?: boolean; children: ReactNode; htmlFor?: string }) => (
  <div className="space-y-1.5">
    <label htmlFor={htmlFor} className="block text-xs font-semibold text-ink">
      {label}{required && <span className="text-brand-ink ml-0.5" aria-hidden>*</span>}
    </label>
    {children}
    {error ? <p id={errorId} role="alert" className="text-xs text-rose-600 dark:text-rose-300">{error}</p> : hint ? <p className="text-xs text-muted">{hint}</p> : null}
  </div>
);

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { leading?: ReactNode }>(({ className, leading, ...rest }, ref) =>
  leading ? (
    <div className={cn('flex items-center gap-2 px-3', inputBase, 'focus-within:border-brand focus-within:bg-surface focus-within:ring-4 focus-within:ring-brand/10', className)}>
      <span className="text-muted shrink-0">{leading}</span>
      <input ref={ref} className="w-full min-w-0 h-10 bg-transparent focus:outline-none" {...rest} />
    </div>
  ) : <input ref={ref} className={cn(inputBase, 'h-10 px-3', className)} {...rest} />,
);
Input.displayName = 'Input';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, rows = 4, ...rest }, ref) => (
  <textarea ref={ref} rows={rows} className={cn(inputBase, 'px-3 py-2.5 resize-y', className)} {...rest} />
));
Textarea.displayName = 'Textarea';

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(({ className, children, ...rest }, ref) => (
  <select ref={ref} className={cn(inputBase, 'h-10 px-3 pr-8 appearance-none bg-[length:12px] bg-[right_12px_center] bg-no-repeat', className)}
    style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M3 4.5l3 3 3-3' fill='none' stroke='%2394A3B8' stroke-width='1.5'/%3E%3C/svg%3E\")" }}
    {...rest}>
    {children}
  </select>
));
Select.displayName = 'Select';

export const Switch = ({ checked, onChange, label, description, disabled, name }: { checked: boolean; onChange: (v: boolean) => void; label: ReactNode; description?: ReactNode; disabled?: boolean; name?: string }) => {
  const id = useId();
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <label htmlFor={id} className="text-sm font-semibold text-ink cursor-pointer">{label}</label>
        {description && <p className="text-xs text-muted mt-0.5">{description}</p>}
      </div>
      <button
        id={id} name={name} type="button" role="switch" aria-checked={checked} disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn('relative w-10 h-6 rounded-full shrink-0 transition-colors disabled:opacity-50', checked ? 'bg-brand' : 'bg-line-strong')}
      >
        <span className={cn('absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform', checked && 'translate-x-4')} />
      </button>
    </div>
  );
};

export const Checkbox = ({ checked, onChange, label, name }: { checked: boolean; onChange: (v: boolean) => void; label: ReactNode; name?: string }) => (
  <label className="flex items-center gap-2.5 text-sm text-body cursor-pointer select-none">
    <input type="checkbox" name={name} checked={checked} onChange={(e) => onChange(e.target.checked)} className="w-4 h-4 rounded accent-[var(--wt-brand)]" />
    {label}
  </label>
);

export const Skeleton = ({ className }: { className?: string }) => <div aria-hidden className={cn('wt-skeleton rounded-lg bg-line', className)} />;

export const Kbd = ({ children }: { children: ReactNode }) => (
  <kbd className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 text-[11px] font-mono font-semibold bg-surface rounded-md border border-line text-muted">{children}</kbd>
);

export const Avatar = ({ name, size = 32 }: { name: string; size?: number }) => {
  const initials = name.split(/[\s@.]+/).filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join('') || '?';
  return (
    <span style={{ width: size, height: size, fontSize: size * 0.38 }} className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-brand to-accent text-white font-bold shrink-0" aria-hidden>
      {initials}
    </span>
  );
};

export const Progress = ({ value, max = 100, label }: { value: number; max?: number; label?: string }) => (
  <div role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-label={label} className="h-1.5 rounded-full bg-line overflow-hidden">
    <div className="h-full rounded-full bg-brand transition-[width] duration-500" style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
  </div>
);
