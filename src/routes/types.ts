import type { Column, Filter } from '../components/ui/data';

export type Layout = 'home' | 'marketing' | 'auth' | 'docs' | 'app' | 'bare';

export type FieldDef = {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'url' | 'password' | 'number' | 'textarea' | 'select' | 'switch' | 'color' | 'checkboxes' | 'time';
  options?: string[];
  placeholder?: string;
  hint?: string;
  required?: boolean;
  defaultValue?: string | number | boolean | string[];
  description?: string;
};

export type FormSection = { title: string; description?: string; fields: FieldDef[] };

export type ActionLink = { label: string; to: string; variant?: 'primary' | 'secondary' };

/** A create-in-modal action on a list page. */
export type CreateAction = { label: string; endpoint: string; fields: FieldDef[]; successText: string; note?: string };

export type ListProps = {
  endpoint: string;
  columns: Column[];
  rowTo?: string;
  filters?: Filter[];
  params?: Record<string, string>;
  create?: CreateAction;
  emptyTitle?: string;
  emptyText?: string;
};

export type DetailProps = {
  endpoint: string;
  fields: { key: string; label: string; kind?: Column['kind'] }[];
  chartKey?: string;
  chartLabel?: string;
  mutations?: { label: string; endpoint: string; danger?: boolean; confirm?: string }[];
};

export type FormProps = {
  endpoint: string;
  prefill?: string;
  params?: Record<string, string>;
  sections: FormSection[];
  submitLabel: string;
  successText: string;
  note?: string;
};

export type PageDef = {
  path: string;
  title: string;
  layout: Layout;
  kind: string;
  description?: string;
  /** Pages sharing a tab group render a common tab bar (e.g. every project tab). */
  tabs?: string;
  /** Docs sidebar group / app section label. */
  group?: string;
  actions?: ActionLink[];
  props?: Record<string, unknown>;
};
