
import nodemailer from "nodemailer";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanInput(value) {
    return value
        .trim()
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}

function isValidString(value, min, max) {
    return (
        typeof value === "string" &&
        value.trim().length >= min &&
        value.trim().length <= max
    );
}

export default async function handler(req, res) {
    // Only accept POST requests
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");

        return res.status(405).json({
            message: "Method not allowed.",
        });
    }

    // Check request origin
    const origin = req.headers.origin;
    const allowedOrigin = process.env.SITE_URL;

    if (!origin || !allowedOrigin || origin !== allowedOrigin) {
        return res.status(403).json({
            message: "Forbidden request.",
        });
    }

    try {
        const {
            name,
            email,
            subject,
            message,
            website,
        } = req.body || {};

        // Honeypot anti-spam
        if (typeof website !== "string" || website.length > 0) {
            return res.status(200).json({
                message: "Message received.",
            });
        }

        // Validate input types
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

        // Validate email format
        if (!EMAIL_REGEX.test(safeEmail)) {
            return res.status(400).json({
                message: "Invalid email address.",
            });
        }

        // Prevent email header injection
        if (/[\r\n]/.test(safeEmail + safeSubject + safeName)) {
            return res.status(400).json({
                message: "Invalid input.",
            });
        }

        // Read credentials from server environment
        const gmailUser = process.env.GMAIL_USER;
        const gmailPassword = process.env.GMAIL_APP_PASSWORD;

        if (!gmailUser || !gmailPassword) {
            console.error("Gmail credentials are not configured.");

            return res.status(500).json({
                message: "Email service is not configured.",
            });
        }

        // Create Gmail SMTP transporter
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: gmailUser,
                pass: gmailPassword,
            },
        });

        // Send email
        await transporter.sendMail({
            from: {
                name: "Portfolio Contact",
                address: gmailUser,
            },
            to: gmailUser,
            replyTo: {
                name: safeName,
                address: safeEmail,
            },
            subject: `Portfolio Contact: ${safeSubject}`,
            text: [
                "NEW MESSAGE FROM PORTFOLIO WEBSITE",
                "",
                `Name: ${safeName}`,
                `Email: ${safeEmail}`,
                `Subject: ${safeSubject}`,
                "",
                "Message:",
                safeMessage,
            ].join("\n"),
        });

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
