#!/usr/bin/env node
// Boundary guard for azib-contracts. The package must stay copyable and pure:
//   - only RELATIVE imports that resolve inside src/
//   - the ONLY allowed external packages are `zod` (schemas) and `vitest` (tests)
//   - react / react-native / expo* / @supabase/* / any '@/' alias / absolute
//     paths / escaping src are all rejected.
// Tests are checked too — a test may not smuggle React into a pure package.
// Pure helpers are exported so the guard itself is unit-tested.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SRC = 'src';
const ALLOWED_EXTERNAL = new Set(['zod', 'vitest']);
const SKIP_DIRS = new Set(['node_modules', 'dist', 'coverage', '.git']);

export function normalizePath(p) {
  return String(p).replace(/\\/g, '/');
}

export function isInsideSrc(p) {
  const n = normalizePath(p);
  return n === SRC || n.startsWith(`${SRC}/`);
}

const PATTERNS = [
  /\bfrom\s*(['"])([^'"\n]+)\1/g,
  /\bimport\s*(['"])([^'"\n]+)\1/g,
  /\bimport\(\s*(['"])([^'"\n]+)\1\s*\)/g,
  /\brequire\(\s*(['"])([^'"\n]+)\1\s*\)/g,
];

export function extractSpecifiers(source) {
  const found = new Set();
  for (const re of PATTERNS) {
    re.lastIndex = 0;
    let m = re.exec(source);
    while (m !== null) {
      const spec = m[2];
      if (typeof spec === 'string' && spec.length > 0) found.add(spec);
      m = re.exec(source);
    }
  }
  return [...found];
}

export function resolveRelative(fromFile, specifier) {
  const parts = normalizePath(fromFile).split('/').slice(0, -1);
  for (const seg of specifier.split('/')) {
    if (seg === '' || seg === '.') continue;
    if (seg === '..') parts.pop();
    else parts.push(seg);
  }
  return parts.join('/');
}

export function classifySpecifier(specifier, fromFile) {
  if (specifier.startsWith('@/')) return { specifier, reason: 'alias-import' };
  if (specifier.startsWith('/')) return { specifier, reason: 'absolute-import' };
  if (!specifier.startsWith('.')) {
    if (ALLOWED_EXTERNAL.has(specifier)) return null;
    return { specifier, reason: 'external-package' };
  }
  const resolved = resolveRelative(fromFile, specifier);
  if (!isInsideSrc(resolved)) return { specifier, reason: 'outside-src', resolved };
  return null;
}

export function checkSource(source, filePath) {
  if (!isInsideSrc(filePath)) return [];
  const out = [];
  for (const spec of extractSpecifiers(source)) {
    const problem = classifySpecifier(spec, filePath);
    if (problem) out.push({ file: normalizePath(filePath), ...problem });
  }
  return out;
}

export function checkFiles(files) {
  return files.flatMap((f) => checkSource(f.source, f.path));
}

function walk(dir, acc) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, acc);
    else if (/\.[cm]?ts$/.test(name)) acc.push({ path: full, source: readFileSync(full, 'utf8') });
  }
  return acc;
}

function main() {
  const files = walk(SRC, []);
  const violations = checkFiles(files);
  if (violations.length > 0) {
    for (const v of violations) {
      console.error(`[contracts-boundary] ${v.file}: ${v.reason} -> ${v.specifier}`);
    }
    console.error(
      `[contracts-boundary] ${violations.length} violation(s). Allowed externals: zod, vitest. Everything else must be a relative import inside src/.`,
    );
    process.exitCode = 1;
    return;
  }
  console.log(`[contracts-boundary] OK - ${files.length} file(s) checked.`);
}

if (normalizePath(process.argv[1] ?? '').endsWith('scripts/check-boundary.mjs')) main();
