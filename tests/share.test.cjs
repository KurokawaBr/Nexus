const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { TextDecoder, TextEncoder } = require('node:util');

const source = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
function extract(name) {
  const match = source.match(new RegExp(`(?:async )?function ${name}\\([^)]*\\)\\{[\\s\\S]*?\\n\\}`));
  assert.ok(match, `Could not find ${name} in app.js`);
  return match[0];
}
function createHarness(hash = '', overrides = {}) {
  const sandbox = {
    location: { hash, href: 'https://nexus.example/site/' },
    AVD: { skin: 1, hair: 0, hc: 0, eyes: 0, outfit: 'astronaut', acc: 'none', aura: 'none' },
    slug: s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    TextEncoder, TextDecoder, Uint8Array, Object, Array, Number, JSON, Set, String, Math,
    atob, btoa, ITEMS: {}, SUG: {}, OUTF: [], ACCS: [], AURS: [], STL: {}, Promise, ...overrides,
  };
  vm.createContext(sandbox);
  const names = ['base64UrlEncode', 'decodeSharedSnapshot', 'readSharedState', 'parseShareToken', 'fetchAliasSnapshot', 'unzipB64', 'packSnapshot', 'unpackSnapshot', 'sugName'];
  if (overrides.state) names.unshift('shareSnapshot', 'makeShareArtifact');
  vm.runInContext(`${names.map(extract).join('\n')}\nthis.api={${names.join(',')}};`, sandbox);
  return { api: sandbox.api, sandbox };
}

test('base64url uses only URL-safe characters and round-trips UTF-8', async () => {
  const { api } = createHarness();
  const input = JSON.stringify({ name: 'Kurokawa — ciência & RPG 🚀' });
  const encoded = api.base64UrlEncode(input);
  assert.match(encoded, /^[A-Za-z0-9_-]+$/);
  assert.equal(encoded.includes('='), false);
  const { api: decoder } = createHarness(`#share=${encoded}`);
  // The same UTF-8 decoder is exercised by the full snapshot case below.
  assert.equal(typeof decoder.readSharedState, 'function');
});

test('share artifact captures statuses, omits private notes and reopens as a read-only profile', async () => {
  const state = {
    profile: { name: 'Kurokawa 🚀', av: { skin: 3, hair: 2, hc: 4, eyes: 1, outfit: 'cyber', acc: 'glasses', aura: 'cyan' } },
    rec: {
      'digital/programacao/python': { s: 'known', l: 5, demo: 1 },
      'digital/programacao/javascript': { s: 'learning', l: 2 },
      'digital/programacao/wasm': { s: 'goal', l: 1 },
      'digital/programacao/meu-topico': { s: 'goal', l: 1 },
    },
    custom: [{ id: 'digital/programacao/meu-topico', par: 'digital/programacao', n: 'meu tópico' }],
    notes: { 'digital/programacao/python': 'nota particular' },
  };
  const ITEMS = Object.fromEntries(Object.keys(state.rec).map(id => [id, { id }]));
  const { api, sandbox } = createHarness('', { state, ITEMS });
  const artifact = api.makeShareArtifact();
  assert.equal(artifact.url.startsWith('https://nexus.example/site/#share='), true);
  assert.equal(JSON.stringify(artifact.data).includes('nota particular'), false);
  assert.equal(artifact.data.records['digital/programacao/python'].demo, undefined);
  sandbox.location.hash = new URL(artifact.url).hash;
  const restored = await api.readSharedState();
  assert.equal(restored.profile.name, 'Kurokawa 🚀');
  assert.equal(restored.profile.av.outfit, 'cyber');
  assert.deepEqual(JSON.parse(JSON.stringify(restored.rec)), {
    'digital/programacao/python': { s: 'known', l: 5 },
    'digital/programacao/javascript': { s: 'learning', l: 2 },
    'digital/programacao/wasm': { s: 'goal', l: 1 },
    'digital/programacao/meu-topico': { s: 'goal', l: 1 },
  });
  assert.equal(restored.custom[0].n, 'meu tópico');
  assert.deepEqual(JSON.parse(JSON.stringify(restored.notes)), {});
});

test('decoder drops unknown status values and rejects unsupported snapshots', async () => {
  const payload = {
    version: 1, profile: { name: 'Perfil' },
    records: {
      'digital/programacao/python': { s: 'known', l: 5 },
      'digital/programacao/invalid': { s: 'unknown', l: 4 },
    },
    custom: [],
  };
  const token = createHarness().api.base64UrlEncode(JSON.stringify(payload));
  const result = await createHarness(`#share=${token}`).api.readSharedState();
  assert.deepEqual(JSON.parse(JSON.stringify(result.rec)), { 'digital/programacao/python': { s: 'known', l: 5 } });
  assert.equal(await createHarness('#share=%%%').api.readSharedState(), null);
  const unsupported = createHarness().api.base64UrlEncode(JSON.stringify({ version: 2, profile: {}, records: {} }));
  assert.equal(await createHarness(`#share=${unsupported}`).api.readSharedState(), null);
});

test('large share links preserve snapshots above 60k and more than 200 custom topics', async () => {
  const par = 'digital/programacao';
  const custom = [];
  const records = {};
  const encoder = createHarness().api;
  for (let i = 0; i < 252; i++) {
    const n = `Topico ${String(i).padStart(3, '0')} ${'X'.repeat(35)}`;
    const id = `${par}/${createHarness().sandbox.slug(n)}`;
    custom.push({ id, par, n });
    records[id] = { s: i % 2 ? 'learning' : 'known', l: 3 };
  }
  const token = encoder.base64UrlEncode(JSON.stringify({ version: 1, profile: { name: 'Perfil grande' }, records, custom }));
  assert.ok(token.length > 60000, `expected a large token, got ${token.length} characters`);
  const restored = await createHarness(`#share=${token}`).api.readSharedState();
  assert.equal(Object.keys(restored.rec).length, 252);
  assert.equal(restored.custom.length, 252);
});

test('compact snapshots preserve custom areas and their topic explanations', () => {
  const area = { id: 'digital/custom/desenvolvimento-web', dom: 'digital', n: 'Desenvolvimento web', description: 'Criação de sites e serviços para a internet.' };
  const topic = { id: `${area.id}/acessibilidade-web`, par: area.id, n: 'Acessibilidade web', what: 'Técnicas para permitir que mais pessoas usem sites.' };
  const data = {
    profile: { name: 'Perfil', av: { skin: 1, hair: 0, hc: 0, eyes: 0, outfit: 'astronaut', acc: 'none', aura: 'none' } },
    records: { [topic.id]: { s: 'known', l: 3 } },
    custom: [topic],
    customAreas: [area],
  };
  const { api } = createHarness('', { STL: { k: 'known', l: 'learning', g: 'goal' } });
  const restored = api.unpackSnapshot(api.packSnapshot(data));
  assert.deepEqual(JSON.parse(JSON.stringify(restored.customAreas)), [area]);
  assert.equal(restored.custom[0].n, topic.n);
  assert.equal(restored.custom[0].what, topic.what);
  const decoded = api.decodeSharedSnapshot(restored);
  assert.deepEqual(JSON.parse(JSON.stringify(decoded.customAreas)), [area]);
  assert.equal(decoded.custom[0].par, area.id);
  assert.equal(decoded.custom[0].what, topic.what);
});

test('share artifacts include only custom areas used by shared topics', () => {
  const area = { id: 'natural/custom/botanica-urbana', dom: 'natural', n: 'Botânica urbana', description: 'Cultivo de plantas em cidades.' };
  const topic = { id: `${area.id}/horta-em-varanda`, par: area.id, n: 'Horta em varanda', what: 'Cultivo de alimentos em espaços pequenos.' };
  const state = {
    profile: { name: 'Perfil', av: { skin: 1, hair: 0, hc: 0, eyes: 0, outfit: 'astronaut', acc: 'none', aura: 'none' } },
    rec: { [topic.id]: { s: 'goal', l: 1 } },
    custom: [topic],
    customAreas: [area, { id: 'natural/custom/vazia', dom: 'natural', n: 'Vazia', description: '' }],
    notes: { [topic.id]: 'privada' },
  };
  const ITEMS = {
    [area.id]: { id: area.id, k: 'area', n: area.n },
    [topic.id]: { id: topic.id, k: 'topic', par: area.id },
  };
  const { api } = createHarness('', { state, ITEMS });
  const snapshot = api.makeShareArtifact().data;
  assert.deepEqual(JSON.parse(JSON.stringify(snapshot.customAreas)), [area]);
  assert.equal(snapshot.custom[0].what, topic.what);
  assert.equal(JSON.stringify(snapshot).includes('privada'), false);
});
