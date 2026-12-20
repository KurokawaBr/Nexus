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
function extractFunction(name) {
  const match = src.match(new RegExp(`function ${name}\\([^)]*\\)\\{[\\s\\S]*?\\n\\}`));
  assert.ok(match, `${name} não encontrado em app.js`);
  return match[0];
}
const RAW = sliceConst('RAW', '\n];');
const SUG = sliceConst('SUG', '};');
const AREA_HINTS = sliceConst('AREA_HINTS', '};');
const areas = RAW.flatMap(d => d.a.map(([name, topics]) => ({ dom: d.id, name, topics: topics.split('|') })));

function appHelpers() {
  const build = extractFunction('build');
  const areaTerms = extractFunction('areaTerms');
  const qzList = extractFunction('qzList');
  const classifyArea = extractFunction('classifyArea');
  const qzQuestions = sliceConst('qzQuestions', ';');
  const sandbox = {
    RAW, BRN: [], SUG, AREA_HINTS, window: { NEXUS_QUIZ: QUIZ },
    norm: s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(),
    slug: s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  };
  vm.createContext(sandbox);
  vm.runInContext(`${build}
function poolAll(){return Object.values(ITEMS).filter(it=>it.k==='area').map(it=>({n:it.n,aid:it.id,dom:it.dom}))}
${areaTerms}
${qzList}
${classifyArea}
const qzQuestions=${qzQuestions};
this.api={build,items:()=>ITEMS,qzList,qzQuestions,classifyArea};`, sandbox);
  sandbox.api.build([], []);
  return sandbox.api;
}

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

test('descoberta classifica sugestões conhecidas localmente e permite áreas próprias', () => {
  const api = appHelpers();
  assert.equal(api.classifyArea('Python'), 'digital/programacao');
  assert.equal(api.classifyArea('botânica'), 'natural/botanica');
  assert.equal(api.classifyArea('dengue'), api.classifyArea('dengue'));
  assert.equal(api.classifyArea('zxqv termo sem correspondência'), null);

  const area = { id: 'natural/custom/botanica-urbana', dom: 'natural', n: 'Botânica urbana', description: 'Cultivo de plantas em cidades.' };
  const topic = { id: `${area.id}/horta-em-varanda`, par: area.id, n: 'Horta em varanda', what: 'Cultivo de alimentos em espaços pequenos.' };
  api.build([topic], [area]);
  const items = api.items();
  assert.equal(items[area.id].k, 'area');
  assert.equal(items[area.id].dom, 'natural');
  assert.equal(items[topic.id].par, area.id);
  assert.equal(items[topic.id].what, topic.what);
});

test('cada quiz oferece perguntas distribuídas pelos cinco níveis pessoais', () => {
  const api = appHelpers();
  for (const area of areas) {
    const item = Object.values(api.items()).find(x => x.k === 'area' && x.n === area.name);
    const questions = api.qzList(item.id);
    assert.equal(questions.length, 5, `${area.name}: esperado quiz de 5 perguntas`);
    assert.deepEqual(questions.map(x => x.level), [1, 2, 3, 4, 5], `${area.name}: níveis ausentes ou fora de ordem`);
    assert.deepEqual(Array.from(api.qzQuestions(item.id, 1), x => x.level), [1, 2, 3]);
    assert.equal(api.qzQuestions(item.id, 3).length, 5, `${area.name}: o nível intermediário deve incluir todos os níveis próximos`);
    assert.deepEqual(Array.from(api.qzQuestions(item.id, 5), x => x.level), [3, 4, 5]);
    for (const { q } of questions) {
      assert.equal(q.length, 5);
      assert.equal(new Set(q.slice(1)).size, 4, `${area.name}: alternativas repetidas em "${q[0]}"`);
    }
  }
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

test('as áreas da classificação de conhecimento (exatas, biológicas e engenharias) estão no atlas', () => {
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const have = new Set(areas.flatMap(a => [a.name, ...a.topics]).map(norm));
  const need = ['Geometria e topologia', 'Astrofísica estelar', 'Física nuclear', 'Química analítica', 'Geofísica', 'Oceanografia biológica',
    'Genética vegetal', 'Paleobotânica', 'Zoologia aplicada', 'Histologia', 'Enzimologia', 'Fisiologia do esforço', 'Imunogenética',
    'Helmintologia de parasitos', 'Toxicologia', 'Teoria da computação', 'Lavra', 'Metalurgia física', 'Tecnologia química',
    'Tratamento de águas', 'Engenharia econômica', 'Fusão controlada', 'Operações de transportes', 'Máquinas marítimas',
    'Propulsão aeroespacial', 'Bioengenharia', 'Geotecnia', 'Telecomunicações', 'Processos de fabricação'];
  for (const n of need) assert.ok(have.has(norm(n)), `faltou ${n}`);
});

test('as áreas da classificação de conhecimento (saúde, agrárias, sociais, humanas, linguística e artes) estão no atlas', () => {
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const have = new Set(areas.flatMap(a => [a.name, ...a.topics]).map(norm));
  const need = ['Clínica médica', 'Psiquiatria', 'Odontologia', 'Ortodontia', 'Endodontia', 'Farmacognosia', 'Enfermagem obstétrica', 'Dietética',
    'Fonoaudiologia', 'Fisioterapia', 'Educação física', 'Agronomia', 'Fitossanidade', 'Silvicultura', 'Engenharia agrícola', 'Zootecnia',
    'Medicina veterinária', 'Aquicultura', 'Ciência e tecnologia de alimentos', 'Direito público', 'Administração', 'Economia internacional',
    'Paisagismo', 'Planejamento urbano e regional', 'Demografia', 'Biblioteconomia', 'Arquivologia', 'Museologia', 'Jornalismo e editoração',
    'Desenho industrial', 'Turismo', 'História da filosofia', 'Sociologia urbana', 'Arqueologia pré-histórica', 'Geografia humana',
    'Psicologia experimental', 'Teologia sistemática', 'Sociolinguística e dialetologia', 'Línguas clássicas', 'Literatura comparada',
    'Cerâmica', 'Dramaturgia', 'Engenharia têxtil', 'Engenharia cartográfica', 'Ciências atuariais', 'Diplomacia'];
  for (const n of need) assert.ok(have.has(norm(n)), `faltou ${n}`);
});
