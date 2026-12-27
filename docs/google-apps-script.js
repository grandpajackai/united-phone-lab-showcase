/**
 * United Phone Lab — Google Apps Script lead receiver
 *
 * 1. Create a Google Sheet and copy its ID from the URL.
 * 2. Paste this file into Extensions → Apps Script.
 * 3. Set SHEET_ID and OWNER_EMAIL below.
 * 4. Deploy → New deployment → Web app.
 *    Execute as: Me
 *    Who has access: Anyone
 * 5. Copy the web app URL into assets/config.js as leadEndpoint.
 *
 * The website POSTs JSON with:
 * name, phone, phone_display, device, model, issue, service_option,
 * page, landing_page, gclid, gbraid, wbraid,
 * utm_source, utm_medium, utm_campaign, utm_term, utm_content,
 * submitted_at, language
 */

const SHEET_ID = "PASTE_GOOGLE_SHEET_ID_HERE";
const OWNER_EMAIL = "PASTE_OWNER_EMAIL_HERE";
const SHEET_NAME = "Leads";

const HEADERS = [
  "submitted_at",
  "name",
  "phone",
  "phone_display",
  "device",
  "model",
  "issue",
  "service_option",
  "page",
  "landing_page",
  "gclid",
  "gbraid",
  "wbraid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "language"
];

function doPost(e) {
  try {
    const data = JSON.parse((e.postData && e.postData.contents) || "{}");
    const sheet = getSheet_();
    sheet.appendRow(HEADERS.map(function (key) { return data[key] || ""; }));

    if (OWNER_EMAIL && OWNER_EMAIL.indexOf("@") !== -1) {
      MailApp.sendEmail({
        to: OWNER_EMAIL,
        subject: "New United Phone Lab quote: " + (data.device || "device") + " · " + (data.name || "customer"),
        body: HEADERS.map(function (key) { return key + ": " + (data[key] || ""); }).join("\n")
      });
    }

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function doGet() {
  return json_({ ok: true, service: "united-phone-lab-leads" });
}

function getSheet_() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  return sheet;
}

function json_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
