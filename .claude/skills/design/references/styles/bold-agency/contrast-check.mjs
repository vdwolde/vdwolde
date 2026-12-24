#!/usr/bin/env node
// Bold Agency contrast gate (Brand Guide v1.1). Zero dependencies.
// Run: node contrast-check.mjs [--tokens <tokens.css>] [--brand <brand.json>] [--self-test]
// Reads the colours from tokens.css (:root is Dark Mode, [data-theme=light] is Light Mode) and checks the pairs of guide
// section 2: 4.5:1 for text, 3:1 for rings, strokes and icons. The lowest score of the listed grounds counts.
// Also compares each ratio with the figure the guide prints. Exit code 1 on a failing or missing pair.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
export const ratio = (a, b) => { const x = lum(rgb(a)), y = lum(rgb(b)); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

export function loadTokens(file) {
  // The Light Mode block is written twice: for the system setting and for data-theme. `system` holds the first one.
  const modes = { dark: {}, light: {}, system: {} };
  const names = { ':root': 'dark', '[data-theme=light]': 'light', ':root:not([data-theme=dark])': 'system' };
  const css = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const mode = names[selector.trim()];
    if (!mode) continue;
    for (const [, name, value] of body.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)) modes[mode][name] = value.trim();
  }
  modes.light = { ...modes.dark, ...modes.light };
  modes.system = { ...modes.dark, ...modes.system };
  return modes;
}

const hex = (tokens, name) => {
  const v = tokens[name];
  if (!/^#[0-9a-f]{6}$/i.test(v ?? '')) throw new Error(`token --${name} is missing or not a #RRGGBB colour`);
  return v.toUpperCase();
};

// Figures of guide section 2 that brand.json does not hold (it holds the neutral and status ratios).
const GUIDE = {
  edge: { dark: 4.45, light: 3.74 },
  ionUi: 5.32,
  violetText: 5.70,
  violetRing: 6.15,
  // per family: white label on the fill, light shade in Dark Mode, deep shade in Light Mode, deep shade as ring
  family: {
    websites: [6.15, 6.77, 8.03, 8.66], ai: [4.58, 7.91, 6.20, 6.69], 'video-photo': [4.52, 8.72, 5.20, 5.61],
    branding: [4.71, 7.15, 6.44, 6.94], 'site-scanner': [5.38, 7.03, 7.17, 7.73],
    'site-planner': [4.53, 8.61, 5.30, 5.72], 'review-booster': [4.52, 9.45, 4.58, 4.94],
  },
};
const slugOf = (name) => name.toLowerCase().replace(' and ', ' ').replace(/ /g, '-');

export function checks(tokens, brand) {
  const out = [];
  const add = (use, mode, fg, bgs, min, guide) => out.push({ use, mode, min, guide, r: Math.min(...bgs.map((bg) => ratio(fg, bg))) });
  const white = '#FFFFFF';
  for (const mode of ['dark', 'light']) {
    const t = tokens[mode];
    const i = mode === 'dark' ? 1 : 2;
    const surface = [hex(t, 'surface')];
    const pages = mode === 'dark' ? surface : [hex(t, 'surface'), hex(t, 'ground')];
    const neutrals = brand.colour.neutrals[`${mode}_mode`];
    add('control edge', mode, hex(t, 'control'), [hex(t, 'ground')], 3, GUIDE.edge[mode]); // the guide measures it on the ground
    add('control edge on surface', mode, hex(t, 'control'), surface, 3); // a field: not a guide figure, same 3:1
    for (const n of ['text', 'muted', 'subtle', 'label']) add(n, mode, hex(t, n), surface, 4.5, neutrals[n].contrast_on_surface);
    add(`Ion: ${mode === 'dark' ? 'Lilac' : 'Violet'} text`, mode, hex(t, 'label'), pages, 4.5,
      mode === 'dark' ? neutrals.label.contrast_on_surface : GUIDE.violetText);
    for (const f of brand.colour.family) {
      const slug = slugOf(f.name);
      add(`${f.name}: ${mode === 'dark' ? 'light' : 'deep'} shade as text`, mode, hex(t, `family-${slug}-text`), pages, 4.5, GUIDE.family[slug]?.[i]);
      if (mode === 'light') add(`${f.name}: deep shade as focus ring`, mode, hex(t, `family-${slug}-text`), surface, 3, GUIDE.family[slug]?.[3]);
    }
    for (const s of brand.colour.status) add(`status ${s.name} text`, mode, hex(t, `status-${s.name}`), pages, 4.5, s[`contrast_${mode}`]);
  }
  const shared = tokens.dark;
  // White on every stop of Ion UI: the lightest point of the gradient is the one that counts.
  const stops = [...(shared['ion-ui'] ?? '').matchAll(/#[0-9a-f]{6}/gi)].map((m) => m[0]);
  if (!stops.length) throw new Error('token --ion-ui is missing');
  add('Ion: white label on Ion UI (lightest point)', 'both', white, stops, 4.5, GUIDE.ionUi);
  add('Ion: focus ring on white', 'light', hex(tokens.light, 'label'), [white], 3, GUIDE.violetRing);
  for (const f of brand.colour.family) {
    const slug = slugOf(f.name);
    add(`${f.name}: white label on the fill`, 'both', white, [hex(shared, `family-${slug}-ui`)], 4.5, GUIDE.family[slug]?.[0]);
  }
  return out;
}

export const differences = (results) => results
  .filter((c) => c.guide !== undefined && Math.abs(c.r - c.guide) > 0.05)
  .map((c) => `${c.use} (${c.mode}): ${c.r.toFixed(2)}, guide ${c.guide}`);

const read = (file) => JSON.parse(readFileSync(file, 'utf8'));

function selfTest() {
  let fail = 0;
  const t = (c, m) => { if (!c) { fail++; console.error('FAIL', m); } };
  t(Math.abs(ratio('#000000', '#FFFFFF') - 21) < 0.01, 'black on white is 21:1');
  const tokens = loadTokens(join(HERE, 'snapshot', 'tokens.css'));
  const brand = read(join(HERE, 'snapshot', 'brand.json'));
  t(tokens.dark.ground === '#070B1E' && tokens.light.ground === '#F4F6FF', 'the two modes parse');
  t(JSON.stringify(tokens.light) === JSON.stringify(tokens.system), 'system Light Mode equals data-theme=light');
  t(checks(tokens, brand).every((c) => c.r >= c.min), 'kit tokens pass the gate');
  t(!differences(checks(tokens, brand)).length, 'every ratio equals the guide figure within 0.05');
  const broken = { ...tokens, dark: { ...tokens.dark, text: tokens.dark.surface } };
  t(checks(broken, brand).some((c) => c.r < c.min), 'a broken pair fails');
  // In the Development Base only: the snapshot must still equal the kit.
  const kit = join(HERE, '..', '..', '..', '..', '..', '..', 'branding', 'bold-agency');
  const text = (file) => readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  if (existsSync(kit)) {
    for (const [copy, source] of [['brand.json', 'brand.json'], ['tokens.css', join('tokens', 'tokens.css')]]) {
      t(text(join(HERE, 'snapshot', copy)) === text(join(kit, source)), `snapshot/${copy} equals branding/bold-agency/${source.replace('\\', '/')}`);
    }
  }
  console.log(fail ? `self-test: ${fail} failed` : 'self-test: passed');
  return !fail;
}

const args = process.argv.slice(2);
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (args.includes('--self-test')) process.exit(selfTest() ? 0 : 1);
  const option = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : join(HERE, 'snapshot', fallback));
  const brand = read(option('--brand', 'brand.json'));
  const results = checks(loadTokens(option('--tokens', 'tokens.css')), brand);
  const differ = differences(results);
  const fails = results.filter((c) => c.r < c.min).length;
  for (const c of results) console.log(`${c.r >= c.min ? 'pass' : 'FAIL'}  ${c.r.toFixed(2).padStart(5)} (min ${c.min})  ${c.use} [${c.mode}]`);
  console.log(`\n${differ.length} ratio(s) differ from the guide by more than 0.05`);
  for (const d of differ) console.log(`  ${d}`);
  console.log(fails ? `${fails} failing pair(s)` : `all ${results.length} pairs pass`);
  process.exit(fails ? 1 : 0);
}
