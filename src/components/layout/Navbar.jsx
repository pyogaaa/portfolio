import { useState, useEffect } from "react";
import ScrollProgress from "./ScrollProgress";
import SettingsControls from "../ui/SettingsControls";
import { socialMedia } from "../../data/socialLinks";
import { safeExternalUrl } from "../../lib/security";
import { useSettings } from "../../context/SettingsContext";

const NAV_LINKS = [
    { key: "home", href: "#home" },
    { key: "about", href: "#about" },
    { key: "skills", href: "#skills" },
    { key: "projects", href: "#projects" },
    { key: "achievements", href: "#achievements" },
    { key: "contact", href: "#contact" },
];

function Navbar() {
    const { t, theme } = useSettings();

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

                        <a
                            href="#home"
                            className="
                            shrink-0
                            flex items-center gap-2
                            text-lg sm:text-xl
                            font-bold tracking-tight
                            transition-colors duration-200
                            hover:text-accent
                        "
                        >
                            <img
                                src={`/images/profile/yp-logo-${theme}.svg`}
                                alt=""
                                width="32"
                                height="32"
                                className="w-8 h-8 sm:w-9 sm:h-9 object-contain"
                            />

                            {/* Tampil di mobile; di desktop hanya logo (tetap terbaca screen reader) */}
                            <span className="md:sr-only">Portfolio</span>
                        </a>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-4 lg:gap-6">
                            {NAV_LINKS.map((link) => {
                                const isActive =
                                    activeSection === link.href.slice(1);

                                return (
                                    <a
                                        key={link.key}
                                        href={link.href}
                                        aria-current={
                                            isActive ? "location" : undefined
                                        }
                                        className={`
                                            nav-link
                                            text-sm
                                            font-semibold
                                            ${isActive
                                                ? "nav-link-active"
                                                : "text-muted"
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
                                    text-dark
                                    hover:text-accent
                                    transition-colors duration-200
                                "
                            >
                                <span
                                    className="burger"
                                    data-open={isOpen}
                                    aria-hidden="true"
                                >
                                    <span />
                                    <span />
                                    <span />
                                </span>
                            </button>
                        </div>
                    </div>

                    {/* Mobile Navigation */}
                    <div
                        className={`mobile-menu ${isOpen ? "is-open" : ""}`}
                        aria-hidden={!isOpen}
                        inert={!isOpen}
                    >
                        <div className="mobile-menu-inner">
                            <div
                                className="
                                    flex flex-col
                                    gap-1.5
                                    mt-4 pt-4 pb-1
                                    border-t border-[var(--panel-border)]
                                "
                            >
                                {NAV_LINKS.map((link, index) => {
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
                                            style={{ "--i": index }}
                                            className={`
                                                mobile-menu-item
                                                block
                                                px-3 py-3
                                                text-sm
                                                leading-relaxed
                                                font-semibold
                                                ${isActive
                                                    ? "text-accent"
                                                    : "text-muted"
                                                }
                                            `}
                                        >
                                            {t.nav[link.key]}
                                        </a>
                                    );
                                })}

                                {/* Social Media (mobile) */}
                                <div
                                    style={{ "--i": NAV_LINKS.length }}
                                    className="
                                        mobile-menu-item
                                        flex items-center gap-3
                                        mt-2 pt-4 px-3
                                        border-t border-[var(--panel-border)]
                                    "
                                >
                                    {socialMedia.map((social) => (
                                        <a
                                            key={social.name}
                                            href={safeExternalUrl(social.url)}
                                            target={
                                                social.name === "Email"
                                                    ? undefined
                                                    : "_blank"
                                            }
                                            rel={
                                                social.name === "Email"
                                                    ? undefined
                                                    : "noopener noreferrer"
                                            }
                                            aria-label={social.name}
                                            title={social.name}
                                            className="
                                                w-10 h-10
                                                rounded-lg
                                                border border-[var(--panel-border)]
                                                flex items-center justify-center
                                                text-dark text-xl
                                                bg-[var(--panel-bg)]
                                                hover:bg-[var(--panel-bg-hover)]
                                                hover:text-accent
                                                transition-colors duration-200
                                                focus-visible:outline-none
                                                focus-visible:ring-2
                                                focus-visible:ring-accent
                                            "
                                        >
                                            {social.icon}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;