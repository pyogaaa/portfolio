
import {
    FaArrowRight,
    FaExternalLinkAlt,
} from "react-icons/fa";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { useSettings } from "../context/SettingsContext";

/* ================================
   TOOLS
================================ */

const TOOLS = [
    { name: "Visual Studio Code", file: "vscode.svg" },
    {
        name: "Google Cloud Console",
        file: "gcs.svg",
        dark: "gcs-dark.svg",
        light: "gcs-light.svg",
    },
    {
        name: "Hermes",
        file: "hermes-agent.svg",
        dark: "hermes-dark.svg",
        light: "hermes-light.svg",
    },
    {
        name: "9Router",
        file: "9router.svg",
        dark: "9router-dark.svg",
        light: "9router-light.svg",
    },
    { name: "Figma", file: "figma.svg" },
    { name: "Drawio", file: "drawio.svg" },
    { name: "Arduino IDE", file: "arduino.svg" },
    { name: "OpenClaw", file: "openclaw.svg" },
    {
        name: "OpenAI",
        file: "openai.svg",
        dark: "openai-dark.svg",
        light: "openai-light.svg",
    },
    { name: "Claude", file: "claude.svg" },
];

/* ================================
   TOOL IMAGE
================================ */

function ToolImage({ tool, theme }) {
    const otherTheme = theme === "dark" ? "light" : "dark";

    const candidates = [
        ...new Set(
            [tool[theme], tool.file, tool[otherTheme]]
                .filter(Boolean)
                .map((name) => `/images/tools/${name}`)
        ),
    ];

    const [sourceIndex, setSourceIndex] = useState(0);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        setSourceIndex(0);
        setFailed(false);
    }, [theme, tool]);

    if (failed || candidates.length === 0) return null;

    return (
        <img
            src={candidates[sourceIndex]}
            alt=""
            aria-hidden="true"
            style={{ visibility: "visible" }}
            onError={() => {
                if (sourceIndex + 1 < candidates.length) {
                    setSourceIndex((current) => current + 1);
                } else {
                    setFailed(true);
                }
            }}
        />
    );
}

/* ================================
   DOCUMENT LINK
================================ */
function DocumentLink({ href, label, ariaLabel }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ariaLabel}
            className="
                inline-flex items-center gap-1.5
                px-3 py-1.5
                border border-[var(--panel-border)]
                rounded-md
                text-xs sm:text-sm
                text-muted
                hover:text-accent
                hover:border-accent
                transition-all duration-200
                group
            "
        >
            <span>{label}</span>

            <FaExternalLinkAlt
                className="
                    text-[9px] sm:text-[10px]
                    opacity-60
                    group-hover:opacity-100
                    transition-opacity duration-200
                "
                aria-hidden="true"
            />
        </a>
    );
}
/* ================================
   TOOL ICON
================================ */

function ToolIcon({ children, label, isActive, onToggle, tabIndex }) {
    return (
        <button
            type="button"
            onClick={onToggle}
            tabIndex={tabIndex}
            aria-label={label}
            aria-expanded={isActive}
            className={`tools-logo-wrapper ${isActive ? "active" : ""}`}
        >
            <div className="tools-logo">
                {children}
            </div>

            <span className="tools-tooltip" role="tooltip">
                {label}
            </span>
        </button>
    );
}

/* ================================
   HERO COMPONENT
================================ */

function Hero() {
    const { t, theme } = useSettings();

    const [activeTool, setActiveTool] = useState(null);

    // Toggle tooltip
    const handleToolToggle = (toolId) => {
        setActiveTool((current) =>
            current === toolId ? null : toolId
        );
    };

    // Tutup tooltip ketika klik di luar ikon
    useEffect(() => {
        const handleOutsideTap = (event) => {
            if (
                !(event.target instanceof Element) ||
                !event.target.closest(".tools-logo-wrapper")
            ) {
                setActiveTool(null);
            }
        };

        document.addEventListener("pointerdown", handleOutsideTap);

        return () => {
            document.removeEventListener(
                "pointerdown",
                handleOutsideTap
            );
        };
    }, []);

    return (
        <section
            id="home"
            className="
                hero-gradient relative min-h-screen
                flex flex-col overflow-hidden
                text-dark
            "
        >
            {/* Main Hero Content */}
            <div
                className="
                    relative flex-1 w-full
                    max-w-6xl mx-auto
                    px-5 sm:px-8
                    pl-8 md:pl-12
                    pt-28 sm:pt-32 md:pt-28
                    pb-12 md:pb-10
                    grid grid-cols-1
                    md:grid-cols-[1.05fr_0.95fr]
                    items-center
                    gap-12 md:gap-8 lg:gap-14
                "
            >
                {/* Text Content */}
                <div className="
                    w-full max-w-xl mx-auto
                    md:mx-0 text-center md:text-left
                ">
                    <Reveal>
                        <p className="
                            text-accent font-semibold tracking-widest
                            text-base sm:text-lg md:text-xl mb-2
                        ">
                            {t.hero.welcome}
                        </p>

                        <h1 className="
                            text-4xl sm:text-5xl md:text-6xl
                            font-bold tracking-tight leading-tight
                        ">
                            {t.hero.greeting}
                            <span className="text-accent">.</span>
                        </h1>

                        <p className="
                            mt-4 max-w-lg mx-auto md:mx-0
                            text-sm sm:text-base leading-relaxed
                            text-dark/70
                        ">
                            {t.hero.intro}
                        </p>
                    </Reveal>

                    {/* Explore Button */}
<Reveal delay={200}>
    <a
        href="#projects"
        className="
            inline-flex items-center gap-2
            mt-7 px-6 sm:px-8 py-3
            bg-accent
            text-[var(--on-accent)]
            rounded-lg
            text-sm sm:text-base font-semibold
            hover:brightness-110
            hover:-translate-y-1
            transition-all duration-300 group
        "
    >
        {t.hero.explore}

        <FaArrowRight
            className="
                text-sm
                group-hover:translate-x-1
                transition-transform duration-300
            "
        />
    </a>
</Reveal>
{/* Resume & CV */}
<Reveal delay={300}>
    <div className="
        flex items-center justify-center md:justify-start
        gap-3
        mt-4
    ">
        <DocumentLink
            href="/documents/resume.pdf"
            label={t.hero.resume}
            ariaLabel={t.hero.viewResume}
        />

        <DocumentLink
            href="/documents/cv.pdf"
            label={t.hero.cv}
            ariaLabel={t.hero.viewCv}
        />
    </div>
</Reveal>
                </div>

                {/* Profile Image */}
                <Reveal delay={200}>
                    <div className="
                        w-full flex justify-center
                        md:justify-end items-center
                    ">
                        <div className="
                            relative
                            w-64 h-80
                            sm:w-72 sm:h-96
                            lg:w-[360px] lg:h-[470px]
                        ">
                            <div className="
                                absolute inset-4
                                border border-accent/50
                                rounded-2xl
                                translate-x-4 translate-y-4
                            " />

                            <img
                                src="/images/profile.jpg"
                                alt={t.hero.profileAlt}
                                className="
                                    relative w-full h-full
                                    object-cover object-top
                                    rounded-2xl shadow-2xl
                                    [mask-image:linear-gradient(to_bottom,black_90%,transparent_100%)]
                                    hover:scale-[1.02]
                                    transition-transform duration-500
                                "
                            />
                        </div>
                    </div>
                </Reveal>
            </div>

            {/* Supporting Tools */}
            {/* Supporting Tools */}
            <div className="
    tools-marquee
    relative w-full mt-auto
    pb-10 sm:pb-10 -translate-y-4
">
                <div className={`tools-track ${activeTool ? "is-paused" : ""}`}>
                    {[0, 1].map((copy) => (
                        <div
                            className="tools-group"
                            key={copy}
                            aria-hidden={copy === 1}
                        >
                            {TOOLS.map((tool, index) => {
                                const id = `${copy}-${index}`;

                                return (
                                    <ToolIcon
                                        key={id}
                                        label={tool.name}
                                        tabIndex={copy === 1 ? -1 : 0}
                                        isActive={activeTool === id}
                                        onToggle={() => handleToolToggle(id)}
                                    >
                                        <ToolImage
                                            tool={tool}
                                            theme={theme}
                                        />
                                    </ToolIcon>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Hero;
