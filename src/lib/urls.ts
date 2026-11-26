export function withBase(path: string): string {
  if (/^(?:https?:|mailto:|tel:)/.test(path)) return path;

  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}` || '/';
}
