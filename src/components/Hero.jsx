
import {
    FaArrowRight,
    FaFileAlt,
    FaIdCard
} from "react-icons/fa";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

function ToolIcon({ children, label, isActive, onToggle }) {
    return (
        <button
            type="button"
            onClick={onToggle}
            aria-label={label}
            aria-expanded={isActive}
            className={`tools-logo-wrapper ${isActive ? "active" : ""}`}
        >
            <div className="tools-logo">
                {children}
            </div>

            <span className="tools-tooltip">
                {label}
            </span>
        </button>
    );
}

/* ================================
   HERO COMPONENT
================================ */

function Hero() {
    const [activeTool, setActiveTool] = useState(null);
    const [isToolsOverlapping, setIsToolsOverlapping] = useState(false);

    const toolsContainerRef = useRef(null);

    // Toggle tooltip: klik ikon yang sama untuk menutup,
    // klik ikon berbeda untuk mengganti tooltip.
    const handleToolToggle = (toolName) => {
        setActiveTool((current) =>
            current === toolName ? null : toolName
        );
    };

    // Tutup tooltip ketika pengguna menekan area selain ikon.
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
            document.removeEventListener("pointerdown", handleOutsideTap);
        };
    }, []);

    // Deteksi tabrakan tools dengan social sidebar.
    useEffect(() => {
        let animationFrame;

        const checkOverlap = () => {
            cancelAnimationFrame(animationFrame);

            animationFrame = requestAnimationFrame(() => {
                const toolsElement = toolsContainerRef.current;
                const socialElement = document.querySelector("#social-sidebar");

                if (!toolsElement || !socialElement) return;

                const toolsRect = toolsElement.getBoundingClientRect();
                const socialRect = socialElement.getBoundingClientRect();

                const isDesktop = window.innerWidth >= 768;

                const isOverlapping =
                    isDesktop &&
                    socialRect.width > 0 &&
                    toolsRect.top < socialRect.bottom &&
                    toolsRect.bottom > socialRect.top;

                setIsToolsOverlapping(isOverlapping);
            });
        };

        checkOverlap();

        window.addEventListener("scroll", checkOverlap, { passive: true });
        window.addEventListener("resize", checkOverlap);

        return () => {
            cancelAnimationFrame(animationFrame);
            window.removeEventListener("scroll", checkOverlap);
            window.removeEventListener("resize", checkOverlap);
        };
    }, []);

    const tools = [
        {
            name: "Visual Studio Code",
            description: "Code Editor.",
            icon: <img src="/images/tools/vscode.svg" alt="" />,
        },
        {
            name: "Hermes",
            description: "AI agent untuk menjalankan tugas secara mandiri.",
            icon: <img src="/images/tools/hermes-agent.svg" alt="" />,
        },
        {
            name: "9Router",
            description: "Tool untuk routing dan pengelolaan model AI.",
            icon: <img src="/images/tools/9router.svg" alt="" />,
        },
        {
            name: "OpenDesign",
            description: "Tool pendukung desain dan eksplorasi kreatif.",
            icon: <img src="/images/tools/open-design.svg" alt="" />,
        },
        {
            name: "OpenClaw",
            description: "Platform AI agent untuk otomasi berbagai tugas.",
            icon: <img src="/images/tools/openclaw.svg" alt="" />,
        },
        {
            name: "OpenAI",
            description: "Perusahaan pengembang teknologi kecerdasan buatan.",
            icon: <img src="/images/tools/openai.svg" alt="" />,
        },
        {
            name: "Claude",
            description: "AI assistant yang dikembangkan oleh Anthropic.",
            icon: <img src="/images/tools/claude.svg" alt="" />,
        },
    ];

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
                    grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr]
                    items-center
                    gap-12 md:gap-8 lg:gap-14
                "
            >
                {/* Text Content */}
                <div className="w-full max-w-xl mx-auto md:mx-0 text-center md:text-left">
                    <Reveal>
                        <p className="
                            text-accent font-semibold tracking-widest
                            text-base sm:text-lg md:text-xl mb-2
                        ">
                            Welcome,
                        </p>

                        <h1 className="
                            text-4xl sm:text-5xl md:text-6xl
                            font-bold tracking-tight leading-tight
                        ">
                            I'm Yoga<span className="text-accent">.</span>
                        </h1>

                        <p className="
                            mt-4 max-w-lg mx-auto md:mx-0
                            text-sm sm:text-base leading-relaxed
                            text-dark/70
                        ">
                            Informatics student passionate about software
                            development, artificial intelligence, and
                            building meaningful digital solutions.
                        </p>
                    </Reveal>

                    {/* Resume & CV */}
                    <Reveal delay={200}>
                        <div className="
                            flex flex-row justify-center md:justify-start
                            items-center gap-3 mt-7
                        ">
                            <a
                                href="/documents/resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="View Resume"
                                className="
                                    glass glass-hover inline-flex
                                    items-center gap-2
                                    px-3 sm:px-4 py-2
                                    rounded-lg text-dark
                                    transition-all duration-300 group
                                "
                            >
                                <span className="
                                    flex items-center justify-center
                                    w-8 h-8 rounded-md
                                    bg-accent/20 text-blue-light
                                    group-hover:bg-accent/30
                                    transition-all duration-300
                                ">
                                    <FaFileAlt className="text-base" />
                                </span>

                                <span className="text-xs sm:text-sm font-semibold">
                                    Resume
                                </span>
                            </a>

                            <a
                                href="/documents/cv.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="View CV"
                                className="
                                    glass glass-hover inline-flex
                                    items-center gap-2
                                    px-3 sm:px-4 py-2
                                    rounded-lg text-dark
                                    transition-all duration-300 group
                                "
                            >
                                <span className="
                                    flex items-center justify-center
                                    w-8 h-8 rounded-md
                                    bg-accent/20 text-blue-light
                                    group-hover:bg-accent/30
                                    transition-all duration-300
                                ">
                                    <FaIdCard className="text-base" />
                                </span>

                                <span className="text-xs sm:text-sm font-semibold">
                                    CV
                                </span>
                            </a>
                        </div>
                    </Reveal>

                    {/* Explore Button */}
                    <Reveal delay={300}>
                        <a
                            href="#projects"
                            className="
                                inline-flex items-center gap-2
                                mt-7 px-6 sm:px-8 py-3
                                bg-accent text-dark rounded-lg
                                text-sm sm:text-base font-semibold
                                hover:brightness-110 hover:-translate-y-1
                                transition-all duration-300 group
                            "
                        >
                            Explore My Work

                            <FaArrowRight className="
                                text-sm group-hover:translate-x-1
                                transition-transform duration-300
                            " />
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
                                alt="Profile Yoga Pratama"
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
            <div
                ref={toolsContainerRef}
                className={`
                    relative w-full
                    mt-auto pb-10 sm:pb-10
                    -translate-y-4
                    transition-[padding] duration-300 ease-in-out
                    ${isToolsOverlapping ? "md:pl-16 lg:pl-20" : "pl-0"}
                `}
            >
                <div className="tools-track">
                    <div className="tools-group">
                        {tools.map((tool) => (
                            <ToolIcon
                                key={tool.name}
                                label={tool.name}
                                isActive={activeTool === tool.name}
                                onToggle={() => handleToolToggle(tool.name)}
                            >
                                {tool.icon}
                            </ToolIcon>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
