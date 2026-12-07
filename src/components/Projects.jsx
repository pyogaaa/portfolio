
import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { X } from "lucide-react";
import { openDetail, closeDetail } from "./DetailNavigation";

function Projects() {
    const [selectedProject, setSelectedProject] = useState(null);

    const projects = [
        {
            slug: "chatbot-agent-ai",
            name: "Chatbot Agent AI",
            category: "Artificial Intelligence",
            description:
                "A chatbot designed to assist with company operations, specifically in conducting vulnerability assessments using black-box and white-box testing methods.",
            image: "/images/chatbot-agent-ai-va.png",
            link: "#",
        },
        {
            slug: "amuba-note",
            name: "Amuba Note",
            category: "Mobile Application",
            description:
                "A mobile application for note-taking, built using Flutter and Dart, designed to provide a seamless and efficient user experience.",
            image: "/images/amuba-note.png",
            link: "#",
        },
        {
            slug: "toma-care",
            name: "Toma Care",
            category:
                "Mobile Application, Artificial Intelligence and Internet of Things",
            description:
                "A project developed as part of a Project Based Learning initiative, focusing on creating practical solutions to real-world problems.",
            image: "/images/toma-care.png",
            link: "#",
        },
    ];

    // Membuka detail berdasarkan URL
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

        return () => {
            window.removeEventListener("popstate", syncProjectWithUrl);
        };
    }, []);

    // Membuka modal dan mengubah URL
    const handleOpenProject = (project) => {
        setSelectedProject(project);
        openDetail("projects", project.slug);
    };

    // Menutup modal dan mengembalikan URL
    const handleCloseProject = () => {
        setSelectedProject(null);
        closeDetail("projects");
    };

    return (
        <section
            id="projects"
            className="projects-grid-background text-dark py-24"
        >
            <div className="max-w-6xl mx-auto px-6">

                {/* Section Heading */}
                <Reveal>
                    <h2 className="text-4xl font-bold mb-4">
                        My Projects
                    </h2>

                    <p className="text-dark/70 mb-12 max-w-2xl">
                        Here are some projects I have developed
                        throughout my learning and development journey.
                    </p>
                </Reveal>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <Reveal
                            key={project.slug}
                            delay={index * 150}
                        >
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
                                    bg-black/50
                                    backdrop-blur-sm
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
                                {/* Project Image */}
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

                                {/* Project Information */}
                                <div className="p-6 flex flex-col">
                                    <p className="
                                        inline-block
                                        w-fit
                                        text-accent
                                        text-xs
                                        font-semibold
                                        mb-3
                                    ">
                                        {project.category}
                                    </p>

                                    <h3 className="text-xl font-bold mb-3 text-dark">
                                        {project.name}
                                    </h3>

                                    <p className="
                                        text-dark/65
                                        text-sm
                                        leading-relaxed
                                        mb-2
                                    ">
                                        {project.description}
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

                {/* Project Preview Modal */}
                {selectedProject && (
                    <div
                        className="
                            fixed inset-0
                            z-[200]
                            bg-[#061321]/45
                            backdrop-blur-md
                            flex items-center justify-center
                            p-4
                        "
                        onClick={handleCloseProject}
                    >
                        <div
                            className="
                                w-full max-w-5xl
                                max-h-[90vh]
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
                                px-5 py-4
                                bg-[#0B2F4F]/30
                                border-b border-white/15
                            ">
                                <div>
                                    <h3 className="font-bold text-dark">
                                        {selectedProject.name}
                                    </h3>

                                    <p className="text-dark/70 text-sm">
                                        {selectedProject.category}
                                    </p>
                                </div>

                                <button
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

                            {/* Project Preview Content */}
                            <div className="
                                flex-1 min-h-0
                                overflow-y-auto
                                p-5 sm:p-8
                                bg-[#061321]/35
                            ">
                                <div className="max-w-4xl mx-auto">
                                    <div className="
                                        overflow-hidden
                                        rounded-xl
                                        border border-white/10
                                    ">
                                        <img
                                            src={selectedProject.image}
                                            alt={selectedProject.name}
                                            className="
                                                w-full
                                                h-auto
                                                object-contain
                                            "
                                        />
                                    </div>

                                    <div className="mt-6">
                                        <p className="text-dark/75 leading-relaxed">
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
