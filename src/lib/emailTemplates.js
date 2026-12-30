import {
    escapeHtml,
    sanitizeSingleLine,
    sanitizeMultiLine,
    safeExternalUrl,
    LIMITS,
} from "./security";

/* ================================
   EMAIL TEMPLATES
   Dua email untuk form kontak:
   1. buildOwnerEmail  -> notifikasi ke pemilik portfolio (Anda)
   2. buildSenderEmail -> balasan otomatis ke pengirim

   Catatan teknis:
   - Email client tidak mendukung CSS variable, @import, atau Tailwind,
     jadi warna ditulis langsung dan SELARAS dengan palet P1-P4 di
     styles/index.css. Jika palet berubah, ubah objek COLOR di bawah.
   - Layout memakai <table> dan style inline supaya konsisten di Gmail,
     Outlook, dan Apple Mail.
   - Semua input pengguna di-escape sebelum masuk HTML.
================================ */

const COLOR = {
    navy: "#131B2B", // P1
    steel: "#2F4A63", // P2
    blueGray: "#5B91A3", // P3
    mint: "#CFEAE0", // P4
    page: "#EEF3F5",
    card: "#FFFFFF",
    text: "#131B2B",
    muted: "#64748B",
    line: "#E2E8EC",
    quoteBg: "#F4F8F9",
};

const FONT =
    "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif";

const LOGO_URL = "https://yp-folio.vercel.app/images/profile/yp-logo-dark.svg";

const COPY = {
    id: {
        ownerPreheader: (name) => `Pesan baru dari ${name} lewat portfolio`,
        ownerEyebrow: "Pesan baru",
        ownerHeading: "Seseorang menghubungi Anda",
        labelName: "Nama",
        labelEmail: "Email",
        labelSubject: "Subjek",
        labelSent: "Diterima",
        labelMessage: "Isi pesan",
        replyCta: (name) => `Balas ke ${name}`,
        ownerFooter: "Dikirim otomatis dari formulir kontak portfolio.",
        noSubject: "(tanpa subjek)",
        ownerSubject: (name, subject) => `Pesan baru dari ${name}: ${subject}`,

        senderPreheader: "Pesan Anda sudah saya terima.",
        senderEyebrow: "Pesan diterima",
        senderHeading: (name) => `Terima kasih, ${name}`,
        senderIntro:
            "Pesan Anda sudah masuk. Saya biasanya membalas dalam 1-2 hari kerja, jadi tidak perlu mengirim ulang.",
        senderCopy: "Salinan pesan Anda",
        senderNext: "Jika ada hal mendesak, balas langsung email ini.",
        senderSign: "Salam hangat,",
        senderSubject: "Pesan Anda sudah diterima",
        senderFooter:
            "Email ini dikirim otomatis karena Anda mengisi formulir kontak di portfolio Yoga Pratama. Jika bukan Anda, abaikan saja.",
    },
    en: {
        ownerPreheader: (name) => `New message from ${name} via your portfolio`,
        ownerEyebrow: "New message",
        ownerHeading: "Someone reached out to you",
        labelName: "Name",
        labelEmail: "Email",
        labelSubject: "Subject",
        labelSent: "Received",
        labelMessage: "Message",
        replyCta: (name) => `Reply to ${name}`,
        ownerFooter: "Sent automatically from your portfolio contact form.",
        noSubject: "(no subject)",
        ownerSubject: (name, subject) => `New message from ${name}: ${subject}`,

        senderPreheader: "Your message has been received.",
        senderEyebrow: "Message received",
        senderHeading: (name) => `Thank you, ${name}`,
        senderIntro:
            "Your message has landed safely. I usually reply within 1-2 business days, so there is no need to send it again.",
        senderCopy: "A copy of your message",
        senderNext: "If it is urgent, just reply to this email.",
        senderSign: "Warm regards,",
        senderSubject: "Your message has been received",
        senderFooter:
            "You received this email because you submitted the contact form on Yoga Pratama's portfolio. If that was not you, you can ignore it.",
    },
};

function getCopy(lang) {
    return COPY[lang] ?? COPY.id;
}

function formatDate(date, lang) {
    try {
        return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "id-ID", {
            dateStyle: "full",
            timeStyle: "short",
            timeZone: "Asia/Jakarta",
        }).format(date);
    } catch {
        return date.toISOString();
    }
}

/* Bersihkan input sekali di sini (pertahanan berlapis), lalu escape saat render. */
function cleanInput({ name, email, subject, message }) {
    return {
        name: sanitizeSingleLine(name, LIMITS.name),
        email: sanitizeSingleLine(email, LIMITS.email),
        subject: sanitizeSingleLine(subject, LIMITS.subject),
        message: sanitizeMultiLine(message, LIMITS.message),
    };
}

function messageToHtml(message) {
    return escapeHtml(message).replace(/\n/g, "<br>");
}

/* ---------- Bagian layout bersama ---------- */

function shell({ lang, preheader, eyebrow, heading, body, footer }) {
    return `<!DOCTYPE html>
<html lang="${lang}" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${escapeHtml(heading)}</title>
<style>
  @media (max-width: 620px) {
    .container { width: 100% !important; }
    .px { padding-left: 20px !important; padding-right: 20px !important; }
    .stack { display: block !important; width: 100% !important; }
    .stack-label { padding-bottom: 2px !important; }
    .btn a { display: block !important; }
  }
  @media (prefers-color-scheme: dark) {
    .bg-page { background-color: #0E141F !important; }
    .bg-card { background-color: #1A2434 !important; }
    .bg-quote { background-color: #131B2B !important; }
    .t-main { color: #F5F7FA !important; }
    .t-muted { color: #A9B3C0 !important; }
    .line { border-color: #2A3748 !important; }
    .btn-link { background-color: #5B91A3 !important; color: #131B2B !important; }
    .t-link { color: #9CCBDB !important; }
  }
</style>
<style>
  /* Outlook.com dan aplikasi Outlook memberi atribut data-ogsc (teks) dan
     data-ogsb (latar) pada elemen saat mode gelap. */
  [data-ogsb] .bg-page { background-color: #0E141F !important; }
  [data-ogsb] .bg-card { background-color: #1A2434 !important; }
  [data-ogsb] .bg-quote { background-color: #131B2B !important; }
  [data-ogsc] .t-main { color: #F5F7FA !important; }
  [data-ogsc] .t-muted { color: #A9B3C0 !important; }
  [data-ogsc] .t-link { color: #9CCBDB !important; }
  [data-ogsb] .btn-link { background-color: #5B91A3 !important; }
  [data-ogsc] .btn-link { color: #131B2B !important; }
</style>
</head>
<body class="bg-page" style="margin:0;padding:0;background-color:${COLOR.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;font-size:1px;line-height:1px;">
  ${escapeHtml(preheader)}&#8199;&#847;&#8199;&#847;&#8199;&#847;
</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="bg-page" bgcolor="${COLOR.page}" style="background-color:${COLOR.page};">
  <tr>
    <td align="center" style="padding:32px 12px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="container" style="width:600px;max-width:600px;">

        <!-- Header -->
<tr>
  <td
    class="px"
    bgcolor="${COLOR.navy}"
    style="background-color:${COLOR.navy};background-image:linear-gradient(${COLOR.navy},${COLOR.navy});border-radius:16px 16px 0 0;padding:28px 36px;"
  >
    <table
      role="presentation"
      width="100%"
      cellpadding="0"
      cellspacing="0"
      border="0"
    >
      <tr>
        <!-- Logo dan nama portfolio -->
        <td valign="middle">
          <table
            role="presentation"
            cellpadding="0"
            cellspacing="0"
            border="0"
          >
            <tr>
              <td valign="middle" style="padding-right:12px;">
                <img
                  src="${LOGO_URL}"
                  width="38"
                  height="38"
                  alt="YP"
                  style="display:block;width:38px;height:38px;object-fit:contain;border:0;outline:none;text-decoration:none;"
                >
              </td>

              <td
                valign="middle"
                style="font-family:${FONT};font-size:18px;font-weight:700;letter-spacing:-0.2px;color:#FFFFFF;"
              >
                Yoga Pratama<span style="color:${COLOR.blueGray};">.</span>
              </td>
            </tr>
          </table>
        </td>

        <!-- Label email -->
        <td
          align="right"
          valign="middle"
          style="font-family:${FONT};font-size:12px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:${COLOR.mint};"
        >
          ${escapeHtml(eyebrow)}
        </td>
      </tr>
    </table>
  </td>
</tr>

<tr>
  <td
    bgcolor="${COLOR.blueGray}"
    style="height:4px;line-height:4px;font-size:4px;background-color:${COLOR.blueGray};background-image:linear-gradient(${COLOR.blueGray},${COLOR.blueGray});"
  >
    &nbsp;
  </td>
</tr>
        <!-- Body -->
        <tr>
          <td class="px bg-card" bgcolor="${COLOR.card}" style="background-color:${COLOR.card};padding:36px 36px 32px;font-family:${FONT};color:${COLOR.text};">
            <h1 class="t-main" style="margin:0 0 20px;font-family:${FONT};font-size:24px;line-height:1.3;font-weight:700;letter-spacing:-0.3px;color:${COLOR.text};">
              ${escapeHtml(heading)}
            </h1>
            ${body}
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td class="px bg-card line" bgcolor="${COLOR.card}" style="background-color:${COLOR.card};border-top:1px solid ${COLOR.line};border-radius:0 0 16px 16px;padding:20px 36px 24px;font-family:${FONT};font-size:12px;line-height:1.6;color:${COLOR.muted};">
            <span class="t-muted" style="color:${COLOR.muted};">${escapeHtml(footer)}</span>
          </td>
        </tr>

      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}

function detailRow(label, valueHtml, isLast = false) {
    return `<tr>
  <td class="stack stack-label t-muted line" valign="top" width="110" style="padding:13px 12px 10px 0;${isLast ? "" : `border-bottom:1px solid ${COLOR.line};`}font-family:${FONT};font-size:12px;font-weight:600;letter-spacing:0.8px;text-transform:uppercase;color:${COLOR.muted};">${escapeHtml(label)}</td>
  <td class="stack t-main line" valign="top" style="padding:10px 0;${isLast ? "" : `border-bottom:1px solid ${COLOR.line};`}font-family:${FONT};font-size:15px;line-height:1.5;color:${COLOR.text};">${valueHtml}</td>
</tr>`;
}

function quoteBlock(label, message) {
    return `<p class="t-muted" style="margin:28px 0 10px;font-family:${FONT};font-size:12px;font-weight:600;letter-spacing:0.8px;text-transform:uppercase;color:${COLOR.muted};">${escapeHtml(label)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
  <tr>
    <td class="bg-quote t-main" bgcolor="${COLOR.quoteBg}" style="background-color:${COLOR.quoteBg};border-left:4px solid ${COLOR.blueGray};border-radius:0 10px 10px 0;padding:18px 20px;font-family:${FONT};font-size:15px;line-height:1.7;color:${COLOR.text};word-break:break-word;">
      ${messageToHtml(message)}
    </td>
  </tr>
</table>`;
}

function button(href, label) {
    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" class="btn" style="margin-top:28px;">
  <tr>
    <td class="btn-link" style="background-color:${COLOR.steel};border-radius:10px;">
      <a href="${escapeHtml(href)}" class="btn-link" style="display:inline-block;padding:13px 26px;font-family:${FONT};font-size:15px;font-weight:600;color:#FFFFFF;text-decoration:none;border-radius:10px;background-color:${COLOR.steel};">${escapeHtml(label)}</a>
    </td>
  </tr>
</table>`;
}

/* ---------- 1. Email untuk pemilik portfolio ---------- */

export function buildOwnerEmail(input, { lang = "id", sentAt = new Date() } = {}) {
    const c = getCopy(lang);
    const data = cleanInput(input);
    const subject = data.subject || c.noSubject;
    const replyHref = `mailto:${encodeURIComponent(data.email)}?subject=${encodeURIComponent(`Re: ${subject}`)}`;
    const sent = formatDate(sentAt, lang);

    const body = `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid ${COLOR.line};" class="line">
  ${detailRow(c.labelName, escapeHtml(data.name))}
  ${detailRow(
      c.labelEmail,
      `<a href="${escapeHtml(replyHref)}" class="t-link" style="color:${COLOR.steel};text-decoration:none;font-weight:600;">${escapeHtml(data.email)}</a>`
  )}
  ${detailRow(c.labelSubject, escapeHtml(subject))}
  ${detailRow(c.labelSent, escapeHtml(sent), true)}
</table>
${quoteBlock(c.labelMessage, data.message)}
${button(replyHref, c.replyCta(data.name))}`;

    const html = shell({
        lang,
        preheader: c.ownerPreheader(data.name),
        eyebrow: c.ownerEyebrow,
        heading: c.ownerHeading,
        body,
        footer: c.ownerFooter,
    });

    const text = [
        c.ownerHeading,
        "",
        `${c.labelName}: ${data.name}`,
        `${c.labelEmail}: ${data.email}`,
        `${c.labelSubject}: ${subject}`,
        `${c.labelSent}: ${sent}`,
        "",
        `${c.labelMessage}:`,
        data.message,
        "",
        `${c.replyCta(data.name)}: ${replyHref}`,
        "",
        c.ownerFooter,
    ].join("\n");

    return {
        // Subjek dibersihkan dari CR/LF di cleanInput -> aman dari header injection.
        subject: sanitizeSingleLine(c.ownerSubject(data.name, subject), 200),
        replyTo: data.email,
        html,
        text,
    };
}

/* ---------- 2. Balasan otomatis untuk pengirim ---------- */

export function buildSenderEmail(
    input,
    { lang = "id", ownerName = "Yoga Pratama", socials = [] } = {}
) {
    const c = getCopy(lang);
    const data = cleanInput(input);
    const firstName = data.name.split(" ")[0] || data.name;

    const socialLinks = socials
        .map((social) => ({
            name: sanitizeSingleLine(social.name, 40),
            url: safeExternalUrl(social.url),
        }))
        .filter((social) => social.url && !social.url.startsWith("mailto:"))
        .map(
            (social) =>
                `<a href="${escapeHtml(social.url)}" class="t-link" style="color:${COLOR.steel};font-weight:600;text-decoration:none;">${escapeHtml(social.name)}</a>`
        )
        .join(`<span style="color:${COLOR.muted};"> &nbsp;/&nbsp; </span>`);

    const body = `
<p class="t-main" style="margin:0 0 4px;font-family:${FONT};font-size:16px;line-height:1.7;color:${COLOR.text};">${escapeHtml(c.senderIntro)}</p>
${quoteBlock(c.senderCopy, data.message)}
<p class="t-main" style="margin:28px 0 0;font-family:${FONT};font-size:15px;line-height:1.7;color:${COLOR.text};">${escapeHtml(c.senderNext)}</p>
<p class="t-main" style="margin:24px 0 0;font-family:${FONT};font-size:15px;line-height:1.6;color:${COLOR.text};">
  ${escapeHtml(c.senderSign)}<br>
  <strong style="font-size:16px;">${escapeHtml(ownerName)}</strong>
</p>
${socialLinks ? `<p style="margin:14px 0 0;font-family:${FONT};font-size:14px;line-height:1.6;">${socialLinks}</p>` : ""}`;

    const html = shell({
        lang,
        preheader: c.senderPreheader,
        eyebrow: c.senderEyebrow,
        heading: c.senderHeading(firstName),
        body,
        footer: c.senderFooter,
    });

    const text = [
        c.senderHeading(firstName),
        "",
        c.senderIntro,
        "",
        `${c.senderCopy}:`,
        data.message,
        "",
        c.senderNext,
        "",
        c.senderSign,
        ownerName,
        "",
        c.senderFooter,
    ].join("\n");

    return {
        subject: c.senderSubject,
        to: data.email,
        html,
        text,
    };
}