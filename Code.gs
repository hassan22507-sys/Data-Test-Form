const SPREADSHEET_ID = "1zzv8V8ZvKygiu5rL196DSVQwEBCJjCVHyFLPG-uiqkg";
const SHEET_ID = 0;

function doGet(e) {
  const action = e && e.parameter ? e.parameter.action : "";
  if (!action) {
    return HtmlService.createHtmlOutputFromFile("index")
      .setTitle("Data Test Form");
  }

  const callback = e.parameter.callback || "callback";
  if (!/^[$A-Z_a-z][$\w]*$/.test(callback)) {
    return jsonpError_("Invalid callback.", callback);
  }

  try {
    let result;
    if (action === "getHeaders") {
      result = { ok: true, data: getHeaders() };
    } else if (action === "submit") {
      const values = JSON.parse(e.parameter.values || "[]");
      submitResponse(values);
      result = { ok: true, data: { saved: true } };
    } else {
      throw new Error("Unknown action.");
    }
    return ContentService.createTextOutput(`${callback}(${JSON.stringify(result)});`)
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  } catch (error) {
    return jsonpError_(error && error.message ? error.message : "Request failed.", callback);
  }
}

function jsonpError_(message, callback) {
  const safeCallback = /^[$A-Z_a-z][$\w]*$/.test(callback) ? callback : "callback";
  const result = { ok: false, error: String(message) };
  return ContentService.createTextOutput(`${safeCallback}(${JSON.stringify(result)});`)
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}

function authorizeSheetAccess() {
  getHeaders();
  return "Google Sheet access confirmed.";
}

function getHeaders() {
  const sheet = getDataSheet_();
  const lastColumn = sheet.getLastColumn();
  if (lastColumn < 1) {
    throw new Error("The first row does not contain any headers.");
  }

  const headers = sheet.getRange(1, 1, 1, lastColumn)
    .getDisplayValues()[0]
    .map((header) => String(header).trim());

  while (headers.length && !headers[headers.length - 1]) {
    headers.pop();
  }
  if (!headers.length) {
    throw new Error("The first row does not contain any headers.");
  }
  if (headers.some((header) => !header)) {
    throw new Error("Header names cannot contain gaps.");
  }

  return headers;
}

function submitResponse(values) {
  if (!Array.isArray(values)) {
    throw new Error("Form data is missing or invalid.");
  }

  const headers = getHeaders();
  if (values.length !== headers.length) {
    throw new Error("The submitted fields do not match the sheet headers.");
  }

  const row = headers.map((header, index) => {
    const value = String(values[index] ?? "").trim();
    if (!value) {
      throw new Error(`${header} is required.`);
    }
    return /^[=+\-@]/.test(value) ? `'${value}` : value;
  });

  const sheet = getDataSheet_();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }

  return { saved: true };
}

function getDataSheet_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetById(SHEET_ID);
  if (!sheet) {
    throw new Error(`Could not find the sheet tab with ID ${SHEET_ID}.`);
  }
  return sheet;
}
