/**
 * Beija-Flor (demo): lógica pura de confirmação de turno.
 * Dados 100% fictícios. Sem dependência de planilha, e-mail ou serviço externo,
 * para poder ser testada em Node e colada no Google Apps Script.
 *
 * Regra: o moderador chega 30 minutos antes da primeira aula do dia.
 * Fontes de escala:
 *   1) grade semanal fixa (dia da semana -> turnos);
 *   2) exceções por data (sobrepõem a grade naquele dia).
 */

var ANTECEDENCIA_MIN = 30;

function paraMinutos(hhmm) {
  var p = String(hhmm).split(':');
  return parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
}

function deMinutos(min) {
  var h = Math.floor(min / 60), m = min % 60;
  return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
}

/** Turnos do dia: exceção por data vence a grade semanal. */
function turnosDoDia(dataISO, diaSemana, grade, excecoes) {
  var ex = excecoes.filter(function (e) { return e.data === dataISO; });
  if (ex.length) return ex;
  return grade.filter(function (g) { return g.dia === diaSemana; });
}

/** Horário de chegada de cada moderador: primeira aula do dia menos a antecedência. */
function chegadas(turnos) {
  var porModerador = {};
  turnos.forEach(function (t) {
    var ini = paraMinutos(t.inicio);
    var atual = porModerador[t.moderador];
    if (!atual || ini < atual.ini) {
      porModerador[t.moderador] = { ini: ini, unidade: t.unidade, turma: t.turma };
    }
  });
  return Object.keys(porModerador).sort().map(function (nome) {
    var x = porModerador[nome];
    return { moderador: nome, unidade: x.unidade, turma: x.turma, chegada: deMinutos(x.ini - ANTECEDENCIA_MIN) };
  });
}

/** Mensagem pronta, agrupada por unidade, ordenada por horário de chegada. */
function montarMensagem(dataISO, lista) {
  var porUnidade = {};
  lista.forEach(function (c) { (porUnidade[c.unidade] = porUnidade[c.unidade] || []).push(c); });
  var linhas = ['Confirmação de chegada, ' + dataISO];
  Object.keys(porUnidade).sort().forEach(function (u) {
    linhas.push('');
    linhas.push(u);
    porUnidade[u].sort(function (a, b) { return a.chegada < b.chegada ? -1 : a.chegada > b.chegada ? 1 : 0; })
      .forEach(function (c) { linhas.push('- ' + c.chegada + ' ' + c.moderador + ' (' + c.turma + ')'); });
  });
  return linhas.join('\n');
}

if (typeof module !== 'undefined') {
  module.exports = { paraMinutos: paraMinutos, deMinutos: deMinutos, turnosDoDia: turnosDoDia, chegadas: chegadas, montarMensagem: montarMensagem };
}
