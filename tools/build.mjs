// Gathers what is published at https://scilly3d.github.io/data/ into dist/: everything in public/, and histories.json.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { histories } from './histories.mjs';

const root = resolve(import.meta.dirname, '..'), out = resolve(root, 'dist');
rmSync(out, { recursive: true, force: true }); mkdirSync(out);
cpSync(resolve(root, 'public'), out, { recursive: true });
writeFileSync(resolve(out, 'histories.json'), JSON.stringify(histories()));
