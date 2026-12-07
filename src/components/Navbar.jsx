
import { useState, useEffect } from "react";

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
        <nav className="
    sticky top-0 z-50 w-full
    -mb-[72px]
    glass
    text-dark
    px-6 py-5
">
            <div className="max-w-7xl mx-auto flex items-center justify-between">

                {/* Logo */}
                <h1 className="text-2xl font-bold tracking-tight">
                    Portfolio<span className="text-accent">.</span>
                </h1>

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
                            className={`relative text-sm transition-all duration-300 hover:text-accent ${activeSection === link.href.slice(1)
                                    ? "text-accent font-semibold"
                                    : "text-dark/70"
                                }`}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Mobile Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={isOpen}
                    className="md:hidden text-2xl text-dark hover:text-accent transition-colors duration-300"
                >
                    {isOpen ? "✕" : "☰"}
                </button>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="
                    md:hidden flex flex-col gap-5
                    mt-6 p-5
                    glass-light rounded-xl
                ">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className={`text-sm transition-colors duration-300 ${activeSection === link.href.slice(1)
                                    ? "text-accent font-semibold"
                                    : "text-dark/70 hover:text-accent"
                                }`}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
}

export default Navbar;
