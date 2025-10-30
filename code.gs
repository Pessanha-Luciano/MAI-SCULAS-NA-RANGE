function onEdit(){

  var planilha = SpreadsheetApp.getActiveSpreadsheet();
  var abaAtiva = planilha.getActiveSheet();
  var faixa = abaAtiva.getRange("S14:S2000");
  var valores = faixa.getValues();

  for (var i = 0; i < valores.length; i++) {
    for (var j = 0; j < valores[i].length; j++) {
      if (typeof valores[i][j] === "string") {
        valores[i][j] = valores[i][j].toUpperCase();
      }
    }
  }

  faixa.setValues(valores);
}
