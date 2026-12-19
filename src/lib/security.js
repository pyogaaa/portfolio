/* ================================
   SECURITY HELPERS
   Dipakai di frontend (validasi awal) dan SEBAIKNYA diulang di
   server. Validasi di browser hanya kenyamanan, bukan perlindungan:
   penyerang bisa melewatinya dan memanggil endpoint langsung.
================================ */

export const LIMITS = {
    name: 80,
    email: 254,
    subject: 120,
    message: 2000,
    maxLinksInMessage: 2,
};

// Karakter kontrol (kecuali \n dan \t) termasuk NUL, ESC, dan Unicode bidi override.
// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200E\u200F\u202A-\u202E\u2066-\u2069]/g;

/* Satu baris: buang CR/LF supaya tidak bisa menyuntik header email
   (mis. "Subject: halo\r\nBcc: korban@contoh.com"). */
export function sanitizeSingleLine(value, maxLength) {
    return String(value ?? "")
        .replace(CONTROL_CHARS, "")
        .replace(/[\r\n\t]+/g, " ")
        .replace(/\s{2,}/g, " ")
        .trim()
        .slice(0, maxLength);
}

/* Banyak baris: pertahankan paragraf, rapikan baris kosong berlebih. */
export function sanitizeMultiLine(value, maxLength) {
    return String(value ?? "")
        .replace(/\r\n?/g, "\n")
        .replace(CONTROL_CHARS, "")
        .replace(/[ \t]+\n/g, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim()
        .slice(0, maxLength);
}

/* Escape untuk konteks HTML (isi elemen dan atribut bertanda kutip).
   WAJIB dipakai sebelum memasukkan input pengguna ke template email HTML. */
export function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

/* Hanya izinkan http(s) dan mailto. Menolak javascript:, data:, vbscript:
   dan skema lain yang bisa menjalankan skrip saat diklik. */
export function safeExternalUrl(value) {
    if (typeof value !== "string" || !value.trim()) return "";

    try {
        const url = new URL(value.trim());
        const allowed = ["https:", "http:", "mailto:"];

        return allowed.includes(url.protocol) ? url.href : "";
    } catch {
        return "";
    }
}

const EMAIL_PATTERN =
    /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

export function isValidEmail(value) {
    return (
        typeof value === "string" &&
        value.length <= LIMITS.email &&
        EMAIL_PATTERN.test(value)
    );
}

function countLinks(text) {
    return (text.match(/https?:\/\/|www\./gi) || []).length;
}

/* Validasi form kontak. Mengembalikan nilai yang sudah dibersihkan.
   Field `website` adalah honeypot: tersembunyi untuk manusia, diisi bot. */
export function validateContactForm(input = {}) {
    const values = {
        name: sanitizeSingleLine(input.name, LIMITS.name),
        email: sanitizeSingleLine(input.email, LIMITS.email).toLowerCase(),
        subject: sanitizeSingleLine(input.subject, LIMITS.subject),
        message: sanitizeMultiLine(input.message, LIMITS.message),
    };

    const errors = {};

    if (values.name.length < 2) errors.name = "name";
    if (!isValidEmail(values.email)) errors.email = "email";
    if (values.message.length < 10) errors.message = "message";
    if (countLinks(values.message) > LIMITS.maxLinksInMessage) {
        errors.message = "links";
    }

    const isBot = Boolean(String(input.website ?? "").trim());

    return {
        valid: Object.keys(errors).length === 0 && !isBot,
        isBot,
        errors,
        values,
    };
}

/* Batasi pengiriman beruntun dari satu browser (mis. 1 pesan / 30 detik).
   Ini hanya rem untuk pengguna yang tidak sengaja klik berkali-kali;
   rate limit sebenarnya harus ada di server. */
export function createSubmitThrottle(minIntervalMs = 30000) {
    let lastSubmit = 0;

    return function canSubmit() {
        const now = Date.now();

        if (now - lastSubmit < minIntervalMs) return false;

        lastSubmit = now;
        return true;
    };
}
