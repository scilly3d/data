// Gathers what is published at https://scilly3d.github.io/data/ into dist/: everything in public/, histories.json, and files.json,
// which gives every file the first 16 digits of its SHA-256, so that a page can tell which of those it has kept are still right.
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { histories } from './histories.mjs';

const root = resolve(import.meta.dirname, '..'), out = resolve(root, 'dist');
rmSync(out, { recursive: true, force: true }); mkdirSync(out);
cpSync(resolve(root, 'public'), out, { recursive: true });
writeFileSync(resolve(out, 'histories.json'), JSON.stringify(histories()));

const files = readdirSync(out, { recursive: true }).map((f) => f.replaceAll('\\', '/')).filter((f) => statSync(resolve(out, f)).isFile()).sort();
writeFileSync(resolve(out, 'files.json'), JSON.stringify(Object.fromEntries(files.map((f) => [f, createHash('sha256').update(readFileSync(resolve(out, f))).digest('hex').slice(0, 16)]))));
