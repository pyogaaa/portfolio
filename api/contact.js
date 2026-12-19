import dns from "node:dns/promises";
import nodemailer from "nodemailer";

/* Format dasar: ada @, domain bertitik, TLD minimal 2 huruf */
const EMAIL_REGEX = /^[^\s@]+@([a-z0-9-]+\.)+[a-z]{2,}$/i;

/* Email sementara (disposable). Daftar ini tidak lengkap, tambah sesuai kebutuhan. */
const BLOCKED_DOMAINS = new Set([
    "mailinator.com",
    "guerrillamail.com",
    "guerrillamail.net",
    "10minutemail.com",
    "tempmail.com",
    "temp-mail.org",
    "yopmail.com",
    "trashmail.com",
    "sharklasers.com",
    "getnada.com",
    "throwawaymail.com",
    "dispostable.com",
    "maildrop.cc",
    "fakeinbox.com",
]);

/* Salah ketik yang umum pada domain populer -> domain yang benar */
const TYPO_DOMAINS = new Map([
    ["gmial.com", "gmail.com"],
    ["gmai.com", "gmail.com"],
    ["gamil.com", "gmail.com"],
    ["gmail.co", "gmail.com"],
    ["gmail.con", "gmail.com"],
    ["gmil.com", "gmail.com"],
    ["gmaill.com", "gmail.com"],
    ["yahooo.com", "yahoo.com"],
    ["yaho.com", "yahoo.com"],
    ["hotmial.com", "hotmail.com"],
    ["hotmal.com", "hotmail.com"],
    ["outlok.com", "outlook.com"],
]);

function cleanInput(value) {
    return value
        .trim()
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}

function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (char) => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
        };

        return entities[char];
    });
}

function isValidString(value, min, max) {
    return (
        typeof value === "string" &&
        value.trim().length >= min &&
        value.trim().length <= max
    );
}

/*
   Mengecek apakah domain email benar-benar bisa menerima surat
   (punya MX record, atau minimal A record).
   Jika DNS error sementara (timeout, dll) dianggap lolos,
   supaya pesan asli tidak ikut terblokir.
*/
async function domainCanReceiveMail(domain) {
    try {
        const records = await dns.resolveMx(domain);

        return records.some(
            (record) => record.exchange && record.exchange !== "."
        );
    } catch (error) {
        if (error.code === "ENODATA") {
            try {
                const addresses = await dns.resolve4(domain);

                return addresses.length > 0;
            } catch (fallbackError) {
                return !["ENODATA", "ENOTFOUND"].includes(
                    fallbackError.code
                );
            }
        }

        return error.code !== "ENOTFOUND";
    }
}

/*
   Memeriksa email dan mengembalikan alasan yang jelas.
   { ok: true }
   { ok: false, reason: "format" | "disposable" | "typo" | "no_mail",
     domain?, suggestion? }
*/
async function checkEmail(rawEmail) {
    if (typeof rawEmail !== "string") {
        return { ok: false, reason: "format" };
    }

    const email = cleanInput(rawEmail);

    if (
        email.length < 3 ||
        email.length > 254 ||
        !EMAIL_REGEX.test(email)
    ) {
        return { ok: false, reason: "format" };
    }

    const domain = email.split("@")[1].toLowerCase();

    if (BLOCKED_DOMAINS.has(domain)) {
        return { ok: false, reason: "disposable", domain };
    }

    if (TYPO_DOMAINS.has(domain)) {
        return {
            ok: false,
            reason: "typo",
            domain,
            suggestion: TYPO_DOMAINS.get(domain),
        };
    }

    if (!(await domainCanReceiveMail(domain))) {
        return { ok: false, reason: "no_mail", domain };
    }

    return { ok: true };
}

function invalidEmailResponse(res, check) {
    return res.status(400).json({
        message: "Invalid email address.",
        code: "invalid_email",
        reason: check.reason,
        domain: check.domain,
        suggestion: check.suggestion,
    });
}

export default async function handler(req, res) {
    // Request GET (misalnya dibuka langsung di browser)
    if (req.method === "GET") {
        res.setHeader("Allow", "POST, OPTIONS");

        return res.status(405).json({
            message: "Method not allowed.",
        });
    }

    const origin = req.headers.origin;
    const host = req.headers["x-forwarded-host"] || req.headers.host;

    const productionOrigin = (
        process.env.SITE_URL || ""
    ).replace(/\/$/, "");

    const allowedOrigins = [
        productionOrigin,
        host ? `https://${host}` : "",
        "http://localhost:4173",
        "http://localhost:5173",
    ].filter(Boolean);

    if (!origin || !allowedOrigins.includes(origin)) {
        return res.status(403).json({
            message: "Forbidden request.",
        });
    }

    // CORS
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Access-Control-Max-Age", "86400");

    if (req.method === "OPTIONS") {
        return res.status(204).end();
    }

    if (req.method !== "POST") {
        res.setHeader("Allow", "POST, OPTIONS");

        return res.status(405).json({
            message: "Method not allowed.",
        });
    }

    try {
        const body = req.body || {};

        // Mode cek email saja (dipakai form saat kolom email ditinggalkan)
        if (body.checkEmail === true) {
            const check = await checkEmail(body.email);

            return res.status(200).json({
                valid: check.ok,
                reason: check.reason,
                domain: check.domain,
                suggestion: check.suggestion,
            });
        }

        const {
            name,
            email,
            subject,
            message,
            website,
        } = body;

        // Honeypot anti-spam
        if (typeof website !== "string" || website.length > 0) {
            return res.status(200).json({
                message: "Message received.",
            });
        }

        // Validate input
        if (
            !isValidString(name, 2, 80) ||
            !isValidString(email, 3, 254) ||
            !isValidString(subject, 3, 120) ||
            !isValidString(message, 10, 5000)
        ) {
            return res.status(400).json({
                message: "Please check your input.",
            });
        }

        const safeName = cleanInput(name);
        const safeEmail = cleanInput(email);
        const safeSubject = cleanInput(subject);
        const safeMessage = cleanInput(message);

        // Prevent email header injection
        if (/[\r\n]/.test(safeEmail + safeSubject + safeName)) {
            return res.status(400).json({
                message: "Invalid input.",
            });
        }

        // Email: format, domain sementara, salah ketik, lalu kemampuan menerima surat
        const emailCheck = await checkEmail(safeEmail);

        if (!emailCheck.ok) {
            return invalidEmailResponse(res, emailCheck);
        }

        const gmailUser = process.env.GMAIL_USER;
        const gmailPassword = process.env.GMAIL_APP_PASSWORD;

        if (!gmailUser || !gmailPassword) {
            console.error("Gmail credentials are not configured.");

            return res.status(500).json({
                message: "Email service is not configured.",
            });
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: gmailUser,
                pass: gmailPassword,
            },
        });

        // Escape all user-provided content before inserting into HTML
        const htmlName = escapeHtml(safeName);
        const htmlEmail = escapeHtml(safeEmail);
        const htmlSubject = escapeHtml(safeSubject);
        const htmlMessage = escapeHtml(safeMessage).replace(/\n/g, "<br>");

        const currentDate = new Intl.DateTimeFormat("en-US", {
            dateStyle: "full",
            timeStyle: "short",
            timeZone: "Asia/Jakarta",
        }).format(new Date());

        /* ================================
           EMAIL UNTUK PEMILIK PORTFOLIO
        ================================ */

        const emailHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Portfolio Message</title>
</head>

<body style="
    margin: 0;
    padding: 30px 12px;
    background-color: #f3f5f9;
    font-family: Arial, Helvetica, sans-serif;
    color: #172033;
">

    <table
        role="presentation"
        width="100%"
        cellspacing="0"
        cellpadding="0"
        border="0"
        style="max-width: 620px; margin: 0 auto;"
    >
        <tr>
            <td
                style="
                    background-color: #071E49;
                    padding: 34px 32px;
                    border-radius: 14px 14px 0 0;
                "
            >
                <p style="
                    margin: 0 0 12px;
                    color: #B5E0EA;
                    font-size: 11px;
                    font-weight: bold;
                    letter-spacing: 2px;
                ">
                    YP PORTFOLIO
                </p>

                <h1 style="
                    margin: 0 0 10px;
                    color: #ffffff;
                    font-size: 25px;
                    line-height: 1.35;
                ">
                    You have a new message!
                </h1>

                <p style="
                    margin: 0;
                    color: #d6e1f2;
                    font-size: 14px;
                    line-height: 1.6;
                ">
                    Someone has contacted you through your portfolio website.
                </p>
            </td>
        </tr>

        <tr>
            <td style="
                background-color: #ffffff;
                padding: 30px 32px;
            ">

                <h2 style="
                    margin: 0 0 22px;
                    color: #071E49;
                    font-size: 17px;
                ">
                    Contact Information
                </h2>

                <table
                    role="presentation"
                    width="100%"
                    cellspacing="0"
                    cellpadding="0"
                    border="0"
                >
                    <tr>
                        <td style="padding: 0 0 17px;">
                            <p style="
                                margin: 0 0 6px;
                                color: #8791a3;
                                font-size: 10px;
                                font-weight: bold;
                                letter-spacing: 1.2px;
                            ">
                                FULL NAME
                            </p>

                            <p style="
                                margin: 0;
                                color: #172033;
                                font-size: 14px;
                                font-weight: bold;
                            ">
                                ${htmlName}
                            </p>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding: 0 0 17px;">
                            <p style="
                                margin: 0 0 6px;
                                color: #8791a3;
                                font-size: 10px;
                                font-weight: bold;
                                letter-spacing: 1.2px;
                            ">
                                EMAIL ADDRESS
                            </p>

                            <p style="
                                margin: 0;
                                font-size: 14px;
                            ">
                                <a
                                    href="mailto:${htmlEmail}"
                                    style="
                                        color: #1769aa;
                                        text-decoration: none;
                                    "
                                >
                                    ${htmlEmail}
                                </a>
                            </p>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding: 0 0 8px;">
                            <p style="
                                margin: 0 0 6px;
                                color: #8791a3;
                                font-size: 10px;
                                font-weight: bold;
                                letter-spacing: 1.2px;
                            ">
                                SUBJECT
                            </p>

                            <p style="
                                margin: 0;
                                color: #172033;
                                font-size: 14px;
                                font-weight: bold;
                            ">
                                ${htmlSubject}
                            </p>
                        </td>
                    </tr>
                </table>

                <div style="
                    height: 1px;
                    background-color: #e9edf3;
                    margin: 23px 0;
                "></div>

                <h2 style="
                    margin: 0 0 14px;
                    color: #071E49;
                    font-size: 17px;
                ">
                    Message
                </h2>

                <div style="
                    background-color: #f5f7fb;
                    border-left: 4px solid #B5E0EA;
                    border-radius: 5px;
                    padding: 18px;
                    color: #39445a;
                    font-size: 14px;
                    line-height: 1.8;
                    overflow-wrap: anywhere;
                ">
                    ${htmlMessage}
                </div>

                <p style="
                    margin: 25px 0 0;
                    color: #8791a3;
                    font-size: 11px;
                    line-height: 1.6;
                ">
                    Received on ${escapeHtml(currentDate)} (WIB)
                </p>

            </td>
        </tr>

        <tr>
            <td style="
                background-color: #071E49;
                padding: 20px 25px;
                text-align: center;
                border-radius: 0 0 14px 14px;
            ">
                <p style="
                    margin: 0 0 5px;
                    color: #ffffff;
                    font-size: 12px;
                    font-weight: bold;
                ">
                    YP Portfolio
                </p>

                <p style="
                    margin: 0;
                    color: #b8c5d9;
                    font-size: 11px;
                ">
                    This email was automatically generated from your portfolio contact form.
                </p>
            </td>
        </tr>
    </table>

</body>
</html>
`;

        await transporter.sendMail({
            from: {
                name: "YP Portfolio Contact",
                address: gmailUser,
            },
            to: gmailUser,
            replyTo: {
                name: safeName,
                address: safeEmail,
            },
            subject: `Portfolio Contact: ${safeSubject}`,
            text: [
                "NEW MESSAGE FROM YP PORTFOLIO",
                "",
                `Name: ${safeName}`,
                `Email: ${safeEmail}`,
                `Subject: ${safeSubject}`,
                "",
                "Message:",
                safeMessage,
                "",
                `Received on ${currentDate} (WIB)`,
            ].join("\n"),
            html: emailHtml,
        });

        /* ================================
           EMAIL KONFIRMASI UNTUK PENGIRIM
           Berisi salinan pesan mereka.
           Gagal mengirim ini tidak membatalkan
           pesan utama yang sudah terkirim.
        ================================ */

        const confirmationHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Message received</title>
</head>

<body style="
    margin: 0;
    padding: 30px 12px;
    background-color: #f3f5f9;
    font-family: Arial, Helvetica, sans-serif;
    color: #172033;
">

    <table
        role="presentation"
        width="100%"
        cellspacing="0"
        cellpadding="0"
        border="0"
        style="max-width: 560px; margin: 0 auto;"
    >
        <tr>
            <td style="
                background-color: #071E49;
                padding: 30px 32px;
                border-radius: 14px 14px 0 0;
            ">
                <p style="
                    margin: 0 0 10px;
                    color: #B5E0EA;
                    font-size: 11px;
                    font-weight: bold;
                    letter-spacing: 2px;
                ">
                    YP PORTFOLIO
                </p>

                <h1 style="
                    margin: 0;
                    color: #ffffff;
                    font-size: 22px;
                    line-height: 1.4;
                ">
                    Thank you, ${htmlName}!
                </h1>
            </td>
        </tr>

        <tr>
            <td style="
                background-color: #ffffff;
                padding: 28px 32px;
                border-radius: 0 0 14px 14px;
            ">
                <p style="margin: 0 0 14px; font-size: 14px; line-height: 1.7;">
                    Your message has been received. I will get back to you
                    as soon as I can.
                </p>

                <p style="margin: 0 0 22px; font-size: 14px; line-height: 1.7; color: #39445a;">
                    Pesan Anda sudah saya terima. Saya akan membalas secepatnya.
                </p>

                <div style="
                    background-color: #f5f7fb;
                    border-left: 4px solid #B5E0EA;
                    border-radius: 5px;
                    padding: 14px 18px;
                ">
                    <p style="
                        margin: 0 0 4px;
                        color: #8791a3;
                        font-size: 10px;
                        font-weight: bold;
                        letter-spacing: 1.2px;
                    ">
                        SUBJECT / SUBJEK
                    </p>

                    <p style="
                        margin: 0;
                        font-size: 14px;
                        font-weight: bold;
                        overflow-wrap: anywhere;
                    ">
                        ${htmlSubject}
                    </p>
                </div>

                <div style="
                    background-color: #f5f7fb;
                    border-left: 4px solid #B5E0EA;
                    border-radius: 5px;
                    padding: 14px 18px;
                    margin-top: 14px;
                ">
                    <p style="
                        margin: 0 0 4px;
                        color: #8791a3;
                        font-size: 10px;
                        font-weight: bold;
                        letter-spacing: 1.2px;
                    ">
                        YOUR MESSAGE / PESAN ANDA
                    </p>

                    <p style="
                        margin: 0;
                        color: #39445a;
                        font-size: 14px;
                        line-height: 1.8;
                        overflow-wrap: anywhere;
                    ">
                        ${htmlMessage}
                    </p>
                </div>

                <p style="
                    margin: 22px 0 0;
                    color: #8791a3;
                    font-size: 11px;
                    line-height: 1.6;
                ">
                    Sent on ${escapeHtml(currentDate)} (WIB). This is an
                    automatic confirmation, you can reply to this email
                    to reach me directly.
                </p>
            </td>
        </tr>
    </table>

</body>
</html>
`;

        try {
            await transporter.sendMail({
                from: {
                    name: "Yoga Pratama",
                    address: gmailUser,
                },
                to: {
                    name: safeName,
                    address: safeEmail,
                },
                replyTo: gmailUser,
                subject: `Message received: ${safeSubject}`,
                headers: {
                    "Auto-Submitted": "auto-generated",
                },
                text: [
                    `Thank you, ${safeName}!`,
                    "",
                    "Your message has been received. I will get back to you as soon as I can.",
                    "Pesan Anda sudah saya terima. Saya akan membalas secepatnya.",
                    "",
                    `Subject / Subjek: ${safeSubject}`,
                    "",
                    "Your message / Pesan Anda:",
                    safeMessage,
                    "",
                    `Sent on ${currentDate} (WIB).`,
                ].join("\n"),
                html: confirmationHtml,
            });
        } catch (confirmationError) {
            console.error(
                "Confirmation email error:",
                confirmationError.message
            );
        }

        return res.status(200).json({
            message: "Message sent successfully.",
        });

    } catch (error) {
        console.error("Contact email error:", error.message);

        return res.status(500).json({
            message: "Unable to send your message. Please try again.",
        });
    }
}