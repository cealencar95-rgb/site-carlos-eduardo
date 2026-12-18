/**
 * Recebe os leads do formulário do site e grava na planilha "Leads do site - carloseduardoads.com.br".
 * Fica no Apps Script da própria planilha (Extensões > Apps Script) e é publicado como App da Web:
 *   Executar como: Eu  |  Quem pode acessar: Qualquer pessoa
 * A URL /exec gerada vai no index.html (constante LEADS_URL).
 * Este arquivo é só cópia de referência: o que vale é o que está no Apps Script.
 */
var ABA = 'Leads';
var AVISAR_POR_EMAIL = true; // manda um e-mail pra conta dona da planilha a cada lead

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.site_url_2) return resposta({ ok: true }); // campo escondido: só robô preenche
    if (!d.nome || !(d.email || d.celular)) return resposta({ ok: false });

    // corta tamanho e impede que um texto vire fórmula na planilha
    var limpo = function (v) { return String(v == null ? '' : v).slice(0, 300).replace(/^[=+\-@]/, "'$&"); };
    var linha = [
      new Date(), limpo(d.nome), limpo(d.nicho), limpo(d.faturamento), limpo(d.investiu), limpo(d.reuniao),
      limpo(d.email), limpo(d.celular), limpo(d.botao), limpo(d.pagina),
      limpo(d.utm_source), limpo(d.utm_medium), limpo(d.utm_campaign), limpo(d.utm_content), limpo(d.utm_term),
      limpo(d.gclid), limpo(d.fbclid), 'Novo'
    ];
    SpreadsheetApp.getActive().getSheetByName(ABA).appendRow(linha);

    if (AVISAR_POR_EMAIL) {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(),
        'Novo lead no site: ' + linha[1] + ' (' + linha[2] + ')',
        'Nome: ' + linha[1] + '\nNicho: ' + linha[2] + '\nFaturamento: ' + linha[3] +
        '\nJá investiu em tráfego: ' + linha[4] + '\nReunião de 20 min: ' + linha[5] +
        '\nE-mail: ' + linha[6] + '\nCelular: ' + linha[7] +
        '\nOrigem: ' + (linha[10] || 'direto') + ' / ' + (linha[12] || '-') +
        '\n\nPlanilha: ' + SpreadsheetApp.getActive().getUrl());
    }
    return resposta({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return resposta({ ok: true, servico: 'leads do site' }); }

function resposta(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
