// Puts the histories (histories/, one file a place, one a chapter, and every source once) together as the one file that the apps ask for: histories.json.
import { readFileSync, readdirSync } from 'node:fs';

const at = (p) => new URL(`../histories/${p}`, import.meta.url), read = (p) => JSON.parse(readFileSync(at(p), 'utf8')), all = (kind) => readdirSync(at(`${kind}/`)).filter((f) => f.endsWith('.json')).map((f) => read(`${kind}/${f}`));

// Chapters in the order it happened, as each name starts with its number; places by island and name.
export const histories = () => ({
  sources: read('sources.json'),
  chapters: all('story').sort((a, b) => parseInt(a.name, 10) - parseInt(b.name, 10)),
  places: all('places').sort((a, b) => a.island.localeCompare(b.island) || a.name.localeCompare(b.name)),
});
