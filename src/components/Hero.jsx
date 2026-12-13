
import {
    FaArrowRight,
    FaExternalLinkAlt,
    FaFileAlt,
    FaIdCard,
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

function DocumentLink({ href, label, hint, ariaLabel, Icon }) {
    const [suppressHover, setSuppressHover] = useState(false);

    useEffect(() => {
        const enableHover = () => {
            setSuppressHover(false);
            window.removeEventListener("pointermove", enableHover);
        };

        const disableHover = () => {
            setSuppressHover(true);
            window.removeEventListener("pointermove", enableHover);
            window.addEventListener("pointermove", enableHover);
        };

        const handleVisibilityChange = () => {
            if (document.hidden) {
                disableHover();
            }
        };

        window.addEventListener("blur", disableHover);
        document.addEventListener("visibilitychange", handleVisibilityChange);

        return () => {
            window.removeEventListener("blur", disableHover);
            window.removeEventListener("pointermove", enableHover);
            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange
            );
        };
    }, []);

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ariaLabel}
            onClick={() => setSuppressHover(true)}
            className={`
                document-link panel panel-shadow group
                flex flex-1 items-center gap-3
                min-w-0 px-3 sm:px-4 py-2.5
                rounded-xl text-dark
                ${suppressHover ? "is-hover-disabled" : ""}
            `}
        >
            <span className="document-link-icon">
                <Icon className="text-lg" aria-hidden="true" />
            </span>

            <span className="flex min-w-0 flex-col text-left leading-tight">
                <span className="text-sm font-bold truncate">
                    {label}
                </span>

                <span className="mt-0.5 text-[11px] text-muted truncate">
                    {hint}
                </span>
            </span>

            <span className="document-link-external">
                <FaExternalLinkAlt aria-hidden="true" />
            </span>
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

                    {/* Resume & CV */}
                    <Reveal delay={200}>
                        <div className="
                            flex w-full max-w-sm
                            mx-auto md:mx-0
                            gap-3 mt-7
                        ">
                            <DocumentLink
                                href="/documents/resume.pdf"
                                label={t.hero.resume}
                                hint={t.hero.pdfHint}
                                ariaLabel={t.hero.viewResume}
                                Icon={FaFileAlt}
                            />

                            <DocumentLink
                                href="/documents/cv.pdf"
                                label={t.hero.cv}
                                hint={t.hero.pdfHint}
                                ariaLabel={t.hero.viewCv}
                                Icon={FaIdCard}
                            />
                        </div>
                    </Reveal>

                    {/* Explore Button */}
                    <Reveal delay={300}>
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
