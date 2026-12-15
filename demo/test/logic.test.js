const assert = require('assert');
const fs = require('fs');
const path = require('path');
const L = require('../Logic.gs');

function csv(p) {
  const [cab, ...rows] = fs.readFileSync(path.join(__dirname, '..', 'data', p), 'utf8').trim().split('\n');
  const keys = cab.split(',');
  return rows.map(r => Object.fromEntries(r.split(',').map((v, i) => [keys[i], v])));
}
const grade = csv('grade_ficticia.csv');
const exc = csv('excecoes_ficticias.csv');

assert.strictEqual(L.deMinutos(L.paraMinutos('07:30') - 30), '07:00');

// segunda: usa a grade; chegada = primeira aula menos 30 min
let seg = L.chegadas(L.turnosDoDia('2026-12-14', 'seg', grade, exc));
assert.deepStrictEqual(seg.map(c => [c.moderador, c.chegada]), [['Moderador A', '07:00'], ['Moderador B', '07:00'], ['Moderador C', '13:00']]);

// terça com exceção por data: a exceção sobrepõe a grade
let ter = L.chegadas(L.turnosDoDia('2026-12-15', 'ter', grade, exc));
assert.deepStrictEqual(ter.map(c => [c.moderador, c.chegada]), [['Moderador B', '07:30'], ['Moderador C', '13:00']]);

const msg = L.montarMensagem('2026-12-14', seg);
console.log(msg);
console.log('\nOK: testes passaram');
