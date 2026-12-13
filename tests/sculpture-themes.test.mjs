import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getSculptureSettings, SCULPTURE_THEMES } from '../src/components/digital-sculpture/settings.js';
import { themes } from '../src/components/studio/catalog.js';
import { decodeButcher } from '../src/components/digital-sculpture/exhibits/butcherMesh.js';

const exhibits = [
  ['unfinished', 'the-unfinished'],
  ['butcher', 'the-butcher'],
  ['monolith', 'obsidian-monolith'],
];
const file = (name) => readFileSync(new URL('../' + name, import.meta.url));

test('only the six active themes appear in the renderer, Payload and dashboard', () => {
  const active = [
    'harmonic-nexus',
    'the-unfinished',
    'the-butcher',
    'obsidian-monolith',
    'obsidian-shard',
    'contour-flow',
  ];
  const values = (path, pattern) => [...file(path).toString().matchAll(pattern)].map((match) => match[1]);
  assert.deepEqual(new Set(Object.keys(SCULPTURE_THEMES)), new Set(active));
  assert.deepEqual(values('src/globals/SiteSettings.ts', /value: '([^']+)'/g), active);
  assert.deepEqual(
    themes.map((theme) => theme.id),
    active,
  );
  for (const theme of themes) {
    assert.equal(getSculptureSettings(theme.previewQuery).id, theme.id);
    assert.ok(file('public' + theme.image).length);
  }
});

test('removed themes and their old preview links fall back to Harmonic Nexus', () => {
  const retired = [
    'alpine-landscape',
    'alpine',
    'alpine-peaks',
    'a',
    'chladni-plate',
    'chladni',
    'f',
    'ink-in-water',
    'ink',
    'g',
    'ferrofluid-pickup',
    'ferrofluid',
    'ferro',
    'pickup',
  ];
  for (const key of retired) assert.equal(getSculptureSettings(key).id, 'harmonic-nexus', key);
});

test('homepage previews preserve the default and the existing Obsidian Shard shortcut', () => {
  for (const [shortcut, id] of exhibits) {
    assert.equal(getSculptureSettings(shortcut), SCULPTURE_THEMES[id]);
    assert.equal(getSculptureSettings(id).exhibit, true);
  }
  assert.equal(getSculptureSettings('obsidian').id, 'obsidian-shard');
  assert.equal(getSculptureSettings().id, 'harmonic-nexus');
  assert.equal(getSculptureSettings('invalid').id, 'harmonic-nexus');
});

test('the CMS, dashboard and additive database migrations cover the same exhibits', () => {
  const migration = ['20261213_001000_add_sculpture_themes', '20261213_005000_add_the_butcher']
    .map((name) => file(`src/migrations/${name}.ts`).toString())
    .join('\n');
  const settings = file('src/globals/SiteSettings.ts').toString();
  for (const [shortcut, id] of exhibits) {
    assert.ok(settings.includes(`value: '${id}'`));
    assert.equal(themes.find((theme) => theme.id === id)?.previewQuery, shortcut);
    assert.ok(migration.includes(`ADD VALUE IF NOT EXISTS '${id}'`));
  }
  assert.doesNotMatch(migration, /\b(?:UPDATE|DELETE|DROP)\b/i);
});

test('the marble buffer fits the glTF accessors and all WebGL fallbacks are available', () => {
  const data = file('public/sculptures/marble.bin');
  assert.equal(data.length, 311872 + 52368 * 2);
  const indices = new Uint16Array(data.buffer, data.byteOffset + 311872, 52368);
  assert.ok(indices.every((index) => index < 9746));
  for (const [, id] of exhibits) {
    const poster = file(`public/sculptures/${id}.webp`);
    assert.equal(poster.toString('ascii', 8, 12), 'WEBP');
  }
});

test('The Butcher decodes into a painted mesh, a lighter wireframe and matching particles', async () => {
  const data = file('public/sculptures/butcher.bin');
  const buffer = data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
  const { mesh, lattice, sparks } = await decodeButcher(buffer);
  assert.equal(mesh.index.count, 76500 * 3);
  assert.ok(mesh.index.array.every((i) => i < mesh.attributes.position.count));
  assert.equal(lattice.attributes.position.count, 9374 * 3);
  assert.ok(lattice.attributes.position.array.every(Number.isFinite));
  assert.equal(mesh.attributes.position, sparks.attributes.position);
  for (const attr of ['normal', 'uv', 'surface']) {
    assert.equal(mesh.attributes[attr].count, mesh.attributes.position.count);
    assert.ok(mesh.attributes[attr].normalized);
  }
  assert.ok(file('public/images/art/butcher/The_Butcher-2.webp').length);
  await assert.rejects(decodeButcher(buffer.slice(0, 32)), /Invalid sculpture buffer/);
});
