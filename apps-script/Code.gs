// Pegar en la hoja: Extensiones > Apps Script. Luego Implementar > Nueva implementación >
// Aplicación web (Ejecutar como: Yo, Acceso: Cualquier persona) y copiar la URL /exec.
function doPost(e) {
  var hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var encabezados = hoja.getRange(1, 1, 1, hoja.getLastColumn()).getValues()[0];
  var fila = encabezados.map(function (nombre) {
    var clave = String(nombre).trim();
    if (clave.toLowerCase() === 'fecha') return new Date();
    return e.parameter[clave] || '';
  });
  hoja.appendRow(fila);
  return ContentService.createTextOutput('ok');
}
