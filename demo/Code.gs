/**
 * Beija-Flor (demo): ponto de entrada do Google Apps Script.
 * Lê duas abas fictícias ("Grade" e "Excecoes") e envia a mensagem por e-mail.
 * Cole Logic.gs e este arquivo no editor do Apps Script e crie um gatilho diário.
 */
function enviarConfirmacaoDoDia() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var grade = lerAba_(ss.getSheetByName('Grade'));
  var excecoes = lerAba_(ss.getSheetByName('Excecoes'));
  var hoje = new Date();
  var dataISO = Utilities.formatDate(hoje, 'America/Sao_Paulo', 'yyyy-MM-dd');
  var dia = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'][hoje.getDay()];
  var turnos = turnosDoDia(dataISO, dia, grade, excecoes);
  var msg = montarMensagem(dataISO, chegadas(turnos));
  MailApp.sendEmail(Session.getActiveUser().getEmail(), 'Confirmação de chegada ' + dataISO, msg);
}

function lerAba_(aba) {
  var v = aba.getDataRange().getValues();
  var cab = v.shift();
  return v.map(function (linha) {
    var o = {};
    cab.forEach(function (c, i) { o[c] = String(linha[i]); });
    return o;
  });
}
