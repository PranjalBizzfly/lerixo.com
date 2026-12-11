export const cn = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ');

/** Fill `:param` placeholders in a route pattern from an object. */
export const fillPath = (pattern: string, values: Record<string, unknown>) =>
  pattern.replace(/:([A-Za-z_]\w*)/g, (_, k) => encodeURIComponent(String(values[k] ?? '')));

export const titleCase = (s: string) =>
  s.replace(/[-_]/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/\b\w/g, (c) => c.toUpperCase());
