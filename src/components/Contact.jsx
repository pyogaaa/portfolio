
import Reveal from "./Reveal";
import {
    FaInstagram,
    FaLinkedin,
    FaGithub,
    FaEnvelope,
} from "react-icons/fa";
import { useSettings } from "../context/SettingsContext";

function Contact() {
    const { t } = useSettings();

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

                {/* Section Heading */}
                <Reveal>
                    <p className="
                        text-accent
                        font-semibold
                        tracking-widest
                        text-sm sm:text-base
                        mb-4 sm:mb-5
                    ">
                        {t.contact.eyebrow}
                    </p>

                    <h2 className="
                        text-3xl sm:text-4xl md:text-5xl
                        font-bold
                        tracking-tight
                        leading-tight
                        mb-5 sm:mb-6
                    ">
                        {t.contact.heading}
                    </h2>

                    <p className="
                        text-muted
                        text-sm sm:text-base md:text-lg
                        leading-relaxed
                        max-w-2xl
                        mx-auto
                        mb-9 sm:mb-10
                    ">
                        {t.contact.description}
                    </p>
                </Reveal>

                {/* Contact Button */}
                <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=yogapratama0467@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                        inline-flex
                        items-center justify-center
                        gap-3
                        bg-accent
                        text-[var(--on-accent)]
                        px-6 sm:px-8
                        py-3 sm:py-4
                        text-sm sm:text-base
                        font-semibold
                        rounded-lg
                        hover:brightness-110
                        hover:-translate-y-1
                        transition-transform duration-150
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-accent
                    "
                >
                    <FaEnvelope className="text-lg" />
                    {t.contact.button}
                </a>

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
                                text-muted
                                text-lg sm:text-xl
                                rounded-lg
                                cursor-pointer
                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-accent
                            "
                        >
                            {social.icon}

                            {/* Tooltip */}
                            <span className="
                                absolute
                                bottom-full mb-3
                                left-1/2
                                -translate-x-1/2
                                px-3 py-2
                                rounded-lg
                                bg-[var(--tooltip-bg)]
                                border border-[var(--tooltip-border)]
                                text-[var(--tooltip-fg)]
                                text-xs font-semibold
                                whitespace-nowrap
                                opacity-0 invisible
                                translate-y-2
                                group-hover:opacity-100
                                group-hover:visible
                                group-hover:translate-y-0
                                group-focus-visible:opacity-100
                                group-focus-visible:visible
                                group-focus-visible:translate-y-0
                                transition-all duration-150
                                pointer-events-none
                                shadow-lg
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
