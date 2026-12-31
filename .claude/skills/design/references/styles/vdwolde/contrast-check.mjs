#!/usr/bin/env node
// vdWolde contrast gate (Brand Guide v1.7). Zero dependencies.
// Run: node contrast-check.mjs [--tokens <tokens.css>] [--self-test]
// Reads the colour tokens from tokens.css (default: ./snapshot/tokens.css, a copy of branding/vdwolde/tokens/tokens.css) and checks
// the pairs the guide promises: 4.5:1 for text, 3:1 for rings, strokes and icons, in Dark Mode and Light Mode.
// Light Mode is measured on white and #F3F4F6; the lower score counts. Exit code 1 on any failure.
// The free colours and the state values exist since v1.3: an older tokens.css gets no rows for them.
// --self-test also reads web/vdwolde.css: every signal colour must draw its Light Mode ring in the deep shade.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
export const ratio = (a, b) => { const x = lum(rgb(a)), y = lum(rgb(b)); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

// Accepted deviation (found 2026-11-06 in guide v1.0, accepted by the owner 2026-11-07, unchanged in v1.1): the Light Mode control edge #8A919E is
// 3.17:1 on white but 2.88:1 on the #F3F4F6 ground, below the 3:1 the guide states. It stays as designed; #838A97 would pass on both.
// Listed so it is never reported as a new failure; remove it from this set if the guide ever changes the token.
export const KNOWN_GAPS = new Set(['control edge on light ground']);

const mix = (a, b, share) => '#' + rgb(a).map((v, i) => Math.round(v * share + rgb(b)[i] * (1 - share)).toString(16).padStart(2, '0')).join('');
const SIGNALS = ['pink', 'orange', 'amber', 'yellow', 'lime', 'green', 'sky', 'violet'];
const FREE = ['teal', 'purple', 'blue'];

export function loadTokens(file) {
  const css = readFileSync(file, 'utf8');
  return Object.fromEntries([...css.matchAll(/--([a-z0-9-]+):\s*(#[0-9A-Fa-f]{6});/g)].map((m) => [m[1], m[2].toUpperCase()]));
}

export function checks(t) {
  const out = [];
  const add = (name, fg, bgs, min) => { for (const [bn, bg] of bgs) out.push({ name: `${name} on ${bn}`, r: ratio(fg, bg), min }); };
  const dark = [['dark ground', t['neutral-dark-ground']], ['dark surface', t['neutral-dark-surface']], ['dark raised', t['neutral-dark-raised']]];
  const light = [['white', '#FFFFFF'], ['light ground', t['neutral-light-ground']]];
  const ink = t['neutral-dark-surface']; // the guide's label on a signal fill; the ground is darker, so it passes too
  add('text', t['neutral-dark-text'], dark, 4.5); add('text muted', t['neutral-dark-text-muted'], dark, 4.5); add('text subtle', t['neutral-dark-text-subtle'], dark, 4.5);
  add('text', t['neutral-light-text'], light, 4.5); add('text muted', t['neutral-light-text-muted'], light, 4.5); add('text subtle', t['neutral-light-text-subtle'], light, 4.5);
  add('control edge', t['neutral-dark-control-edge'], dark.slice(0, 2), 3); add('control edge', t['neutral-light-control-edge'], light, 3);
  const colours = [...SIGNALS.map((s) => [s, `signal-${s}`, t[`signal-${s}-vivid`]]), ...FREE.filter((s) => t[`free-${s}-deep`]).map((s) => [s, `free-${s}`, t[`free-${s}`]])];
  for (const [s, key, vivid] of colours) {
    add(`${s} text (Dark Mode: light shade)`, t[`${key}-light`], dark.slice(0, 2), 4.5);
    add(`${s} text (Light Mode: ${t[`${key}-text`] ? 'text' : 'deep'} shade)`, t[`${key}-text`] ?? t[`${key}-deep`], light, 4.5);
    add(`${s} focus ring (Dark Mode: vivid shade)`, vivid, dark, 3);
    add(`${s} focus ring (Light Mode: deep shade)`, t[`${key}-deep`], light, 3);
    add(`${s} label`, ink, [[`${s} fill`, t[`${key}-ui-fill`] ?? vivid]], 4.5);
    if (t[`${key}-hover`]) add(`${s} label`, ink, [[`${s} hover`, t[`${key}-hover`]], [`${s} pressed`, t[`${key}-pressed`]]], 4.5);
    add('text', t['neutral-dark-text'], [[`${s} selected (dark)`, mix(vivid, t['neutral-dark-surface'], 0.16)]], 4.5);
    add('text', t['neutral-light-text'], [[`${s} selected (light)`, mix(vivid, '#FFFFFF', 0.18)]], 4.5);
  }
  for (const m of ['dark', 'light']) {
    if (!t[`neutral-${m}-hover`]) continue;
    const states = [[`${m} hover`, t[`neutral-${m}-hover`]], [`${m} pressed`, t[`neutral-${m}-pressed`]]];
    add('text', t[`neutral-${m}-text`], states, 4.5); add('text muted', t[`neutral-${m}-text-muted`], states, 4.5);
    add('disabled label', t[`neutral-${m}-text-subtle`], [[`${m} raised`, t[`neutral-${m}-raised`]]], 4.5);
  }
  for (const s of ['ok', 'warn', 'danger']) {
    add(`status ${s} text`, t[`status-${s}-text-dark`], dark.slice(0, 2), 4.5);
    add(`status ${s} text`, t[`status-${s}-text-light`], light, 4.5);
  }
  for (const s of ['ok', 'warn', 'danger', 'info']) {
    add(`${s} badge text`, t[`status-${s}-text-dark`], [['its dark fill', mix(t[`status-${s}`], t['neutral-dark-surface'], 0.12)]], 4.5);
    add(`${s} badge text`, t[`status-${s}-text-light`], [['its light fill', mix(t[`status-${s}`], '#FFFFFF', 0.12)]], 4.5);
  }
  add('status info text', t['status-info-text-dark'], dark.slice(0, 2), 4.5); add('status info text', t['status-info-text-light'], light, 4.5);
  return out;
}

function selfTest() {
  let fail = 0;
  const t = (c, m) => { if (!c) { fail++; console.error('FAIL', m); } };
  t(Math.abs(ratio('#000000', '#FFFFFF') - 21) < 0.01, 'black on white is 21:1');
  const tok = loadTokens(join(HERE, 'snapshot', 'tokens.css'));
  t(tok['signal-pink-vivid'] === '#F0428C', 'tokens parse');
  const rows = checks(tok);
  for (const s of FREE) t(rows.some((c) => c.name.startsWith(`${s} focus ring (Light Mode`)), `the free colour ${s} is measured`);
  const measured = new Set(rows.map((c) => c.name));
  for (const s of [...SIGNALS, ...FREE]) for (const state of ['hover', 'pressed']) t(measured.has(`${s} label on ${s} ${state}`), `${s}: the label on ${state} is measured`);
  for (const m of ['dark', 'light']) for (const state of ['hover', 'pressed']) t(measured.has(`text on ${m} ${state}`), `the text on ${m} ${state} is measured`);
  const css = readFileSync(join(HERE, 'web', 'vdwolde.css'), 'utf8');
  for (const s of [...SIGNALS, ...FREE]) {
    const rule = css.match(new RegExp(`\\[data-signal="${s}"\\][^}]*}`))?.[0] ?? '';
    t(rule.includes(`--signal-ring-light: var(--${FREE.includes(s) ? 'free' : 'signal'}-${s}-deep)`), `${s}: the Light Mode ring is the deep shade`);
  }
  t(/:focus-visible \{ outline: 2px solid var\(--signal-ring\)/.test(css), 'the focus outline uses --signal-ring');
  t((css.match(/--signal-ring: var\(--signal-ring-light\)/g) ?? []).length === 2, 'Light Mode sets the ring for data-mode and for the system setting');
  // The field focus of the guide: one 2 px line on the edge (the 1 px border and 1 px inside it) in the text shade of the
  // signal, no halo; a field in error has the same line in the danger colour and still shows focus. In the kit and in the
  // shadcn file of the two React starters. The copy of this skill in ~/.claude has no starters next to it.
  const starters = join(HERE, '../../../../../../templates/archetypes');
  const sheets = [css, ...(existsSync(starters) ? ['nextjs-web/src/app/brand/shadcn.css', 'node-ts-tool/src/brand/shadcn.css'].map((f) => readFileSync(join(starters, f), 'utf8')) : [])];
  const value = (rule, prop) => rule.body.match(new RegExp(`(?:^|;)\\s*${prop}:\\s*([^;]*[^;\\s])`))?.[1];
  for (const [i, sheet] of sheets.entries()) {
    // Every rule that styles a field with focus or in error; what a :not() excludes does not count.
    const rules = [...sheet.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{};]+)\{([^{}]*)\}/g)]
      .map(([, sel, body]) => ({ sel: sel.replace(/:not\((?:[^()]|\([^()]*\))*\)/g, ''), body }))
      .filter((r) => /\.vdw-field|\[data-slot="input"\]/.test(r.sel) && /:focus|\[aria-invalid/.test(r.sel));
    const [ring, danger] = i ? ['var(--ring)', 'var(--destructive)'] : ['var(--signal-ring)', 'var(--danger-text)'];
    const line = (set, colour) => set.some((r) => value(r, 'border-color') === colour) && set.some((r) => value(r, 'box-shadow'))
      && set.every((r) => [undefined, `inset 0 0 0 1px ${colour}`].includes(value(r, 'box-shadow')));
    t(line(rules.filter((r) => !r.sel.includes('[aria-invalid')), ring), `sheet ${i}: a focused field has one 2 px line in the signal`);
    const invalid = rules.filter((r) => r.sel.includes('[aria-invalid'));
    t(line(invalid, danger) && invalid.some((r) => r.sel.includes(':focus-visible') && value(r, 'outline') === `2px solid ${ring}`), `sheet ${i}: a field in error has the 2 px danger line and still shows focus`);
  }
  const bad = rows.filter((c) => c.r < c.min && !KNOWN_GAPS.has(c.name));
  t(bad.length === 0, `kit tokens pass the gate (${bad.map((b) => b.name + ' ' + b.r.toFixed(2)).join('; ')})`);
  console.log(fail ? `self-test: ${fail} failed` : 'self-test: passed');
  return !fail;
}

const args = process.argv.slice(2);
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (args.includes('--self-test')) process.exit(selfTest() ? 0 : 1);
  const i = args.indexOf('--tokens');
  const results = checks(loadTokens(i >= 0 ? args[i + 1] : join(HERE, 'snapshot', 'tokens.css')));
  let fails = 0;
  for (const c of results) { const ok = c.r >= c.min; const known = !ok && KNOWN_GAPS.has(c.name); if (!ok && !known) fails++; console.log(`${ok ? 'pass' : known ? 'accepted' : 'FAIL'}  ${c.r.toFixed(2).padStart(5)} (min ${c.min})  ${c.name}`); }
  console.log(fails ? `\n${fails} failing pair(s)` : `\nall ${results.length} pairs pass`);
  process.exit(fails ? 1 : 0);
}
