
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { FaGithub, FaBuilding, FaBriefcase } from "react-icons/fa";

import Reveal from "./Reveal";
import { openDetail, closeDetail } from "./DetailNavigation";
import { useSettings } from "../context/SettingsContext";

const projectData = [
    {
        slug: "chatbot-agent-ai",
        image: "/images/chatbot-agent-ai-va.png",
        githubUrl: "",
        ownership: "company",
    },
    {
        slug: "trusttok",
        image: "/images/trusttok.png",
        githubUrl: "https://github.com/pyogaaa/TrustTok",
        ownership: "personal",
    },
    {
        slug: "amuba-note",
        image: "/images/amuba-note.png",
        githubUrl: "",
        ownership: "client",
    },
];

function Projects() {
    const { t } = useSettings();

    const [selectedProject, setSelectedProject] = useState(null);

    const modalRef = useRef(null);
    const closeButtonRef = useRef(null);
    const previousFocusRef = useRef(null);

    const projects = projectData.map((project, index) => ({
        ...project,
        ...t.projects.items[index],
    }));

    // Sinkronisasi modal dengan URL
    useEffect(() => {
        const syncProjectWithUrl = () => {
            const [type, slug] = window.location.hash.slice(1).split("/");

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
    }, [t]);

    // Mengunci scroll dan mengatur fokus modal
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

        closeButtonRef.current?.focus();

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                handleCloseProject();
                return;
            }

            if (event.key !== "Tab" || !modalRef.current) return;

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
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.body.style.paddingRight = previousPaddingRight;

            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [selectedProject]);

    // Mengembalikan fokus setelah modal ditutup
    useEffect(() => {
        if (!selectedProject && previousFocusRef.current) {
            previousFocusRef.current.focus();
            previousFocusRef.current = null;
        }
    }, [selectedProject]);

    const handleOpenProject = (project) => {
        previousFocusRef.current = document.activeElement;

        setSelectedProject(project);
        openDetail("projects", project.slug);
    };

    const handleCloseProject = () => {
        setSelectedProject(null);
        closeDetail("projects");
    };

    return (
        <section
            id="projects"
            className="
                projects-grid-background text-dark
                py-24 sm:py-28
                sm:pl-8 md:pl-12
            "
        >
            <div className="max-w-6xl mx-auto px-6">

                {/* Section Heading */}
                <Reveal>
                    <p className="text-accent font-semibold tracking-widest text-sm sm:text-base mb-5">
                        {t.projects.eyebrow}
                    </p>

                    <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-5">
                        {t.projects.heading}
                        <br />
                        <span className="text-accent">
                            {t.projects.headingAccent}
                        </span>
                    </h2>

                    <p className="text-muted text-sm sm:text-base leading-relaxed max-w-2xl">
                        {t.projects.description}
                    </p>
                </Reveal>

                {/* Projects Grid */}
                <div className="
                    grid grid-cols-1
                    md:grid-cols-2
                    xl:grid-cols-3
                    gap-5 sm:gap-6 lg:gap-8
                    mt-12
                ">
                    {projects.map((project) => (
                        <div key={project.slug}>
                            <button
                                type="button"
                                onClick={() => handleOpenProject(project)}
                                aria-label={`${t.projects.viewProject}: ${project.name}`}
                                className="
                                    project-card
                                    panel panel-hover panel-shadow
                                    group block w-full h-full
                                    overflow-hidden rounded-xl
                                    text-left cursor-pointer
                                    focus-visible:outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-accent
                                "
                            >
                                {/* Project Image */}
                                <div className="
                                    aspect-video w-full
                                    overflow-hidden
                                    bg-[var(--inset-bg)]
                                ">
                                    <img
                                        src={project.image}
                                        alt={project.name}
                                        width="1280"
                                        height="720"
                                        className="
                                            w-full h-full
                                            object-cover object-top
                                            project-card-image
                                        "
                                    />
                                </div>

                                {/* Project Information */}
                                <div className="p-5 sm:p-6">
                                    <p className="text-accent text-xs font-semibold mb-3">
                                        {project.category}
                                    </p>

                                    <h3 className="text-lg sm:text-xl font-bold mb-3 text-dark">
                                        {project.name}
                                    </h3>

                                    <p className="text-muted text-sm leading-relaxed line-clamp-3">
                                        {project.description}
                                    </p>

                                    <span className="inline-block mt-5 text-accent text-sm font-semibold">
                                        {t.projects.viewProject} →
                                    </span>
                                </div>
                            </button>
                        </div>
                    ))}
                </div>


                {/* Project Preview Modal */}
                {selectedProject && (
                    <div
                        className="
            fixed inset-0 z-[200]
            bg-black/70
            flex items-center justify-center
            p-2 sm:p-4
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
    panel panel-shadow
    w-[92%] max-w-5xl
    h-[60dvh] max-h-[540px]
    min-h-[280px]
    sm:w-full
    sm:h-[75dvh] sm:max-h-[720px]
    sm:min-h-[380px]
    rounded-xl overflow-hidden
    flex flex-col
"
                            onClick={(event) => event.stopPropagation()}
                        >
                            {/* Modal Header */}
                            <div className="
                flex items-start justify-between
                gap-2 sm:gap-3
                px-3 py-3 sm:px-5 sm:py-4
                bg-[var(--panel-bg)]
                border-b border-[var(--panel-border)]
                shrink-0
            ">
                                <div className="min-w-0 flex-1">
                                    <h3
                                        id="project-modal-title"
                                        className="
                            text-base sm:text-xl
                            font-bold text-dark
                            leading-snug break-words
                        "
                                    >
                                        {selectedProject.name}
                                    </h3>

                                    <p className="text-muted text-xs sm:text-sm mt-1">
                                        {selectedProject.category}
                                    </p>
                                </div>

                                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                                    {/* Project Ownership */}
                                    {selectedProject.ownership === "personal" ? (
                                        <a
                                            href={selectedProject.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={(event) => event.stopPropagation()}
                                            aria-label={t.projects.github}
                                            title={t.projects.github}
                                            className="
                                inline-flex items-center gap-2
                                px-2 sm:px-3 py-2
                                rounded-lg
                                border border-[var(--panel-border)]
                                text-dark
                                hover:text-accent
                                hover:border-accent
                                transition-colors
                            "
                                        >
                                            <FaGithub size={17} />
                                            <span className="hidden sm:inline text-sm font-medium">
                                                GitHub
                                            </span>
                                        </a>
                                    ) : (
                                        <div className="
                            inline-flex items-center gap-2
                            px-2 sm:px-3 py-2
                            rounded-lg
                            bg-[var(--inset-bg)]
                            border border-[var(--panel-border)]
                            text-muted
                        ">
                                            {selectedProject.ownership === "company" ? (
                                                <FaBuilding size={15} />
                                            ) : (
                                                <FaBriefcase size={15} />
                                            )}

                                            <span className="text-[10px] sm:text-sm font-medium whitespace-nowrap">
                                                {selectedProject.ownership === "company"
                                                    ? t.projects.company
                                                    : t.projects.client}
                                            </span>
                                        </div>
                                    )}

                                    {/* Close Button */}
                                    <button
                                        ref={closeButtonRef}
                                        type="button"
                                        onClick={handleCloseProject}
                                        aria-label={t.projects.close}
                                        className="
                            p-2 rounded-lg
                            text-muted
                            hover:bg-[var(--inset-bg)]
                            hover:text-accent
                            transition-colors
                        "
                                    >
                                        <X size={20} />
                                    </button>
                                </div>
                            </div>

                            {/* Modal Content */}
                            <div
                                className="
        flex-1 min-h-0 min-w-0
        grid
        grid-rows-[minmax(190px,30dvh)_minmax(0,1fr)]
        sm:grid-rows-[minmax(210px,43dvh)_minmax(0,1fr)]
        md:grid-rows-1
        md:grid-cols-[minmax(0,1.8fr)_minmax(260px,1fr)]
    "
                            >
                                {/* Image */}
                                <div
                                    className="
        relative
        min-h-0 min-w-0
        overflow-y-auto overflow-x-hidden
        overscroll-contain
        hide-scrollbar
        bg-[var(--inset-bg)]
        flex items-start justify-center
        p-0
    "
                                >
                                    <img
                                        src={selectedProject.image}
                                        alt={selectedProject.name}
                                        className="
            block
            w-full max-w-full
            h-auto
            shrink-0
            object-contain
            object-top
        "
                                    />
                                </div>

                                {/* Description */}
                                <div
                                    className="
            min-h-0 min-w-0
            overflow-y-auto
            overscroll-contain
            hide-scrollbar
            px-4 py-4 sm:p-6
            bg-[var(--panel-bg)]
            border-t md:border-t-0
            md:border-l
            border-[var(--panel-border)]
        "
                                >
                                    <h4
                                        className="
                text-sm font-semibold
                text-accent mb-3
            "
                                    >
                                        {t.projects.aboutProject}
                                    </h4>

                                    <p
                                        className="
                text-muted
                leading-relaxed
                text-sm sm:text-base
                break-words
            "
                                    >
                                        {selectedProject.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </section>
    );
}

export default Projects;
