import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { histories } from '../tools/histories.mjs';

const { sources, chapters, places } = histories(), told = [...chapters, ...places];
const statements = (place) => [...place.sections.flatMap((s) => s.parts.flatMap((p) => p.versions ?? [p])), ...place.links];

test('every statement in a history says where it comes from', () => {
  for (const p of told) {
    for (const part of p.sections.flatMap((s) => s.parts)) assert.ok(part.differ ? part.versions.length > 1 : part.says || part.ours, `${p.id}: ${JSON.stringify(part)}`);
    for (const s of statements(p)) {
      assert.ok(s.from?.length, `${p.id}: no source for "${s.says ?? s.ours}"`);
      for (const f of s.from) assert.ok(sources[f.source], `${p.id}: no such source, ${f.source}`);
    }
  }
  for (const [id, s] of Object.entries(sources)) { for (const k of ['title', 'by', 'short', 'rights']) assert.ok(s[k], `${id} needs ${k}`); assert.match(s.url, /^https:\/\//, id); }
});

test('each history is in the file of its name, stands somewhere, and leads to others', () => {
  for (const kind of ['places', 'story']) for (const f of readdirSync(new URL(`../histories/${kind}/`, import.meta.url))) assert.equal(f, `${JSON.parse(readFileSync(new URL(`../histories/${kind}/${f}`, import.meta.url))).id}.json`);
  for (const p of places) assert.ok([...p.at, p.up, ...p.view].every(Number.isFinite) && p.view.length === 5, p.id);
  for (const p of told) for (const l of p.links) assert.ok(told.some((q) => q.id === l.to), `${p.id} leads to ${l.to}`);
  assert.equal(new Set(told.map((p) => p.id)).size, told.length);
});

test('the chapters are numbered in order and stand nowhere', () => {
  assert.deepEqual(chapters.map((c) => parseInt(c.name, 10)), chapters.map((_, i) => i + 1));
  for (const c of chapters) assert.ok(!c.at && !c.view && !c.island && c.about, c.id);
});
