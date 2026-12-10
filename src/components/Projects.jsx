
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { X } from "lucide-react";
import { FaGithub, FaBuilding, FaBriefcase } from "react-icons/fa";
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
            className="
        projects-grid-background text-dark
        py-16 sm:py-24
        sm:pl-8 md:pl-12
    "
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6">

                {/* Section Heading */}
                <Reveal>
                    <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-3 sm:mb-4">
                        My Projects
                    </h2>

                    <p className="text-sm sm:text-base text-dark/70 mb-8 sm:mb-12 max-w-2xl leading-relaxed">
                        Here are some projects I have developed
                        throughout my learning and development journey.
                    </p>
                </Reveal>

                {/* Projects Grid */}
                <div className="
    grid
    grid-cols-1
    md:grid-cols-2
    xl:grid-cols-3
    gap-6 lg:gap-8
">
                    {projects.map((project, index) => (
                        <div
                            key={project.slug}
                            className={getCardPosition(index)}
                        >
                            <Reveal delay={index * 100}>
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
                                    <div className="aspect-video w-full overflow-hidden">
                                        <img
                                            src={project.image}
                                            alt={project.name}
                                            className="
            w-full h-full
            object-cover
            object-top
            scale-110
            group-hover:scale-115
            transition-transform duration-500
        "
                                        />
                                    </div>

                                    <div className="p-4 sm:p-6 flex flex-col">
                                        <p className="
        inline-block w-fit
        text-accent text-[11px] sm:text-xs
        font-semibold mb-2 sm:mb-3
    ">
                                            {project.category}
                                        </p>

                                        <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-dark">
                                            {project.name}
                                        </h3>

                                        <p className="
        text-dark/65 text-xs sm:text-sm
        leading-relaxed
        line-clamp-3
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
h-[68dvh]
max-h-[680px]
min-h-[380px]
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
    flex items-start justify-between
    gap-2 sm:gap-4
    px-3 py-3 sm:px-5 sm:py-4
    bg-[#0B2F4F]/30
    border-b border-white/15
    shrink-0
">
                                {/* Project Information */}
                                <div className="min-w-0 flex-1">
                                    <h3
                                        id="project-modal-title"
                                        className="
                text-base sm:text-xl
                font-bold text-dark
                leading-snug
                whitespace-normal
                break-words
            "
                                    >
                                        {selectedProject.name}
                                    </h3>

                                    <p className="
            text-dark/70
            text-xs sm:text-sm
            mt-1
            leading-relaxed
        ">
                                        {selectedProject.category}
                                    </p>
                                </div>

                                {/* Ownership & Actions */}
                                <div className="
        flex items-center
        gap-1.5 sm:gap-2
        shrink-0
    ">

                                    {/* Project Ownership */}
                                    {selectedProject.ownership === "Personal Project" ? (
                                        selectedProject.githubUrl && (
                                            <a
                                                href={selectedProject.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={(event) => event.stopPropagation()}
                                                aria-label="View GitHub Repository"
                                                title="View GitHub Repository"
                                                className="
                        inline-flex items-center gap-1.5
                        px-2 sm:px-3
                        py-2
                        rounded-lg
                        border border-white/15
                        text-dark
                        hover:text-accent
                        hover:border-accent
                        hover:bg-white/5
                        transition-all duration-300
                    "
                                            >
                                                <FaGithub size={17} />

                                                <span className="hidden sm:inline text-sm font-medium">
                                                    GitHub
                                                </span>
                                            </a>
                                        )
                                    ) : (
                                        <div className="
                inline-flex items-center gap-1.5
                px-2 sm:px-3
                py-2
                rounded-lg
                border border-white/15
                text-dark/80
                bg-white/5
            ">
                                            {selectedProject.ownership === "Company Internship Project" ? (
                                                <FaBuilding size={15} />
                                            ) : (
                                                <FaBriefcase size={15} />
                                            )}

                                            <span className="text-[10px] sm:text-sm font-medium whitespace-nowrap">
                                                {selectedProject.ownership === "Company Internship Project"
                                                    ? "Company"
                                                    : "Client"
                                                }
                                            </span>
                                        </div>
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
                                        <X size={20} />
                                    </button>
                                </div>
                            </div>






                            {/* Modal Content - Independent Scroll */}
                            <div className="
    flex-1 min-h-0
    grid
    grid-rows-[minmax(0,1fr)_minmax(0,1fr)]
    content-start
    md:grid-rows-1
    md:grid-cols-[minmax(0,1.8fr)_minmax(260px,1fr)]
    md:content-stretch
">




                                <div className="
    min-h-0 min-w-0
    overflow-y-auto
    overflow-x-hidden
    overscroll-contain
    hide-scrollbar
    bg-[#061321]/35
">
                                    <div className="
        w-full
        h-fit
        flex justify-center items-start
        p-2 sm:p-3 md:p-4
    ">
                                        <img
                                            src={selectedProject.image}
                                            alt={selectedProject.name}
                                            className="
                block
                w-auto
                h-auto
                max-w-full
                object-contain
                rounded-lg
            "
                                        />
                                    </div>
                                </div>


                                {/* Description */}

                                <div className="
    min-h-0 min-w-0
    h-full
    overflow-y-auto
    overflow-x-hidden
    overscroll-contain
    hide-scrollbar
    px-4 py-4 sm:p-6
    bg-[#0B2F4F]/50
    border-t md:border-t-0
    md:border-l
    border-white/10
">
                                    <h4 className="text-sm font-semibold text-accent mb-3">
                                        About This Project
                                    </h4>

                                    <p className="
        text-dark/75
        leading-relaxed
        text-sm sm:text-base
        break-words
    ">
                                        {selectedProject.description}
                                    </p>
                                </div>
                            </div>


                        </div>


                    </div>
                )}
            </div>
        </section >
    );
}

export default Projects;
