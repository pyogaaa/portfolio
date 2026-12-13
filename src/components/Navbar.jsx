
import { useState, useEffect } from "react";
import {
    FaInstagram,
    FaLinkedin,
    FaGithub,
    FaEnvelope,
} from "react-icons/fa";
import ScrollProgress from "./ScrollProgress";
import SettingsControls from "./SettingsControls";
import { useSettings } from "../context/SettingsContext";

const NAV_LINKS = [
    { key: "home", href: "#home" },
    { key: "about", href: "#about" },
    { key: "skills", href: "#skills" },
    { key: "projects", href: "#projects" },
    { key: "achievements", href: "#achievements" },
    { key: "contact", href: "#contact" },
];

const SOCIAL_MEDIA = [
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
    {
        name: "Email",
        url: "mailto:yogapratama0467@gmail.com",
        icon: <FaEnvelope />,
    },
];

function Navbar() {
    const { t } = useSettings();

    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const sections = document.querySelectorAll("section[id]");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                rootMargin: "-35% 0px -55% 0px",
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    return (
        <nav
            className="
                fixed top-0 left-0
                w-full z-50
                px-3 sm:px-6
                py-2 sm:py-3
                pointer-events-none
            "
        >
            <div
                className="
                    relative isolate
                    max-w-6xl mx-auto
                    panel panel-shadow
                    text-dark
                    rounded-2xl
                    px-4 sm:px-5 py-2.5
                    pointer-events-auto
                "
            >
                {/* Scroll Progress */}
                <div
                    className="
                        absolute inset-0
                        z-0
                        rounded-2xl
                        pointer-events-none
                    "
                >
                    <ScrollProgress />
                </div>

                {/* Navbar Content */}
                <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3">

                        {/* Logo */}
                        <a
                            href="#home"
                            className="
                                shrink-0
                                text-lg sm:text-xl
                                font-bold tracking-tight
                                transition-colors duration-150
                                hover:text-accent
                            "
                        >
                            Portfolio<span className="text-accent">.</span>
                        </a>

                        {/* Desktop Navigation */}
                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-4 lg:gap-6">
                            {NAV_LINKS.map((link) => {
                                const isActive = activeSection === link.href.slice(1);

                                return (
                                    <a
                                        key={link.key}
                                        href={link.href}
                                        aria-current={isActive ? "location" : undefined}
                                        className={`
        text-sm
        font-semibold
        transition-colors duration-150
        ${isActive
                                                ? "text-accent"
                                                : "text-muted hover:text-accent"
                                            }
    `}
                                    >
                                        {t.nav[link.key]}
                                    </a>
                                );
                            })}
                        </div>

                        {/* Settings & Mobile Menu */}
                        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                            <SettingsControls />

                            <button
                                type="button"
                                onClick={() => setIsOpen(!isOpen)}
                                aria-label={t.nav.toggle}
                                aria-expanded={isOpen}
                                className="
                                    md:hidden
                                    w-8 h-8
                                    flex items-center justify-center
                                    text-xl
                                    text-dark
                                    hover:text-accent
                                    transition-colors duration-150
                                "
                            >
                                {isOpen ? "✕" : "☰"}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Navigation */}

                    {/* Mobile Navigation */}
                    {isOpen && (
                        <div
                            className="
            md:hidden
            flex flex-col
            gap-1.5
            mt-4 pt-4
            border-t border-[var(--panel-border)]
        "
                        >
                            {NAV_LINKS.map((link) => {
                                const isActive =
                                    activeSection === link.href.slice(1);

                                return (
                                    <a
                                        key={link.key}
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        aria-current={
                                            isActive ? "location" : undefined
                                        }
                                        className={`
                        block
                        px-3 py-3
                        text-sm
                        leading-relaxed
                        font-semibold
                        transition-colors duration-150
                        ${isActive
                                                ? "text-accent"
                                                : "text-muted hover:text-accent"
                                            }
                    `}
                                    >
                                        {t.nav[link.key]}
                                    </a>
                                );
                            })}

                            {/* Social Media */}
                            <div className="
            flex items-center gap-4
            pt-4 mt-2
            border-t border-[var(--panel-border)]
        ">
                                {SOCIAL_MEDIA.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        target={
                                            social.name === "Email"
                                                ? undefined
                                                : "_blank"
                                        }
                                        rel={
                                            social.name === "Email"
                                                ? undefined
                                                : "noreferrer"
                                        }
                                        aria-label={social.name}
                                        title={social.name}
                                        className="
                        w-10 h-10
                        rounded-lg
                        border border-[var(--panel-border)]
                        flex items-center justify-center
                        text-dark text-lg
                        panel panel-hover
                        transition-all duration-150
                    "
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </nav>
    );
}

export default Navbar;
