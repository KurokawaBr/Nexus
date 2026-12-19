'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const QUIZ = require('../quiz-data.js');
const src = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');

function sliceConst(name, endMarker) {
  const start = src.indexOf(`const ${name}=`);
  assert.ok(start >= 0, `${name} não encontrado em app.js`);
  const end = src.indexOf(endMarker, start);
  return vm.runInNewContext(`(${src.slice(start + name.length + 7, end + endMarker.length - 1).replace(/;\s*$/, '')})`);
}
const RAW = sliceConst('RAW', '\n];');
const SUG = sliceConst('SUG', '};');
const areas = RAW.flatMap(d => d.a.map(([name, topics]) => ({ dom: d.id, name, topics: topics.split('|') })));

test('toda área do atlas tem um quiz e nenhum quiz está órfão', () => {
  const names = areas.map(a => a.name);
  assert.equal(new Set(names).size, names.length, 'nomes de área devem ser únicos');
  for (const n of names) assert.ok(QUIZ[n] && QUIZ[n].length >= 3, `área sem quiz com 3+ perguntas: ${n}`);
  for (const k of Object.keys(QUIZ)) assert.ok(names.includes(k), `quiz sem área correspondente: ${k}`);
});

test('as perguntas têm formato válido, sem alternativas repetidas', () => {
  for (const [area, list] of Object.entries(QUIZ)) {
    const stems = new Set();
    for (const q of list) {
      assert.equal(q.length, 5, `${area}: pergunta deve ter enunciado + 4 alternativas`);
      assert.ok(q.every(x => typeof x === 'string' && x.trim()), `${area}: texto vazio`);
      assert.equal(new Set(q.slice(1)).size, 4, `${area}: alternativas repetidas em "${q[0]}"`);
      assert.ok(!stems.has(q[0]), `${area}: pergunta repetida`);
      stems.add(q[0]);
    }
  }
});

test('os conhecimentos pedidos existem no atlas', () => {
  const byName = Object.fromEntries(areas.map(a => [a.name, a]));
  const need = {
    'Veículos e pilotagem': ['Dirigir carro', 'Andar de bicicleta'],
    'Fluidos e aerodinâmica': ['Aerodinâmica', 'Hidrodinâmica'],
    'Radiação': ['Radioatividade'],
    'Costura e alfaiataria': ['Alfaiataria', 'Costura à máquina'],
    'Farmácia': ['Farmacologia clínica'],
    'Enfermagem': ['Fundamentos de enfermagem'],
    'Sistema judiciário': ['Direito internacional público', 'Organização do Judiciário brasileiro'],
    'Gramática': ['Sintaxe'],
    'Literatura': ['Literatura brasileira'],
  };
  for (const [area, topics] of Object.entries(need)) {
    assert.ok(byName[area], `área ausente: ${area}`);
    for (const t of topics) assert.ok(byName[area].topics.includes(t), `${area} sem ${t}`);
  }
});

test('Descobrir conhecimentos oferece veículos como carro, moto, avião, bicicleta e barco', () => {
  const text = SUG['Veículos e pilotagem'].toLowerCase();
  for (const w of ['moto', 'avião', 'bicicleta', 'barco', 'helicóptero', 'caminhão']) assert.ok(text.includes(w), `faltou ${w}`);
  const base = areas.find(a => a.name === 'Veículos e pilotagem').topics.join('|').toLowerCase();
  assert.ok(base.includes('dirigir carro') && base.includes('bicicleta'));
});

const NOVAS = ['Veículos e pilotagem', 'Costura e alfaiataria', 'Fluidos e aerodinâmica', 'Radiação', 'Farmácia', 'Enfermagem', 'Sistema judiciário', 'Gramática', 'Literatura'];
test('sugestões das áreas novas não se repetem nem duplicam tópicos do atlas', () => {
  for (const a of areas) {
    const sug = SUG[a.name];
    if (!sug || !NOVAS.includes(a.name)) continue;
    const list = sug.split('|');
    assert.equal(new Set(list.map(x => x.toLowerCase())).size, list.length, `sugestões repetidas em ${a.name}`);
    for (const t of a.topics) assert.ok(!list.some(x => x.toLowerCase() === t.toLowerCase()), `${a.name}: "${t}" já está no atlas e também nas sugestões`);
  }
  for (const k of Object.keys(SUG)) assert.ok(areas.some(a => a.name === k), `SUG sem área: ${k}`);
});

test('o servidor entrega quiz-data.js e o index o carrega antes do app', async () => {
  const { createServer } = require('../server.js');
  const server = createServer();
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  try {
    const res = await fetch(`http://127.0.0.1:${server.address().port}/quiz-data.js`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type'), /javascript/);
  } finally { server.close(); }
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.ok(html.indexOf('quiz-data.js') > 0 && html.indexOf('quiz-data.js') < html.indexOf('app.js'));
});
