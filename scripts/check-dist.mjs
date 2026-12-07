import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';

const root = resolve('dist');
const configuredBase = (process.env.SITE_BASE ?? '/').replace(/\/$/, '');
const htmlFiles = [];

function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (extname(path) === '.html') htmlFiles.push(path);
  }
}

function stripBase(pathname) {
  if (!configuredBase) return pathname;
  return pathname === configuredBase ? '/' : pathname.startsWith(`${configuredBase}/`) ? pathname.slice(configuredBase.length) : pathname;
}

function targetPath(pathname) {
  const stripped = stripBase(pathname);
  if (stripped.endsWith('/')) return join(root, stripped, 'index.html');
  const direct = join(root, stripped);
  if (existsSync(direct)) return direct;
  return join(root, stripped, 'index.html');
}

const errors = [];
walk(root);

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const refs = [...html.matchAll(/\b(?:href|src)="([^"]+)"/g)].map((match) => match[1]);
  for (const ref of refs) {
    // The isolated preview uses a client-side hash router and JS template links.
    // Keep checking its literal external/local resource paths; route behavior is tested in a browser.
    if (relative(root, file).replaceAll('\\', '/') === 'preview/index.html' && (ref.startsWith('#') || ref.includes('${'))) continue;
    if (/^(?:https?:|mailto:|tel:|data:)/.test(ref)) continue;
    const [rawPath, anchor] = ref.split('#');
    const currentUrl = `/${relative(root, file).replaceAll('\\', '/').replace(/index\.html$/, '')}`;
    const pathname = rawPath
      ? rawPath.startsWith('/')
        ? rawPath
        : new URL(rawPath, `https://local${currentUrl}`).pathname
      : currentUrl;
    const target = targetPath(pathname);
    if (!existsSync(target)) {
      errors.push(`${relative(root, file)}: отсутствует ${ref}`);
      continue;
    }
    if (anchor && extname(target) === '.html') {
      const targetHtml = readFileSync(target, 'utf8');
      if (!targetHtml.includes(`id="${anchor}"`)) errors.push(`${relative(root, file)}: отсутствует якорь ${ref}`);
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(`Проверено HTML-файлов: ${htmlFiles.length}. Локальные ссылки и ресурсы доступны.`);
