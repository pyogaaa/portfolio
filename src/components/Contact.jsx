jsx
import { useState } from "react";
import Reveal from "./Reveal";
import {
    FaInstagram,
    FaLinkedin,
    FaGithub,
    FaPaperPlane,
} from "react-icons/fa";
import { useSettings } from "../context/SettingsContext";

function Contact() {
    const { t } = useSettings();

    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
    });

    const [status, setStatus] = useState("idle");
    const [feedback, setFeedback] = useState("");

    const socialMedia = [
        {
            name: "Instagram",
            url: "https://www.instagram.com/yogappratama/",
            icon: <FaInstagram />,
        },
        {
            name: "LinkedIn",
            url: "https://www.linkedin.com/in/yoga-pratama-287a28392/",
            icon: <FaLinkedin />,
        },
        {
            name: "GitHub",
            url: "https://github.com/pyogaaa",
            icon: <FaGithub />,
        },
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (status === "sending") return;

        setStatus("sending");
        setFeedback("");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Request failed");
            }

            setStatus("success");
            setFeedback(t.contact.success);

            setForm({
                name: "",
                email: "",
                subject: "",
                message: "",
                website: "",
            });
        } catch {
            setStatus("error");
            setFeedback(t.contact.error);
        }
    };

    const inputClass = `
        w-full
        bg-[var(--panel-bg)]
        border border-[var(--tooltip-border)]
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
            <div className="
                w-full max-w-6xl
                mx-auto px-4 sm:px-6
                text-center
            ">
                <Reveal>
                    <p className="
                        text-accent font-semibold tracking-widest
                        text-sm sm:text-base mb-4 sm:mb-5
                    ">
                        {t.contact.eyebrow}
                    </p>

                    <h2 className="
                        text-3xl sm:text-4xl md:text-5xl
                        font-bold tracking-tight leading-tight
                        mb-5 sm:mb-6
                    ">
                        {t.contact.heading}
                    </h2>

                    <p className="
                        text-muted text-sm sm:text-base md:text-lg
                        leading-relaxed max-w-2xl mx-auto
                        mb-9 sm:mb-10
                    ">
                        {t.contact.description}
                    </p>
                </Reveal>

                {/* Contact Form */}
                <Reveal>
                    <form
                        onSubmit={handleSubmit}
                        className="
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
                                    className="block text-sm font-semibold mb-2"
                                >
                                    {t.contact.fields.name}
                                </label>

                                <input
                                    id="contact-name"
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder={t.contact.placeholders.name}
                                    maxLength={80}
                                    autoComplete="name"
                                    required
                                    disabled={status === "sending"}
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-email"
                                    className="block text-sm font-semibold mb-2"
                                >
                                    {t.contact.fields.email}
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
                                    required
                                    disabled={status === "sending"}
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="contact-subject"
                                className="block text-sm font-semibold mb-2"
                            >
                                {t.contact.fields.subject}
                            </label>

                            <input
                                id="contact-subject"
                                type="text"
                                name="subject"
                                value={form.subject}
                                onChange={handleChange}
                                placeholder={t.contact.placeholders.subject}
                                maxLength={120}
                                required
                                disabled={status === "sending"}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="contact-message"
                                className="block text-sm font-semibold mb-2"
                            >
                                {t.contact.fields.message}
                            </label>

                            <textarea
                                id="contact-message"
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                placeholder={t.contact.placeholders.message}
                                rows={6}
                                maxLength={5000}
                                required
                                disabled={status === "sending"}
                                className={`${inputClass} resize-y`}
                            />
                        </div>

                        {/* Honeypot anti-spam field */}
                        <div
                            className="absolute w-px h-px overflow-hidden opacity-0"
                            aria-hidden="true"
                        >
                            <label htmlFor="contact-website">
                                Website
                            </label>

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

                        {/* Feedback */}
                        {feedback && (
                            <p
                                role="status"
                                aria-live="polite"
                                className={`text-sm font-medium ${
                                    status === "success"
                                        ? "text-green-600"
                                        : "text-red-500"
                                }`}
                            >
                                {feedback}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={status === "sending"}
                            className="
                                w-full sm:w-auto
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
                                    <span className="
                                        w-4 h-4 border-2
                                        border-current border-t-transparent
                                        rounded-full animate-spin
                                    " />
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

                {/* Social Media */}
                <div
                    id="contact-social"
                    className="
                        flex justify-center
                        gap-4 sm:gap-5
                        mt-10 sm:mt-12
                    "
                >
                    {socialMedia.map((social) => (
                        <a
                            key={social.name}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.name}
                            className="
                                contact-social-link
                                group relative
                                w-11 h-11 sm:w-12 sm:h-12
                                panel
                                flex items-center justify-center
                                text-muted text-lg sm:text-xl
                                rounded-lg cursor-pointer
                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-accent
                            "
                        >
                            {social.icon}

                            <span className="
                                absolute bottom-full mb-3
                                left-1/2 -translate-x-1/2
                                px-3 py-2 rounded-lg
                                bg-[var(--tooltip-bg)]
                                border border-[var(--tooltip-border)]
                                text-[var(--tooltip-fg)]
                                text-xs font-semibold whitespace-nowrap
                                opacity-0 invisible translate-y-2
                                group-hover:opacity-100
                                group-hover:visible
                                group-hover:translate-y-0
                                group-focus-visible:opacity-100
                                group-focus-visible:visible
                                group-focus-visible:translate-y-0
                                transition-all duration-150
                                pointer-events-none shadow-lg
                            ">
                                {social.name}
                            </span>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Contact;