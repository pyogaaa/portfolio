import { useEffect, useState } from "react";
import {
    FaPaperPlane,
    FaCheckCircle,
    FaTimesCircle,
    FaExclamationTriangle,
    FaTimes,
} from "react-icons/fa";
import Reveal from "../ui/Reveal";
import { useSettings } from "../../context/SettingsContext";

/* Harus sama dengan aturan di api/contact.js */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RULES = {
    name: { min: 2, max: 80 },
    subject: { min: 3, max: 120 },
    message: { min: 10, max: 5000 },
};

const FIELD_ORDER = ["name", "email", "subject", "message"];

const NOTICE_DURATION = 3000; // 3 detik

const EMPTY_FORM = {
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
};

function validate(form) {
    const errors = [];

    const lengthOk = (value, { min, max }) => {
        const length = value.trim().length;
        return length >= min && length <= max;
    };

    if (!lengthOk(form.name, RULES.name)) errors.push("name");

    if (!EMAIL_REGEX.test(form.email.trim()) || form.email.trim().length > 254) {
        errors.push("email");
    }

    if (!lengthOk(form.subject, RULES.subject)) errors.push("subject");
    if (!lengthOk(form.message, RULES.message)) errors.push("message");

    return errors;
}

function RequiredMark() {
    return (
        <span className="text-red-500 ml-1" aria-hidden="true">
            *
        </span>
    );
}

function Contact() {
    const { t } = useSettings();

    const [form, setForm] = useState(EMPTY_FORM);

    // status: "idle" | "sending"
    const [status, setStatus] = useState("idle");

    // notice: null | { type: "success" | "error" | "validation", fields?: string[] }
    // Hanya menyimpan jenis dan kode field, teks diambil dari `t` saat render
    // sehingga selalu mengikuti bahasa yang aktif.
    const [notice, setNotice] = useState(null);

    // Field yang gagal validasi (untuk border merah)
    const [invalid, setInvalid] = useState([]);

    // Tutup otomatis setelah 3 detik
    useEffect(() => {
        if (!notice) return;

        const timer = setTimeout(() => setNotice(null), NOTICE_DURATION);
        return () => clearTimeout(timer);
    }, [notice]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        // Hapus tanda error saat pengguna mulai memperbaiki
        setInvalid((prev) => prev.filter((field) => field !== name));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (status === "sending") return;

        // Validasi di sisi klien
        const errors = validate(form);

        if (errors.length > 0) {
            setInvalid(errors);
            setNotice({ type: "validation", fields: errors });

            const firstField = FIELD_ORDER.find((f) => errors.includes(f));
            document.getElementById(`contact-${firstField}`)?.focus();

            return;
        }

        setInvalid([]);
        setStatus("sending");
        setNotice(null);

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(result.message || "Request failed");
            }

            setNotice({ type: "success" });
            setForm(EMPTY_FORM);
        } catch (error) {
            console.error("Contact form error:", error.message);
            setNotice({ type: "error" });
        } finally {
            setStatus("idle");
        }
    };

    const inputClass = (field) => `
        w-full
        bg-[var(--panel-bg)]
        border ${invalid.includes(field)
            ? "border-red-500"
            : "border-[var(--tooltip-border)]"}
        rounded-lg
        px-4 py-3
        text-dark
        text-sm sm:text-base
        placeholder:text-muted
        outline-none
        transition-all duration-200
        focus:border-accent
        focus:ring-2 focus:ring-accent/20
        disabled:opacity-60
        disabled:cursor-not-allowed
    `;

    const labelClass = "block text-sm font-semibold mb-2";

    const isSuccess = notice?.type === "success";
    const isValidation = notice?.type === "validation";

    return (
        <section
            id="contact"
            className="
                contact-gradient text-dark
                min-h-screen
                flex items-center justify-center
                py-20 sm:py-24
                sm:pl-8 md:pl-12
            "
        >
            {/* Popup notification */}
            {notice && (
                <div
                    role="alert"
                    aria-live="assertive"
                    className="
                        toast-in
                        fixed top-5 left-1/2 -translate-x-1/2
                        z-[100]
                        w-[calc(100%-2rem)] max-w-md
                        flex items-start gap-3
                        panel
                        border border-[var(--tooltip-border)]
                        rounded-xl
                        px-4 py-3.5
                        shadow-xl
                        text-left
                    "
                >
                    {isSuccess ? (
                        <FaCheckCircle className="text-green-500 text-xl mt-0.5 shrink-0" />
                    ) : isValidation ? (
                        <FaExclamationTriangle className="text-amber-500 text-xl mt-0.5 shrink-0" />
                    ) : (
                        <FaTimesCircle className="text-red-500 text-xl mt-0.5 shrink-0" />
                    )}

                    <div className="flex-1">
                        <p className="text-sm font-semibold text-dark">
                            {isSuccess
                                ? t.contact.successTitle
                                : isValidation
                                    ? t.contact.validation.title
                                    : t.contact.errorTitle}
                        </p>

                        {isValidation ? (
                            <ul className="mt-1 space-y-0.5 text-sm text-muted list-disc pl-4">
                                {notice.fields.map((field) => (
                                    <li key={field}>
                                        {t.contact.validation[field]}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-muted">
                                {isSuccess
                                    ? t.contact.success
                                    : t.contact.error}
                            </p>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => setNotice(null)}
                        aria-label={t.contact.closeNotice}
                        className="text-muted hover:text-dark transition-colors"
                    >
                        <FaTimes />
                    </button>
                </div>
            )}

            <div
                className="
                    w-full max-w-6xl
                    mx-auto px-4 sm:px-6
                    text-center
                "
            >
                <Reveal>
                    <p
                        className="
                            text-accent font-semibold tracking-widest
                            text-sm sm:text-base mb-4 sm:mb-5
                        "
                    >
                        {t.contact.eyebrow}
                    </p>

                    <h2
                        className="
                            text-3xl sm:text-4xl md:text-5xl
                            font-bold tracking-tight leading-tight
                            mb-5 sm:mb-6
                        "
                    >
                        {t.contact.heading}
                    </h2>

                    <p
                        className="
                            text-muted text-sm sm:text-base md:text-lg
                            leading-relaxed max-w-2xl mx-auto
                            mb-9 sm:mb-10
                        "
                    >
                        {t.contact.description}
                    </p>
                </Reveal>

                {/* Contact Form */}
                <Reveal>
                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="
                            relative
                            max-w-2xl mx-auto
                            text-left panel
                            p-5 sm:p-8
                            rounded-xl
                            border border-[var(--tooltip-border)]
                            space-y-5
                        "
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label
                                    htmlFor="contact-name"
                                    className={labelClass}
                                >
                                    {t.contact.fields.name}
                                    <RequiredMark />
                                </label>

                                <input
                                    id="contact-name"
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder={t.contact.placeholders.name}
                                    maxLength={RULES.name.max}
                                    autoComplete="name"
                                    aria-required="true"
                                    aria-invalid={invalid.includes("name")}
                                    disabled={status === "sending"}
                                    className={inputClass("name")}
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-email"
                                    className={labelClass}
                                >
                                    {t.contact.fields.email}
                                    <RequiredMark />
                                </label>

                                <input
                                    id="contact-email"
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder={t.contact.placeholders.email}
                                    maxLength={254}
                                    autoComplete="email"
                                    aria-required="true"
                                    aria-invalid={invalid.includes("email")}
                                    disabled={status === "sending"}
                                    className={inputClass("email")}
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="contact-subject"
                                className={labelClass}
                            >
                                {t.contact.fields.subject}
                                <RequiredMark />
                            </label>

                            <input
                                id="contact-subject"
                                type="text"
                                name="subject"
                                value={form.subject}
                                onChange={handleChange}
                                placeholder={t.contact.placeholders.subject}
                                maxLength={RULES.subject.max}
                                aria-required="true"
                                aria-invalid={invalid.includes("subject")}
                                disabled={status === "sending"}
                                className={inputClass("subject")}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="contact-message"
                                className={labelClass}
                            >
                                {t.contact.fields.message}
                                <RequiredMark />
                            </label>

                            <textarea
                                id="contact-message"
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                placeholder={t.contact.placeholders.message}
                                rows={6}
                                maxLength={RULES.message.max}
                                aria-required="true"
                                aria-invalid={invalid.includes("message")}
                                disabled={status === "sending"}
                                className={`${inputClass("message")} resize-y`}
                            />
                        </div>

                        {/* Honeypot anti-spam field */}
                        <div
                            className="absolute w-px h-px overflow-hidden opacity-0"
                            aria-hidden="true"
                        >
                            <label htmlFor="contact-website">Website</label>

                            <input
                                id="contact-website"
                                type="text"
                                name="website"
                                value={form.website}
                                onChange={handleChange}
                                tabIndex={-1}
                                autoComplete="off"
                            />
                        </div>

                        <p className="text-xs text-muted">
                            <span className="text-red-500">*</span>{" "}
                            {t.contact.requiredNote}
                        </p>

                        <button
                            type="submit"
                            disabled={status === "sending"}
                            className="
                                w-full sm:w-auto
                                sm:mx-auto sm:flex
                                inline-flex items-center justify-center
                                gap-3
                                bg-accent
                                text-[var(--on-accent)]
                                px-7 py-3.5
                                text-sm sm:text-base
                                font-semibold rounded-lg
                                hover:brightness-110
                                hover:-translate-y-1
                                transition-all duration-150
                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-accent
                                disabled:opacity-60
                                disabled:cursor-not-allowed
                                disabled:transform-none
                            "
                        >
                            {status === "sending" ? (
                                <>
                                    <span
                                        className="
                                            w-4 h-4 border-2
                                            border-current border-t-transparent
                                            rounded-full animate-spin
                                        "
                                    />
                                    {t.contact.sending}
                                </>
                            ) : (
                                <>
                                    <FaPaperPlane />
                                    {t.contact.button}
                                </>
                            )}
                        </button>
                    </form>
                </Reveal>
            </div>
        </section>
    );
}

export default Contact;