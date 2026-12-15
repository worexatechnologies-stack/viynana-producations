// api/contact.js - Production Serverless Function for Vercel Deployments
const nodemailer = require("nodemailer");

const escapeHtml = (value) =>
  String(value || "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);

module.exports = async function handler(req, res) {
  // 1. Universal CORS Configuration for live domain and previews
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS,PATCH,DELETE,POST,PUT");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization"
  );

  // 2. Preflight OPTIONS request
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  // 3. Health check GET request
  if (req.method === "GET") {
    return res.status(200).json({
      status: "ok",
      service: "Viyana Productions Contact API",
      timestamp: new Date().toISOString(),
    });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ success: false, error: "Method not allowed" });
  }

  // 4. Safe Payload Extraction
  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const { name, email, phone, service, message } = body || {};

  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ success: false, error: "Name is required." });
  }
  if (!phone || typeof phone !== "string" || !phone.trim()) {
    return res.status(400).json({ success: false, error: "Phone number is required." });
  }
  if (!message || typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ success: false, error: "Message is required." });
  }

  // Security: Max character length validation
  if (name.length > 100) {
    return res.status(400).json({ success: false, error: "Name must be under 100 characters." });
  }
  if (phone.length > 30) {
    return res.status(400).json({ success: false, error: "Phone number must be under 30 characters." });
  }
  if (message.length > 3000) {
    return res.status(400).json({ success: false, error: "Message must be under 3000 characters." });
  }
  if (email && (typeof email !== "string" || email.length > 120)) {
    return res.status(400).json({ success: false, error: "Email must be under 120 characters." });
  }
  if (service && (typeof service !== "string" || service.length > 100)) {
    return res.status(400).json({ success: false, error: "Service must be under 100 characters." });
  }

  // Security: Strip control / newline characters to eliminate email header injection
  const cleanHeader = (val, max = 100) =>
    String(val || "")
      .replace(/[\r\n\t]/g, " ")
      .trim()
      .slice(0, max);

  const safeName = cleanHeader(name, 100);
  const safePhone = cleanHeader(phone, 30);
  const safeService = cleanHeader(service || "General Inquiry", 100);
  const safeEmail = email ? cleanHeader(email, 120) : "";

  if (safeEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(safeEmail)) {
    return res.status(400).json({ success: false, error: "Please enter a valid email address." });
  }

  // 5. SMTP Configuration (Hostinger defaults; configure SMTP_PASS in hosting environment)
  const smtpHost = process.env.SMTP_HOST || "smtp.hostinger.com";
  const smtpPort = parseInt(process.env.SMTP_PORT || "465", 10);
  const smtpSecure = process.env.SMTP_SECURE !== "false";
  const smtpUser = (process.env.SMTP_USER || "info@viyana.productions").trim();
  const smtpPass = (process.env.SMTP_PASS || "").replace(/^["']|["']$/g, "").trim();
  const receiverEmail = (process.env.CONTACT_RECEIVER_EMAIL || "info@viyana.productions").trim();
  const rawFromName = process.env.SMTP_FROM_NAME || "Viyana Productions Web";
  const fromName = rawFromName.replace(/^["']|["']$/g, "").trim();

  if (!smtpUser || !smtpPass) {
    return res.status(502).json({
      success: false,
      error: "SMTP credentials are not configured on the server. Please reach us directly via WhatsApp or info@viyana.productions.",
    });
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 10000,
  });

  const formattedDate = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "full",
    timeStyle: "short",
  });

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
</head>
<body style="margin:0;padding:0;background-color:#0c0d0e;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#ededed;">
  <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;margin:30px auto;background-color:#141517;border:1px solid #282828;border-radius:16px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,0.5);">
    <tr>
      <td style="padding:36px 36px 24px 36px;background:linear-gradient(180deg,#1c1d20 0%,#141517 100%);border-bottom:1px solid #282828;">
        <span style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:#888888;display:block;margin-bottom:6px;">NEW INCOMING INQUIRY</span>
        <h1 style="margin:0;font-size:24px;font-weight:700;color:#ffffff;letter-spacing:-0.5px;">VIYANA PRODUCTIONS</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:32px 36px;">
        <table border="0" cellpadding="0" cellspacing="0" width="100%">
          <tr>
            <td style="padding-bottom:24px;">
              <div style="display:inline-block;background-color:#ffffff;color:#000000;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;padding:6px 14px;border-radius:20px;">${escapeHtml(service || "General Inquiry")}</div>
            </td>
          </tr>
          <tr>
            <td>
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:#1a1b1e;border:1px solid #2d2e32;border-radius:10px;margin-bottom:24px;">
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #242528;width:30%;color:#888888;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Name</td>
                  <td style="padding:14px 18px;border-bottom:1px solid #242528;color:#ffffff;font-size:14px;font-weight:600;">${escapeHtml(name)}</td>
                </tr>
                ${email ? `<tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #242528;color:#888888;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Email</td>
                  <td style="padding:14px 18px;border-bottom:1px solid #242528;color:#ffffff;font-size:14px;"><a href="mailto:${escapeHtml(email)}" style="color:#ffffff;text-decoration:underline;">${escapeHtml(email)}</a></td>
                </tr>` : ""}
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #242528;color:#888888;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Phone</td>
                  <td style="padding:14px 18px;border-bottom:1px solid #242528;color:#ffffff;font-size:14px;"><a href="tel:${escapeHtml(phone)}" style="color:#ffffff;text-decoration:none;">${escapeHtml(phone)}</a></td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;color:#888888;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Received</td>
                  <td style="padding:14px 18px;color:#aaaaaa;font-size:13px;">${formattedDate} (IST)</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td>
              <span style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:2px;color:#888888;display:block;margin-bottom:8px;">Project Brief / Message:</span>
              <div style="background-color:#0e0f11;border:1px solid #282828;border-left:3px solid #ffffff;padding:18px;border-radius:8px;color:#dddddd;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(message)}</div>
            </td>
          </tr>
          <tr>
            <td style="padding-top:30px;text-align:center;">
              ${email ? `<a href="mailto:${escapeHtml(email)}?subject=Re:%20Inquiry%20from%20Viyana%20Productions%20Website" style="display:inline-block;background-color:#ffffff;color:#000000;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;padding:14px 30px;border-radius:30px;text-decoration:none;">Reply to ${escapeHtml(name)} &rarr;</a>` : `<a href="tel:${escapeHtml(phone)}" style="display:inline-block;background-color:#ffffff;color:#000000;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;padding:14px 30px;border-radius:30px;text-decoration:none;">Call ${escapeHtml(name)} &rarr;</a>`}
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:20px 36px;background-color:#0e0f11;border-top:1px solid #242528;text-align:center;color:#666666;font-size:11px;letter-spacing:0.5px;">
        This notification was generated automatically from the contact form on viyana.productions.
      </td>
    </tr>
  </table>
</body>
</html>`;

  const textContent = `New Project Enquiry — Viyana Productions
------------------------------------------
Service: ${safeService}
Name: ${safeName}
${safeEmail ? `Email: ${safeEmail}\n` : ""}Phone: ${safePhone}
Received: ${formattedDate} (IST)

Message:
${message}
------------------------------------------
${safeEmail ? `Reply to: ${safeEmail}` : `Call: ${safePhone}`}`;

  try {
    await transporter.sendMail({
      from: `"${fromName}" <${smtpUser}>`,
      to: receiverEmail,
      ...(safeEmail ? { replyTo: safeEmail } : {}),
      subject: `New Project Inquiry: ${safeName} [${safeService}]`,
      text: textContent,
      html: htmlContent,
    });

    return res.status(200).json({
      success: true,
      message: "Your message has been sent successfully. Our team will contact you shortly.",
    });
  } catch (error) {
    console.error("Vercel Serverless Contact API Dispatch Error:", error);
    return res.status(502).json({
      success: false,
      error: "Unable to deliver email notification right now. Please reach us directly via WhatsApp or info@viyana.productions.",
    });
  }
};
