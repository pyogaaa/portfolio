
import { useState, useEffect } from "react";
import {
    FaInstagram,
    FaLinkedin,
    FaGithub,
    FaEnvelope,
} from "react-icons/fa";
import ScrollProgress from "./ScrollProgress";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Achievements", href: "#achievements" },
        { name: "Contact", href: "#contact" },
    ];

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
        {
            name: "Email",
            url: "mailto:yogapratama0467@gmail.com",
            icon: <FaEnvelope />,
        },
    ];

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

    // Menutup menu dengan tombol Escape
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    return (
        <nav
            aria-label="Main navigation"
            className="
                fixed top-0 left-0
                w-full
                z-50
                px-4 sm:px-6
                py-3
                pointer-events-none
            "
        >
            <div
                className="
                    relative isolate
                    max-w-7xl
                    mx-auto
                    glass
                    text-dark
                    rounded-2xl
                    px-6 py-4
                    pointer-events-auto
                "
            >
                {/* Scroll Progress */}
                <div
                    className="
                        absolute inset-0 z-0
                        rounded-2xl
                        pointer-events-none
                    "
                    aria-hidden="true"
                >
                    <ScrollProgress />
                </div>

                {/* Navbar Content */}
                <div className="relative z-10">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <a
                            href="#home"
                            className="text-2xl font-bold tracking-tight"
                            aria-label="Portfolio home"
                        >
                            Portfolio<span className="text-accent">.</span>
                        </a>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    aria-current={
                                        activeSection === link.href.slice(1)
                                            ? "location"
                                            : undefined
                                    }
                                    className={`relative text-sm transition-all duration-300 hover:text-accent ${
                                        activeSection === link.href.slice(1)
                                            ? "text-accent font-bold"
                                            : "text-dark/70 font-semibold"
                                    }`}
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>

                        {/* Mobile Button */}
                        <button
                            type="button"
                            onClick={() => setIsOpen((prev) => !prev)}
                            aria-label={
                                isOpen
                                    ? "Close navigation menu"
                                    : "Open navigation menu"
                            }
                            aria-expanded={isOpen}
                            aria-controls="mobile-navigation"
                            className="
                                md:hidden
                                text-2xl
                                text-dark
                                hover:text-accent
                                transition-colors duration-300
                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-accent
                                rounded-md
                            "
                        >
                            {isOpen ? "✕" : "☰"}
                        </button>
                    </div>

                    {/* Mobile Navigation */}
                    {isOpen && (
                        <div
                            id="mobile-navigation"
                            className="
                                md:hidden
                                flex flex-col gap-3
                                mt-5 pt-4
                                border-t border-dark/15
                            "
                        >
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    aria-current={
                                        activeSection === link.href.slice(1)
                                            ? "location"
                                            : undefined
                                    }
                                    className={`
                                        text-sm
                                        px-3 py-2.5
                                        rounded-lg
                                        border border-dark/15
                                        transition-all duration-300
                                        ${
                                            activeSection === link.href.slice(1)
                                                ? "text-accent font-bold border-accent/40"
                                                : "text-dark/70 font-normal hover:text-accent"
                                        }
                                    `}
                                >
                                    {link.name}
                                </a>
                            ))}

                            {/* Social Media */}
                            <div className="flex items-center gap-4 pt-3">
                                {socialMedia.map((social) => (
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
                                                : "noopener noreferrer"
                                        }
                                        aria-label={social.name}
                                        title={social.name}
                                        className="
                                            w-10 h-10
                                            rounded-lg
                                            border border-dark/20
                                            flex items-center justify-center
                                            text-dark text-lg
                                            glass glass-hover
                                            hover:text-accent
                                            transition-all duration-300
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
