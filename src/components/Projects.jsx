
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { openDetail, closeDetail } from "./DetailNavigation";

const projects = [
    {
        slug: "chatbot-agent-ai",
        name: "Chatbot Agent AI",
        category: "Artificial Intelligence",
        ownership: "Company Internship Project",
        githubUrl: "",
        description:
            "A chatbot designed to assist with company operations, specifically in conducting vulnerability assessments using black-box and white-box testing methods.",
        image: "/images/chatbot-agent-ai-va.png",
    },
    {
        slug: "trusttok",
        name: "TrustTok",
        category: "Artificial Intelligence",
        ownership: "Personal Project",
        githubUrl: "https://github.com/pyogaaa/TrustTok",
        description:
            "An AI-powered TikTok trend analysis system using IndoBERT for product name extraction and Bi-LSTM for sentiment analysis. Designed to identify trending products from massive user comments and help businesses make data-driven inventory decisions.",
        image: "/images/trusttok.png",
    },
    {
        slug: "amuba-note",
        name: "Amuba Note",
        category: "Mobile Application",
        ownership: "Client Project",
        githubUrl: "",
        description:
            "A mobile application for note-taking, built using Flutter and Dart, designed to provide a seamless and efficient user experience.",
        image: "/images/amuba-note.png",
    },
];

function Projects() {
    const [selectedProject, setSelectedProject] = useState(null);

    const modalRef = useRef(null);
    const closeButtonRef = useRef(null);

    // Sinkronisasi modal dengan URL
    useEffect(() => {
        const syncProjectWithUrl = () => {
            const [type, slug] = window.location.hash
                .slice(1)
                .split("/");

            if (type !== "projects" || !slug) {
                setSelectedProject(null);
                return;
            }

            const project = projects.find(
                (item) => item.slug === slug
            );

            setSelectedProject(project || null);
        };

        syncProjectWithUrl();

        window.addEventListener("popstate", syncProjectWithUrl);
        window.addEventListener("hashchange", syncProjectWithUrl);

        return () => {
            window.removeEventListener("popstate", syncProjectWithUrl);
            window.removeEventListener("hashchange", syncProjectWithUrl);
        };
    }, []);

    // Mengunci halaman ketika modal aktif
    useEffect(() => {
        if (!selectedProject) return;

        const previousOverflow = document.body.style.overflow;
        const previousPaddingRight = document.body.style.paddingRight;

        const scrollbarWidth =
            window.innerWidth - document.documentElement.clientWidth;

        document.body.style.overflow = "hidden";

        if (scrollbarWidth > 0) {
            document.body.style.paddingRight = `${scrollbarWidth}px`;
        }

        // Fokus diarahkan ke tombol close
        closeButtonRef.current?.focus();

        // Menangani keyboard ketika modal aktif
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                handleCloseProject();
            }

            // Membatasi fokus agar tetap berada di dalam modal
            if (event.key === "Tab" && modalRef.current) {
                const focusableElements =
                    modalRef.current.querySelectorAll(
                        'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                    );

                const firstElement = focusableElements[0];
                const lastElement =
                    focusableElements[focusableElements.length - 1];

                if (!firstElement || !lastElement) {
                    event.preventDefault();
                    return;
                }

                if (
                    event.shiftKey &&
                    document.activeElement === firstElement
                ) {
                    event.preventDefault();
                    lastElement.focus();
                } else if (
                    !event.shiftKey &&
                    document.activeElement === lastElement
                ) {
                    event.preventDefault();
                    firstElement.focus();
                }
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.body.style.paddingRight = previousPaddingRight;

            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [selectedProject]);

    // Membuka modal
    const handleOpenProject = (project) => {
        setSelectedProject(project);
        openDetail("projects", project.slug);
    };

    // Menutup modal
    const handleCloseProject = () => {
        setSelectedProject(null);
        closeDetail("projects");
    };

    // Mengatur posisi kartu secara otomatis
    const getCardPosition = (index) => {
        const remainder = projects.length % 3;
        const lastRowStart = projects.length - (remainder || 3);

        if (remainder === 1 && index === lastRowStart) {
            return "lg:col-start-2";
        }

        if (remainder === 2) {
            if (index === lastRowStart) {
                return "lg:col-start-2";
            }

            if (index === lastRowStart + 1) {
                return "lg:col-start-3";
            }
        }

        return "";
    };

    return (
        <section
            id="projects"
            className="projects-grid-background text-dark py-24"
        >
            <div className="max-w-6xl mx-auto px-6">

                {/* Section Heading */}
                <Reveal>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                        My Projects
                    </h2>

                    <p className="text-dark/70 mb-12 max-w-2xl leading-relaxed">
                        Here are some projects I have developed
                        throughout my learning and development journey.
                    </p>
                </Reveal>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={project.slug}
                            className={getCardPosition(index)}
                        >
                            <Reveal delay={index * 150}>
                                <div
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => handleOpenProject(project)}
                                    onKeyDown={(event) => {
                                        if (
                                            event.key === "Enter" ||
                                            event.key === " "
                                        ) {
                                            event.preventDefault();
                                            handleOpenProject(project);
                                        }
                                    }}
                                    className="
                                        h-full
                                        bg-[#0B2F4F]/45
                                        backdrop-blur-md
                                        border border-white/10
                                        rounded-xl
                                        overflow-hidden
                                        cursor-pointer
                                        hover:border-accent
                                        hover:-translate-y-2
                                        transition-all duration-300
                                        group
                                        focus-visible:outline-none
                                        focus-visible:ring-2
                                        focus-visible:ring-accent
                                    "
                                >
                                    <div className="overflow-hidden">
                                        <img
                                            src={project.image}
                                            alt={project.name}
                                            className="
                                                w-full
                                                aspect-video
                                                object-cover
                                                group-hover:scale-105
                                                transition-transform duration-500
                                            "
                                        />
                                    </div>

                                    <div className="p-6 flex flex-col">
                                        <p className="
                                            inline-block w-fit
                                            text-accent text-xs
                                            font-semibold mb-3
                                        ">
                                            {project.category}
                                        </p>

                                        <h3 className="text-xl font-bold mb-3 text-dark">
                                            {project.name}
                                        </h3>

                                        <p className="
                                            text-dark/65 text-sm
                                            leading-relaxed
                                        ">
                                            {project.description}
                                        </p>
                                    </div>
                                </div>
                            </Reveal>
                        </div>
                    ))}
                </div>

                {/* Project Preview Modal */}
                {selectedProject && (
                    <div
                        className="
                            fixed inset-0
                            z-[200]
                            bg-[#061321]/60
                            backdrop-blur-md
                            flex items-center justify-center
                            p-4
                            overscroll-none
                        "
                        onClick={handleCloseProject}
                    >
                        <div
                            ref={modalRef}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="project-modal-title"
                            tabIndex={-1}
                            className="
                                w-full max-w-5xl
                                h-[90vh]
                                bg-[#0B2F4F]/65
                                backdrop-blur-xl
                                border border-[#1596D1]/30
                                rounded-xl
                                shadow-[0_0_40px_rgba(8,114,173,0.15)]
                                overflow-hidden
                                flex flex-col
                            "
                            onClick={(event) => event.stopPropagation()}
                        >

                            {/* Modal Header */}
                            <div className="
                                flex items-center justify-between
                                gap-4
                                px-5 py-4
                                bg-[#0B2F4F]/30
                                border-b border-white/15
                                shrink-0
                            ">
                                <div className="min-w-0">
                                    <h3
                                        id="project-modal-title"
                                        className="text-xl font-bold text-dark truncate"
                                    >
                                        {selectedProject.name}
                                    </h3>

                                    <p className="text-dark/70 text-sm mt-1">
                                        {selectedProject.category}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">


                                    {/* Project Ownership / GitHub Button */}
                                    {selectedProject.ownership === "Personal Project" &&
                                        selectedProject.githubUrl ? (
                                        <a
                                            href={selectedProject.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={(event) => event.stopPropagation()}
                                            aria-label="View GitHub Repository"
                                            title="View GitHub Repository"
                                            className="
            inline-flex items-center gap-2
            px-3 py-2
            rounded-lg
            border border-white/15
            text-dark
            hover:text-accent
            hover:border-accent
            hover:bg-white/5
            transition-all duration-300
        "
                                        >
                                            <FaGithub size={18} />
                                            <span className="text-sm font-medium">
                                                GitHub
                                            </span>
                                        </a>
                                    ) : (
                                        <span
                                            className="
            inline-flex items-center gap-2
            px-3 py-2
            rounded-lg
            border border-white/15
            text-dark/70
            text-sm font-medium
        "
                                        >
                                            {selectedProject.ownership}
                                        </span>
                                    )}


                                    {/* Close Button */}
                                    <button
                                        ref={closeButtonRef}
                                        onClick={handleCloseProject}
                                        aria-label="Close project preview"
                                        className="
                                            p-2 rounded-lg
                                            text-dark
                                            hover:bg-white/10
                                            hover:text-accent
                                            transition-colors
                                        "
                                    >
                                        <X size={22} />
                                    </button>
                                </div>
                            </div>


                            {/* Image Preview - Independent Scroll */}
                            <div
                                tabIndex={0}
                                aria-label="Project image preview"
                                className="
        flex-1 min-h-0
        overflow-y-auto
        overscroll-contain
        hide-scrollbar
        p-5 sm:p-8
        bg-[#061321]/35
    "
                            >
                                <img
                                    src={selectedProject.image}
                                    alt={selectedProject.name}
                                    className="
            block
            w-full
            h-auto
            object-contain
        "
                                />
                            </div>

                            {/* Description */}
                            <div
                                tabIndex={0}
                                aria-label="Project description"
                                className="
        shrink-0
        max-h-[22vh]
        overflow-y-auto
        overscroll-contain
        hide-scrollbar
        px-5 sm:px-8
        py-5
        bg-[#0B2F4F]/50
        border-t border-white/10
    "
                            >
                                <h4 className="text-sm font-semibold text-accent mb-3">
                                    About This Project
                                </h4>

                                <p className="
        text-dark/75
        leading-relaxed
        text-sm sm:text-base
    ">
                                    {selectedProject.description}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}

export default Projects;
