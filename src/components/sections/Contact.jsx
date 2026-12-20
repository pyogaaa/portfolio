import { useEffect, useState } from "react";
import {
    FaPaperPlane,
    FaCheckCircle,
    FaTimesCircle,
    FaExclamationTriangle,
    FaExclamationCircle,
    FaTimes,
} from "react-icons/fa";
import Reveal from "../ui/Reveal";
import { useSettings } from "../../context/SettingsContext";

/* Harus sama dengan aturan di api/contact.js */
const EMAIL_REGEX = /^[^\s@]+@([a-z0-9-]+\.)+[a-z]{2,}$/i;

const RULES = {
    name: { min: 2, max: 80 },
    email: { max: 254 },
    subject: { min: 3, max: 120 },
    message: { min: 10, max: 5000 },
};

const FIELD_ORDER = ["name", "email", "subject", "message"];

const NOTICE_DURATION = 3000; // 3 detik
const SHAKE_DURATION = 500;
const REQUEST_TIMEOUT_MS = 15000; // batalkan jika server tidak menjawab

const EMPTY_FORM = {
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
};

/* Mengembalikan { field: "empty" | "short" | "invalid" } untuk field yang bermasalah */
function validate(form) {
    const errors = {};

    const name = form.name.trim();
    if (!name) errors.name = "empty";
    else if (name.length < RULES.name.min) errors.name = "short";

    const email = form.email.trim();
    if (!email) errors.email = "empty";
    else if (!EMAIL_REGEX.test(email) || email.length > RULES.email.max) {
        errors.email = "invalid";
    }

    const subject = form.subject.trim();
    if (!subject) errors.subject = "empty";
    else if (subject.length < RULES.subject.min) errors.subject = "short";

    const message = form.message.trim();
    if (!message) errors.message = "empty";
    else if (message.length < RULES.message.min) errors.message = "short";

    return errors;
}

function RequiredMark() {
    return (
        <span className="text-danger ml-1" aria-hidden="true">
            *
        </span>
    );
}

function FieldError({ id, message }) {
    if (!message) return null;

    return (
        <p
            id={id}
            className="
                field-error-in
                mt-1.5 flex items-start gap-1.5
                text-xs sm:text-sm text-danger
            "
        >
            <FaExclamationCircle
                className="mt-0.5 shrink-0"
                aria-hidden="true"
            />
            <span>{message}</span>
        </p>
    );
}

function Contact() {
    const { t } = useSettings();
    const v = t.contact.validation;

    const [form, setForm] = useState(EMPTY_FORM);

    // status: "idle" | "sending"
    const [status, setStatus] = useState("idle");

    // notice: null | { type: "success" | "error" | "validation" | "invalid_email" }
    // Hanya menyimpan jenisnya, teks diambil dari `t` saat render
    // sehingga selalu mengikuti bahasa yang aktif.
    const [notice, setNotice] = useState(null);
    const [paused, setPaused] = useState(false);

    // Error baru ditampilkan setelah field disentuh atau form dicoba dikirim
    const [touched, setTouched] = useState({});
    const [submitted, setSubmitted] = useState(false);

    // Field yang sedang bergetar (animasi singkat)
    const [shake, setShake] = useState([]);

    // Email ditolak server (disposable, salah ketik, atau domain tidak valid)
    const [emailRejected, setEmailRejected] = useState(false);

    /* ---------- Turunan state ---------- */

    const errors = validate(form);
    const errorFields = FIELD_ORDER.filter((field) => errors[field]);
    const completed = FIELD_ORDER.length - errorFields.length;
    const progress = Math.round((completed / FIELD_ORDER.length) * 100);

    const messageFor = (field) => {
        const type = errors[field];
        if (!type) return null;

        const text = v.errors[field][type];
        const remaining =
            RULES.message.min - form.message.trim().length;

        return text.replace("{count}", String(Math.max(remaining, 0)));
    };

    // Pesan inline: hanya setelah disentuh atau setelah submit.
    // Penolakan dari server selalu tampil sampai email diubah.
    const shownError = (field) => {
        if (field === "email" && emailRejected) {
            return t.contact.emailRejected;
        }

        return submitted || touched[field] ? messageFor(field) : null;
    };

    const closeNotice = () => {
        setNotice(null);
        setPaused(false);
    };

    /* ---------- Effects ---------- */

    // Tutup otomatis setelah 3 detik. Berhenti sementara saat popup
    // disorot (hover) atau difokuskan agar item sempat diklik.
    useEffect(() => {
        if (!notice || paused) return;

        const timer = setTimeout(closeNotice, NOTICE_DURATION);
        return () => clearTimeout(timer);
    }, [notice, paused]);

    // Hentikan animasi getar setelah selesai
    useEffect(() => {
        if (shake.length === 0) return;

        const timer = setTimeout(() => setShake([]), SHAKE_DURATION);
        return () => clearTimeout(timer);
    }, [shake]);

    // Popup validasi menutup sendiri kalau semua sudah beres
    useEffect(() => {
        if (notice?.type === "validation" && errorFields.length === 0) {
            closeNotice();
        }
    }, [notice, errorFields.length]);

    /* ---------- Handlers ---------- */

    const handleChange = (e) => {
        const { name, value } = e.target;

        // Email diubah: status penolakan server tidak berlaku lagi
        if (name === "email") setEmailRejected(false);

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleBlur = (e) => {
        const { name } = e.target;

        setTouched((prev) => ({ ...prev, [name]: true }));
    };

    const focusField = (field) => {
        const element = document.getElementById(`contact-${field}`);

        element?.scrollIntoView({ behavior: "smooth", block: "center" });
        element?.focus({ preventScroll: true });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (status === "sending") return;

        setSubmitted(true);

        // Validasi di sisi klien
        if (errorFields.length > 0) {
            setNotice({ type: "validation" });
            setShake(errorFields);
            focusField(errorFields[0]);

            return;
        }

        setStatus("sending");
        setNotice(null);
        setEmailRejected(false);

        // Batalkan permintaan jika server tidak menjawab dalam batas waktu
        const controller = new AbortController();
        const timeout = setTimeout(
            () => controller.abort(),
            REQUEST_TIMEOUT_MS
        );

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                // Kirim nilai yang sudah dirapikan (spasi tepi dibuang),
                // sama seperti yang divalidasi di atas.
                body: JSON.stringify({
                    ...form,
                    name: form.name.trim(),
                    email: form.email.trim(),
                    subject: form.subject.trim(),
                    message: form.message.trim(),
                }),
                signal: controller.signal,
                credentials: "omit",
            });

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {
                const requestError = new Error(
                    result.message || "Request failed"
                );
                requestError.code = result.code;

                throw requestError;
            }

            setNotice({ type: "success" });
            setForm(EMPTY_FORM);
            setTouched({});
            setSubmitted(false);
        } catch (error) {
            console.error("Contact form error:", error.message);

            if (error.code === "invalid_email") {
                setEmailRejected(true);
                setNotice({ type: "invalid_email" });
                setShake(["email"]);

                // Tunggu input aktif lagi (status kembali "idle") sebelum fokus
                setTimeout(() => focusField("email"), 50);
            } else {
                setNotice({ type: "error" });
            }
        } finally {
            clearTimeout(timeout);
            setStatus("idle");
        }
    };

    /* ---------- Styling ---------- */

    const inputClass = (field) => `
        w-full
        bg-[var(--panel-bg)]
        border ${shownError(field)
            ? "border-danger"
            : "border-[var(--tooltip-border)]"}
        ${shake.includes(field) ? "field-shake" : ""}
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

    const fieldProps = (field) => ({
        id: `contact-${field}`,
        name: field,
        value: form[field],
        onChange: handleChange,
        onBlur: handleBlur,
        placeholder: t.contact.placeholders[field],
        "aria-required": "true",
        "aria-invalid": Boolean(shownError(field)),
        "aria-describedby": shownError(field)
            ? `contact-${field}-error`
            : undefined,
        disabled: status === "sending",
        className: inputClass(field),
    });

    const isSuccess = notice?.type === "success";
    const isValidation = notice?.type === "validation";

    const messageLength = form.message.trim().length;
    const messageTooShort =
        shownError("message") && errors.message === "short";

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
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                    onFocus={() => setPaused(true)}
                    onBlur={() => setPaused(false)}
                    className="
                        toast-in
                        fixed top-5 left-1/2 -translate-x-1/2
                        z-[100]
                        w-[calc(100%-2rem)] max-w-md
                        flex items-start gap-3
                        panel panel-shadow
                        border border-[var(--tooltip-border)]
                        rounded-xl
                        px-4 py-3.5
                        text-left
                    "
                >
                    {isSuccess ? (
                        <FaCheckCircle
                            className="text-success text-xl mt-0.5 shrink-0"
                            aria-hidden="true"
                        />
                    ) : isValidation ? (
                        <FaExclamationTriangle
                            className="text-warning text-xl mt-0.5 shrink-0"
                            aria-hidden="true"
                        />
                    ) : (
                        <FaTimesCircle
                            className="text-danger text-xl mt-0.5 shrink-0"
                            aria-hidden="true"
                        />
                    )}

                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-dark">
                            {isSuccess
                                ? t.contact.successTitle
                                : isValidation
                                    ? (errorFields.length === 1
                                        ? v.summaryOne
                                        : v.summaryMany.replace(
                                            "{count}",
                                            String(errorFields.length)
                                        ))
                                    : t.contact.errorTitle}
                        </p>

                        {isValidation ? (
                            <>
                                <p className="mt-0.5 text-xs text-muted">
                                    {v.hint}
                                </p>

                                <ul className="mt-2 space-y-1">
                                    {FIELD_ORDER.map((field) => {
                                        const missing = Boolean(errors[field]);

                                        return (
                                            <li key={field}>
                                                {missing ? (
                                                    <button
                                                        type="button"
                                                        onClick={() => focusField(field)}
                                                        className="
                                                            w-full text-left
                                                            flex items-start gap-2
                                                            rounded-md px-2 py-1.5 -mx-2
                                                            text-sm
                                                            hover:bg-danger/10
                                                            focus-visible:outline-none
                                                            focus-visible:ring-2
                                                            focus-visible:ring-accent
                                                            transition-colors duration-150
                                                        "
                                                    >
                                                        <FaExclamationCircle
                                                            className="text-danger mt-0.5 shrink-0"
                                                            aria-hidden="true"
                                                        />
                                                        <span>
                                                            <span className="font-semibold text-dark">
                                                                {t.contact.fields[field]}
                                                            </span>
                                                            <span className="sr-only">
                                                                {" "}({v.missing})
                                                            </span>
                                                            <span className="block text-muted">
                                                                {messageFor(field)}
                                                            </span>
                                                        </span>
                                                    </button>
                                                ) : (
                                                    <div
                                                        className="
                                                            flex items-start gap-2
                                                            px-2 py-1 -mx-2
                                                            text-sm text-muted
                                                        "
                                                    >
                                                        <FaCheckCircle
                                                            className="text-success mt-0.5 shrink-0"
                                                            aria-hidden="true"
                                                        />
                                                        <span>
                                                            {t.contact.fields[field]}
                                                            <span className="sr-only">
                                                                {" "}({v.completed})
                                                            </span>
                                                        </span>
                                                    </div>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </>
                        ) : (
                            <p className="text-sm text-muted">
                                {isSuccess
                                    ? t.contact.success
                                    : notice.type === "invalid_email"
                                        ? t.contact.emailRejected
                                        : t.contact.error}
                            </p>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={closeNotice}
                        aria-label={t.contact.closeNotice}
                        className="text-muted hover:text-dark transition-colors"
                    >
                        <FaTimes aria-hidden="true" />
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
                                    {...fieldProps("name")}
                                    type="text"
                                    maxLength={RULES.name.max}
                                    autoComplete="name"
                                />

                                <FieldError
                                    id="contact-name-error"
                                    message={shownError("name")}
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
                                    {...fieldProps("email")}
                                    type="email"
                                    maxLength={RULES.email.max}
                                    autoComplete="email"
                                />

                                <FieldError
                                    id="contact-email-error"
                                    message={shownError("email")}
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
                                {...fieldProps("subject")}
                                type="text"
                                maxLength={RULES.subject.max}
                            />

                            <FieldError
                                id="contact-subject-error"
                                message={shownError("subject")}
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
                                {...fieldProps("message")}
                                rows={6}
                                maxLength={RULES.message.max}
                                className={`${inputClass("message")} resize-y`}
                            />

                            <div className="flex items-start justify-between gap-3">
                                <div className="flex-1">
                                    <FieldError
                                        id="contact-message-error"
                                        message={shownError("message")}
                                    />
                                </div>

                                <span
                                    className={`
                                        mt-1.5 shrink-0 text-xs tabular-nums
                                        transition-colors duration-200
                                        ${messageTooShort
                                            ? "text-danger"
                                            : "text-muted"}
                                    `}
                                    aria-hidden="true"
                                >
                                    {messageLength}/{RULES.message.max}
                                </span>
                            </div>
                        </div>

                        {/* Honeypot anti-spam field */}
                        <div
                            className="absolute w-px h-px overflow-hidden opacity-0 pointer-events-none"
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

                        {/* Progress pengisian */}
                        <div>
                            <div className="flex items-center justify-between gap-3 text-xs text-muted">
                                <p>
                                    <span className="text-danger">*</span>{" "}
                                    {t.contact.requiredNote}
                                </p>

                                <p aria-live="polite">
                                    {v.progress
                                        .replace("{done}", String(completed))
                                        .replace(
                                            "{total}",
                                            String(FIELD_ORDER.length)
                                        )}
                                </p>
                            </div>

                            <div
                                className="
                                    mt-2 h-1 w-full overflow-hidden
                                    rounded-full
                                    bg-[var(--panel-border)]
                                "
                                role="progressbar"
                                aria-valuemin={0}
                                aria-valuemax={100}
                                aria-valuenow={progress}
                            >
                                <div
                                    className="
                                        h-full rounded-full bg-accent
                                        transition-[width] duration-300
                                    "
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>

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
                                        aria-hidden="true"
                                    />
                                    {t.contact.sending}
                                </>
                            ) : (
                                <>
                                    <FaPaperPlane aria-hidden="true" />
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