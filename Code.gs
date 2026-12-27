const SPREADSHEET_ID = "1zzv8V8ZvKygiu5rL196DSVQwEBCJjCVHyFLPG-uiqkg";
const SHEET_ID = 0;
const COLUMNS = [
  { key: "nameOfPO", header: "Name of PO" },
  { key: "ps", header: "PS" },
  { key: "mo", header: "MO" },
  { key: "ub", header: "UB" }
];

function doGet() {
  return HtmlService.createHtmlOutputFromFile("index")
    .setTitle("Data Test Form");
}

function authorizeSheetAccess() {
  getDataSheet_();
  return "Google Sheet access confirmed.";
}

function submitResponse(values) {
  if (!values || typeof values !== "object") {
    throw new Error("Form data is missing or invalid.");
  }

  const row = COLUMNS.map(({ key, header }) => {
    const value = String(values[key] ?? "").trim();
    if (!value) {
      throw new Error(`${header} is required.`);
    }
    return /^[=+\\-@]/.test(value) ? `'${value}` : value;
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

  const actualHeaders = sheet.getRange(1, 1, 1, COLUMNS.length)
    .getDisplayValues()[0]
    .map((header) => header.trim());
  const expectedHeaders = COLUMNS.map(({ header }) => header);
  if (actualHeaders.some((header, index) => header !== expectedHeaders[index])) {
    throw new Error(`The first four cells in row 1 must be: ${expectedHeaders.join(", ")}.`);
  }

  return sheet;
}
