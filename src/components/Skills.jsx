import {
    SiFlutter,
    SiDart,
    SiPython,
    SiLaravel,
    SiFirebase,
    SiMysql,
    SiReact,
    SiGit,
} from "react-icons/si";

import Reveal from "./Reveal";

function Skills() {
    const skills = [
        {
            name: "Flutter",
            category: "Mobile Development",
            icon: <SiFlutter />,
        },
        {
            name: "Dart",
            category: "Programming Language",
            icon: <SiDart />,
        },
        {
            name: "Python",
            category: "Programming Language",
            icon: <SiPython />,
        },
        {
            name: "React",
            category: "Frontend Development",
            icon: <SiReact />,
        },
        {
            name: "Laravel",
            category: "Backend Development",
            icon: <SiLaravel />,
        },
        {
            name: "Firebase",
            category: "Backend & Database",
            icon: <SiFirebase />,
        },
        {
            name: "MySQL",
            category: "Database Management",
            icon: <SiMysql />,
        },
        {
            name: "Git",
            category: "Version Control",
            icon: <SiGit />,
        },
    ];

    return (
        <section
            id="skills"
            className="skills-grid-background text-dark py-24"
        >
            <div className="max-w-6xl mx-auto px-6">
                <Reveal>
                    <h2 className="text-4xl font-bold mb-12">
                        My Skills
                    </h2>
                </Reveal>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {skills.map((skill, index) => {
                        const remainder = skills.length % 3;
                        const lastRowStart = skills.length - (remainder || 3);

                        let position = "";

                        if (remainder === 1 && index === lastRowStart) {
                            position = "md:col-start-2";
                        }

                        if (remainder === 2 && index === lastRowStart) {
                            position = "md:col-start-1";
                        }

                        if (remainder === 2 && index === lastRowStart + 1) {
                            position = "md:col-start-2";
                        }

                        return (
                            <div key={skill.name} className={position}>
                                <Reveal delay={index * 100}>
                                    <div className="
                    h-full
                    bg-black/50
                    backdrop-blur-sm
                    border border-white/10
                    p-6
                    rounded-xl
                    hover:border-accent
                    hover:-translate-y-2
                    transition-all duration-300
                ">
                                        <div className="text-4xl text-accent mb-5">
                                            {skill.icon}
                                        </div>

                                        <h3 className="text-xl font-bold mb-2 text-dark">
                                            {skill.name}
                                        </h3>

                                        <p className="text-dark/60 text-sm">
                                            {skill.category}
                                        </p>
                                    </div>
                                </Reveal>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Skills;