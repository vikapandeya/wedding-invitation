/**
 * Guest log for the Vikash & Payal wedding invitation.
 * Paste this whole file into Google Sheets → Extensions → Apps Script, then Deploy → New deployment → Web app
 * (Execute as: Me, Who has access: Anyone). Copy the Web app URL into js/config.js → guestLog.sheetUrl.
 * Only you can see the sheet; the website can only ADD rows, it cannot read them.
 */
const HEADERS = ["Time (IST)", "What happened", "Name", "Device", "Link"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(5000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) { sheet.appendRow(HEADERS); sheet.setFrozenRows(1); sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold"); }
    let d = {};
    try { d = JSON.parse(e.postData.contents); } catch (err) {}
    // Keep text short and stop anything that looks like a spreadsheet formula
    const clean = (v, n) => { let s = String(v || "").slice(0, n); return /^[=+\-@]/.test(s) ? "'" + s : s; };
    sheet.appendRow([
      Utilities.formatDate(new Date(), "Asia/Kolkata", "dd MMM yyyy, hh:mm a"),
      clean(d.event, 40), clean(d.name, 80), clean(d.device, 20), clean(d.link, 200)
    ]);
  } finally { lock.releaseLock(); }
  return ContentService.createTextOutput("ok");
}

function doGet() { return ContentService.createTextOutput("Guest log is running."); }
