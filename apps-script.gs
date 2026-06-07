const SPREADSHEET_ID = "1OO1th_f4baMH_eiR2ZmHLT2etz0ni8EqrFR3oIeUVD4";
const SHEET_NAME = "Sheet1";

function doPost(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  const data = JSON.parse(e.postData.contents || "{}");

  sheet.appendRow([
    data.submittedAt || new Date().toISOString(),
    data.name || "",
    data.attendance || "",
    data.page || "",
    data.userAgent || "",
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService
    .createTextOutput("Madi & Rizael RSVP endpoint is ready.")
    .setMimeType(ContentService.MimeType.TEXT);
}
