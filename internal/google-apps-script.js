/**
 * United Phone Lab — Google Apps Script lead receiver
 *
 * This file is an internal setup note. It is not linked from the public site.
 * GitHub Pages served from the repo root can still publish any committed file
 * if someone requests the URL directly.
 *
 * 1. Create a Google Sheet and copy its ID from the URL.
 * 2. Paste this file into Extensions → Apps Script.
 * 3. Set SHEET_ID and OWNER_EMAIL below.
 * 4. Deploy → New deployment → Web app.
 *    Execute as: Me
 *    Who has access: Anyone
 * 5. Copy the web app URL into assets/config.js as leadEndpoint.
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
    const row = HEADERS.map(function (key) {
      return sanitizeCell_(key, data[key]);
    });
    sheet.appendRow(row);
    formatPhoneColumns_(sheet);

    try {
      if (OWNER_EMAIL && OWNER_EMAIL.indexOf("@") !== -1) {
        MailApp.sendEmail({
          to: OWNER_EMAIL,
          subject: "New United Phone Lab quote: " + (data.device || "device") + " · " + (data.name || "customer"),
          body: readableEmail_(data)
        });
      }
    } catch (mailErr) {
      console.error("Lead saved, but email failed: " + mailErr);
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
  formatPhoneColumns_(sheet);
  return sheet;
}

function sanitizeCell_(key, value) {
  var text = value == null ? "" : String(value);
  if (key === "phone" || key === "phone_display") {
    return "'" + text.replace(/^'/, "");
  }
  if (/^[=+\-@]/.test(text)) {
    return "'" + text;
  }
  return text;
}

function formatPhoneColumns_(sheet) {
  var lastRow = Math.max(sheet.getLastRow(), 1);
  sheet.getRange(1, 3, lastRow, 2).setNumberFormat("@");
}

function readableEmail_(data) {
  return [
    "New quote request from the United Phone Lab website",
    "",
    "Name: " + (data.name || ""),
    "Phone: " + (data.phone_display || data.phone || ""),
    "Device: " + (data.device || ""),
    "Model: " + (data.model || "(not provided)"),
    "Issue: " + (data.issue || ""),
    "Service option: " + (data.service_option || ""),
    "",
    "Page: " + (data.page || ""),
    "Landing page: " + (data.landing_page || ""),
    "Language: " + (data.language || ""),
    "Submitted: " + (data.submitted_at || ""),
    "",
    "Google click ID: " + (data.gclid || ""),
    "GBRAID: " + (data.gbraid || ""),
    "WBRAID: " + (data.wbraid || ""),
    "UTM source: " + (data.utm_source || ""),
    "UTM medium: " + (data.utm_medium || ""),
    "UTM campaign: " + (data.utm_campaign || ""),
    "UTM term: " + (data.utm_term || ""),
    "UTM content: " + (data.utm_content || "")
  ].join("\n");
}

function json_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
