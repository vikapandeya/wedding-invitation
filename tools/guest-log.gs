/**
 * Guest log for the Vikash & Payal wedding invitation.
 * Paste this whole file into Google Sheets → Extensions → Apps Script, then Deploy → New deployment → Web app
 * (Execute as: Me, Who has access: Anyone). Copy the Web app URL into js/config.js → guestLog.sheetUrl.
 * Updating later: paste the new code, Save, then Deploy → Manage deployments → ✏️ → Version: New version → Deploy
 * (the URL stays the same).
 *
 * Tabs it keeps up to date:
 *   Log      – one row for everything that happens (visit, card made, download, share …)
 *   Visitors – one row per phone/computer: names used, number of visits, cards made, first & last visit,
 *              phone model (exact on Android, best guess on iPhone), OS, screen size, language
 * Only you can see the sheet; the website can only ADD rows, it cannot read them.
 */
const TZ = "Asia/Kolkata";
const LOG_HEAD = ["Time (IST)", "Visitor ID", "Visit #", "What happened", "Name", "Device", "Browser", "Link", "Phone model", "OS", "Screen", "Language"];
const VIS_HEAD = ["Visitor ID", "Name(s)", "Visits", "Cards made", "Device", "Browser", "First visit (IST)", "Last visit (IST)", "Phone model", "OS", "Screen", "Language"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(8000);
  try {
    let d = {};
    try { d = JSON.parse(e.postData.contents); } catch (err) {}
    // Keep text short and stop anything that looks like a spreadsheet formula
    const clean = (v, n) => { const s = String(v == null ? "" : v).replace(/[\r\n\t]+/g, " ").trim().slice(0, n); return /^[=+\-@]/.test(s) ? "'" + s : s; };
    const r = {
      event: clean(d.event, 40), name: clean(d.name, 80), device: clean(d.device, 20), browser: clean(d.browser, 24), link: clean(d.link, 200),
      model: clean(d.model, 60), os: clean(d.os, 24), screen: clean(d.screen, 16), lang: clean(d.lang, 12),
      vid: /^[A-Z0-9]{4,12}$/.test(String(d.vid || "")) ? String(d.vid) : "",
      visit: Math.max(0, Math.min(100000, parseInt(d.visit, 10) || 0))
    };
    const now = Utilities.formatDate(new Date(), TZ, "dd MMM yyyy, hh:mm a");
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    const log = tab(ss, "Log", LOG_HEAD);
    log.appendRow([now, r.vid, r.visit || "", r.event, r.name, r.device, r.browser, r.link, r.model, r.os, r.screen, r.lang]);

    if (r.vid) {
      const vis = tab(ss, "Visitors", VIS_HEAD);
      const hit = vis.getRange("A:A").createTextFinder(r.vid).matchEntireCell(true).findNext();
      const row = hit ? hit.getRow() : vis.getLastRow() + 1;
      const cur = hit ? vis.getRange(row, 1, 1, VIS_HEAD.length).getValues()[0] : [r.vid, "", 0, 0, "", "", now, now, "", "", "", ""];
      const names = String(cur[1] || "").split(", ").filter(String);
      const plain = r.name.replace(/^'/, "");
      if (plain && names.indexOf(plain) < 0) names.push(plain);
      cur[1] = names.join(", ").slice(0, 400);
      if (/^Opened/.test(r.event)) cur[2] = Math.max(Number(cur[2]) || 0, r.visit || (Number(cur[2]) || 0) + 1);
      if (r.event === "Created card") cur[3] = (Number(cur[3]) || 0) + 1;
      cur[4] = r.device || cur[4]; cur[5] = r.browser || cur[5]; cur[7] = now;
      cur[8] = r.model || cur[8]; cur[9] = r.os || cur[9]; cur[10] = r.screen || cur[10]; cur[11] = r.lang || cur[11];
      if (/^[=+\-@]/.test(cur[1])) cur[1] = "'" + cur[1];
      vis.getRange(row, 1, 1, VIS_HEAD.length).setValues([cur]);
    }
  } finally { lock.releaseLock(); }
  return ContentService.createTextOutput("ok");
}

// Get (or create) a tab with a bold, frozen header row
function tab(ss, name, head) {
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.appendRow(head); sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, head.length).setFontWeight("bold").setBackground("#F5E6C8");
    sh.setColumnWidths(1, head.length, 150);
  } else {
    // Older sheet: add any new header cells at the end (existing rows and columns are left untouched)
    const have = sh.getRange(1, 1, 1, Math.max(sh.getLastColumn(), 1)).getValues()[0].filter(String).length;
    if (have < head.length) sh.getRange(1, have + 1, 1, head.length - have).setValues([head.slice(have)])
      .setFontWeight("bold").setBackground("#F5E6C8");
  }
  return sh;
}

function doGet() { return ContentService.createTextOutput("Guest log is running."); }
