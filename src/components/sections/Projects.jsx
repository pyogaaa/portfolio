import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { FaGithub, FaBuilding, FaBriefcase } from "react-icons/fa";
import Reveal from "../ui/Reveal";
import CardStack from "../ui/CardStack";
import { openDetail, closeDetail } from "../../lib/DetailNavigation";
import { useSettings } from "../../context/SettingsContext";
import useModal from "../../hooks/useModal";
import { projectMeta } from "../../data/projects";
import { safeExternalUrl } from "../../lib/security";

/* Isi satu kartu proyek (cangkangnya disediakan CardStack).
   Mobile/tablet: gambar di atas, teks di bawah, ringkas.
   Desktop (lg): gambar besar di kiri, teks di kanan. */
function ProjectCardContent({ project, viewLabel }) {
    return (
        <>
            {/* Gambar */}
            <div className="aspect-video lg:aspect-auto w-full lg:w-[58%] shrink-0 overflow-hidden bg-[var(--inset-bg)]">
                <img
                    src={project.thumb ?? project.image}
                    alt={project.name}
                    width="1280"
                    height="720"
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="w-full h-full object-cover object-top"
                />
            </div>

            {/* Informasi */}
            <div className="flex flex-1 flex-col min-h-0 min-w-0 p-4 sm:p-5 lg:p-8">
                <p className="text-accent text-xs lg:text-sm font-semibold mb-2 lg:mb-3">
                    {project.category}
                </p>

                <h3 className="text-lg lg:text-2xl font-bold leading-snug mb-2 lg:mb-4 text-dark">
                    {project.name}
                </h3>

                <p className="text-muted text-sm lg:text-base leading-relaxed line-clamp-2 sm:line-clamp-3 lg:line-clamp-6">
                    {project.description}
                </p>

                <span className="mt-auto pt-3 text-accent text-sm font-semibold">
                    {viewLabel} →
                </span>
            </div>
        </>
    );
}

function Projects() {
    const { t } = useSettings();

    const [selectedProject, setSelectedProject] = useState(null);

    const modalRef = useRef(null);
    const closeButtonRef = useRef(null);

    const isModalOpen = Boolean(selectedProject);

    const projects = projectMeta.map((project, index) => ({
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

    const handleOpenProject = (project) => {
        setSelectedProject(project);
        openDetail("projects", project.slug);
    };

    const handleCloseProject = () => {
        setSelectedProject(null);
        closeDetail("projects");
    };

    // Kunci scroll, jebak fokus, Escape, dan kembalikan fokus
    useModal({
        isOpen: isModalOpen,
        onClose: handleCloseProject,
        modalRef,
        closeButtonRef,
    });

    return (
        <section
            id="projects"
            className="
                projects-grid-background text-dark
                overflow-x-clip
                py-24 sm:py-28
                sm:pl-8 md:pl-12
            "
        >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 pl-8 md:pl-12">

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

                {/* Tumpukan kartu proyek */}
                <Reveal delay={100}>
                    <div className="mt-10 lg:mt-14">
                        <CardStack
                            items={projects}
                            getKey={(project) => project.slug}
                            onSelect={handleOpenProject}
                            getLabel={(project) =>
                                `${t.projects.viewProject}: ${project.name}`
                            }
                            dotLabel={(project) => project.name}
                            ariaLabel={t.projects.heading}
                            prevLabel={t.projects.prev ?? "Previous project"}
                            nextLabel={t.projects.next ?? "Next project"}
                            hint={t.projects.hint ?? "Swipe or tap the card"}
                            renderCard={(project) => (
                                <ProjectCardContent
                                    project={project}
                                    viewLabel={t.projects.viewProject}
                                />
                            )}
                        />
                    </div>
                </Reveal>

                {/* Project Preview Modal */}
                {selectedProject && (
                    <div
                        className="
                            modal-backdrop
                            fixed inset-0 z-[200]
                            bg-[var(--overlay)]
                            flex items-center justify-center
                            p-2 sm:p-4
                            overscroll-contain touch-none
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
                                modal-panel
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
                                    {selectedProject.ownership === "personal" && safeExternalUrl(selectedProject.githubUrl) ? (
                                        <a
                                            href={safeExternalUrl(selectedProject.githubUrl)}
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
                                        decoding="async"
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
                                        flex flex-col
                                        min-h-0 min-w-0
                                        overflow-hidden
                                        bg-[var(--panel-bg)]
                                        border-t md:border-t-0
                                        md:border-l
                                        border-[var(--panel-border)]
                                    "
                                >
                                    {/* Judul tetap di tempat */}
                                    <h4
                                        className="
                                            shrink-0
                                            text-sm font-semibold
                                            text-accent
                                            px-4 pt-4 pb-3
                                            sm:px-6 sm:pt-6
                                        "
                                    >
                                        {t.projects.aboutProject}
                                    </h4>

                                    {/* Hanya teks deskripsi yang bisa digulir */}
                                    <div
                                        className="
                                            flex-1 min-h-0
                                            overflow-y-auto
                                            overscroll-contain
                                            hide-scrollbar
                                            px-4 pb-4
                                            sm:px-6 sm:pb-6
                                        "
                                    >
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
                    </div>
                )}

            </div>
        </section>
    );
}

export default Projects;