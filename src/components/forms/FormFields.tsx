import { useCallback, useState } from 'react';
import type { FieldDef } from '../../routes/types';
import { Checkbox, Field, Input, Select, Switch, Textarea } from '../ui/core';
import { isValidDomain, isValidEmail, isValidHexColor, normaliseUrl, parseEmailList } from '../../lib/validation';

export type Values = Record<string, unknown>;

export const initialValues = (fields: FieldDef[], prefill?: Record<string, unknown> | null): Values =>
  Object.fromEntries(fields.map((f) => {
    const p = prefill?.[f.name];
    if (p !== undefined && p !== null) return [f.name, p];
    if (f.defaultValue !== undefined) return [f.name, f.defaultValue];
    if (f.type === 'switch') return [f.name, false];
    if (f.type === 'checkboxes') return [f.name, []];
    if (f.type === 'select') return [f.name, f.options?.[0] ?? ''];
    return [f.name, ''];
  }));

const EMAIL_LIST_FIELDS = new Set(['emails', 'emailRecipients', 'recipients']);
const URL_LIST_FIELDS = new Set(['startUrls', 'socials']);

export function validate(fields: FieldDef[], values: Values): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const f of fields) {
    const v = values[f.name];
    const str = typeof v === 'string' ? v.trim() : String(v ?? '').trim();
    const empty = v === undefined || v === null || (Array.isArray(v) ? v.length === 0 : str === '');
    if (f.required && empty) { errors[f.name] = `${f.label} is required.`; continue; }
    if (f.name === 'domain' && Boolean(values.enabled) && empty) { errors[f.name] = 'Enter the company email domain when SSO is required.'; continue; }
    if (empty) continue;

    if (f.type === 'email' && !isValidEmail(str)) errors[f.name] = 'Enter a valid email address.';
    if (f.type === 'url' && !normaliseUrl(str)) errors[f.name] = 'Enter a valid URL, e.g. https://example.com';
    if (f.type === 'number') {
      const n = Number(str);
      if (!Number.isFinite(n)) errors[f.name] = 'Enter a valid number.';
      else if (f.name === 'maxPages' && (!Number.isInteger(n) || n < 1)) errors[f.name] = 'Enter a whole number of pages, 1 or more.';
    }
    if (f.type === 'color' && !isValidHexColor(str)) errors[f.name] = 'Enter a valid hex colour, e.g. #10B981.';
    if (f.type === 'password') {
      const raw = String(v ?? '');
      if (f.name === 'next' && raw.length < 12) errors[f.name] = 'Use at least 12 characters.';
      else if (f.name === 'confirm' && values.next !== undefined && raw !== String(values.next ?? '')) errors[f.name] = 'Passwords do not match.';
    }
    if (EMAIL_LIST_FIELDS.has(f.name)) {
      const { invalid } = parseEmailList(String(v ?? ''));
      if (invalid.length) errors[f.name] = `Invalid email address: ${invalid[0]}`;
    }
    if (URL_LIST_FIELDS.has(f.name)) {
      const bad = String(v ?? '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean).find((l) => !normaliseUrl(l));
      if (bad) errors[f.name] = `Enter a valid URL on each line (problem with "${bad}").`;
    }
    if (f.name === 'domain' && !isValidDomain(str)) errors[f.name] = 'Enter a valid domain, e.g. company.com';
    if (f.name === 'regex') {
      for (const line of String(v ?? '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean)) {
        const m = line.match(/^\/(.+)\/([dgimsuvy]*)$/);
        try { new RegExp(m ? m[1] : line, m ? m[2] : undefined); }
        catch { errors[f.name] = `Invalid regex: ${line}`; break; }
      }
    }
  }
  return errors;
}

/** Controlled form state + validation for a list of field definitions. */
export function useFormState(fields: FieldDef[], prefill?: Record<string, unknown> | null) {
  const [values, setValues] = useState<Values>(() => initialValues(fields, prefill));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = useCallback((name: string, v: unknown) => {
    setValues((all) => ({ ...all, [name]: v }));
    setErrors((e) => (e[name] || (name === 'next' && e.confirm) || (name === 'enabled' && e.domain)
      ? { ...e, [name]: '', ...(name === 'next' ? { confirm: '' } : {}), ...(name === 'enabled' ? { domain: '' } : {}) }
      : e));
  }, []);
  const check = () => { const e = validate(fields, values); setErrors(e); return Object.values(e).every((x) => !x); };
  const reset = (p?: Record<string, unknown> | null) => { setValues(initialValues(fields, p)); setErrors({}); };
  return { values, errors, set, check, reset };
}

export function FormFields({ fields, values, errors, set, idPrefix, reveal }: {
  fields: FieldDef[]; values: Values; errors: Record<string, string>; set: (name: string, v: unknown) => void; idPrefix: string;
  /** Stagger the fields in with the global scroll reveal (public marketing forms). */
  reveal?: boolean;
}) {
  return (
    <div className="space-y-4" data-reveal-stagger={reveal ? 'up' : undefined}>
      {fields.map((f) => {
        const id = `${idPrefix}-${f.name}`;
        const v = values[f.name];
        if (f.type === 'switch') {
          return <Switch key={f.name} name={f.name} label={f.label} description={f.description ?? f.hint} checked={Boolean(v)} onChange={(x) => set(f.name, x)} />;
        }
        if (f.type === 'checkboxes') {
          const arr = Array.isArray(v) ? (v as string[]) : [];
          return (
            <fieldset key={f.name} className="space-y-2">
              <legend className="text-xs font-semibold text-ink mb-1">{f.label}</legend>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {f.options?.map((o) => <Checkbox key={o} label={o} checked={arr.includes(o)} onChange={(c) => set(f.name, c ? [...arr, o] : arr.filter((x) => x !== o))} />)}
              </div>
              {errors[f.name] && <p role="alert" className="text-xs text-rose-600 dark:text-rose-300">{errors[f.name]}</p>}
            </fieldset>
          );
        }
        const errId = `${id}-err`;
        const common = { id, name: f.name, 'aria-invalid': Boolean(errors[f.name]) || undefined, 'aria-describedby': errors[f.name] ? errId : undefined };
        return (
          <Field key={f.name} label={f.label} hint={f.hint} error={errors[f.name]} errorId={errId} required={f.required} htmlFor={id}>
            {f.type === 'textarea' ? <Textarea {...common} value={String(v ?? '')} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} />
              : f.type === 'select' ? <Select {...common} value={String(v ?? '')} onChange={(e) => set(f.name, e.target.value)}>{f.options?.map((o) => <option key={o}>{o}</option>)}</Select>
              : f.type === 'color' ? (
                <div className="flex items-center gap-2">
                  <input type="color" aria-label={`${f.label} picker`} value={String(v || '#000000')} onChange={(e) => set(f.name, e.target.value)} className="w-10 h-10 rounded-lg border border-line bg-subtle cursor-pointer" />
                  <Input {...common} value={String(v ?? '')} onChange={(e) => set(f.name, e.target.value)} className="font-mono" />
                </div>
              )
              : <Input {...common} type={f.type === 'url' ? 'url' : f.type ?? 'text'} value={String(v ?? '')} placeholder={f.placeholder}
                  autoComplete={f.type === 'password' ? (f.name === 'current' ? 'current-password' : 'new-password') : f.type === 'email' ? 'email' : undefined}
                  onChange={(e) => set(f.name, e.target.value)} />}
          </Field>
        );
      })}
    </div>
  );
}
