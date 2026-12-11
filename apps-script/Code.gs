const SPREADSHEET_ID = "COLE_O_ID_DA_PLANILHA_AQUI";
const SHEET_NAME = "Inscricoes";
const HEADERS = ["Data", "Nome"];

function doPost(event) {
  const name = normalizeName(event && event.parameter ? event.parameter.name : "");

  if (name.length < 2 || name.length > 60) {
    return jsonResponse({ ok: false, code: "invalid_name" });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    if (SPREADSHEET_ID === "COLE_O_ID_DA_PLANILHA_AQUI") {
      throw new Error("Configure o identificador da planilha antes de publicar o serviço.");
    }
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);

    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
    }
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
    }

    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      const registeredNames = sheet
        .getRange(2, 2, lastRow - 1, 1)
        .getDisplayValues()
        .flat()
        .map((registeredName) => normalizeName(registeredName).toLocaleLowerCase());

      if (registeredNames.includes(name.toLocaleLowerCase())) {
        return jsonResponse({ ok: false, code: "duplicate" });
      }
    }

    const safeName = /^[=+\-@]/.test(name) ? "'" + name : name;
    sheet.appendRow([new Date(), safeName]);
    return jsonResponse({ ok: true });
  } catch (error) {
    console.error(error);
    return jsonResponse({ ok: false, code: "server_error" });
  } finally {
    lock.releaseLock();
  }
}

function normalizeName(value) {
  return String(value || "").trim().replace(/\s+/g, " ");
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
