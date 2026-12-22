// Sends the demo booking email. Deploy at https://script.google.com:
// Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone.
// Put the web app URL in VITE_BOOKING_REPLY_URL and redeploy the site.
const BOOKING_LINK = "https://codex1.zohobookings.com/5017140000000041070";

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const email = String(data.email || "").trim().toLowerCase();
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return done();
  const first = String(data.first_name || "");
  const name = /^[\p{L}\p{M}'’-]{1,30}$/u.test(first) ? first : "there";

  // One email per address every 6 hours, to limit misuse of the form.
  const cache = CacheService.getScriptCache();
  if (cache.get(email)) return done();
  cache.put(email, "1", 21600);

  MailApp.sendEmail({
    to: email,
    subject: "Pick a time for your demo",
    name: "CodeX",
    replyTo: "info@codexng.com",
    body: "Hi " + name + ",\n\nPick a demo time: " + BOOKING_LINK,
    htmlBody: "<p>Hi " + name.replace(/'/g, "&#39;") + ",</p>"
      + "<p>Thank you for asking for a demo. Please choose the date and time that suit you:</p>"
      + '<p><a href="' + BOOKING_LINK + '">Pick a demo time</a></p>'
      + "<p>The demo is online. Your booking confirmation will carry the link to join.</p>"
      + "<p>If you did not ask for a demo, you can ignore this email.</p><p>The CodeX team</p>",
  });
  return done();
}

function done() {
  return ContentService.createTextOutput("ok");
}
