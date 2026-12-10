#!/usr/bin/env node
// Builds dist as REAL Node ESM. Sources stay byte-for-byte (extensionless
// relative imports), so the extension is added HERE, in the emitted output only.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const DIST = 'dist';

execFileSync('npx', ['tsc', '-p', 'tsconfig.build.json'], { stdio: 'inherit' });

function walk(dir, acc) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, acc);
    else if (/\.(js|d\.ts)$/.test(name)) acc.push(full);
  }
  return acc;
}

function withExtension(file, spec) {
  if (/\.(js|mjs|json)$/.test(spec)) return spec;
  const base = join(dirname(file), spec);
  if (existsSync(`${base}.js`)) return `${spec}.js`;
  if (existsSync(join(base, 'index.js'))) return `${spec}/index.js`;
  throw new Error(`[build] cannot resolve emitted specifier "${spec}" from ${file}`);
}

const RE = /(\bfrom\s*|\bimport\(\s*)(['"])(\.[^'"\n]*)\2/g;
let touched = 0;
for (const file of walk(DIST, [])) {
  const before = readFileSync(file, 'utf8');
  const after = before.replace(RE, (_all, lead, quote, spec) => {
    return `${lead}${quote}${withExtension(file, spec)}${quote}`;
  });
  if (after !== before) {
    writeFileSync(file, after);
    touched += 1;
  }
}
console.log(`[build] dist ready — ${touched} file(s) got explicit ESM extensions.`);
