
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
            category: "Intermediate",
            icon: <SiFlutter />,
        },
        {
            name: "Dart",
            category: "Intermediate",
            icon: <SiDart />,
        },
        {
            name: "Python",
            category: "Intermediate",
            icon: <SiPython />,
        },
        {
            name: "React",
            category: "Intermediate",
            icon: <SiReact />,
        },
        {
            name: "Laravel",
            category: "Intermediate",
            icon: <SiLaravel />,
        },
        {
            name: "Firebase",
            category: "Advanced",
            icon: <SiFirebase />,
        },
        {
            name: "MySQL",
            category: "Advanced",
            icon: <SiMysql />,
        },
        {
            name: "Git",
            category: "Advanced",
            icon: <SiGit />,
        },
    ];

    const sortedSkills = [...skills].sort((a, b) => {
        const order = {
            Advanced: 1,
            Intermediate: 2,
            Beginner: 3,
        };

        return (order[a.category] ?? 99) - (order[b.category] ?? 99);
    });

    return (
        <section
            id="skills"
            className="skills-grid-background text-dark py-24 sm:pl-8
    md:pl-12"
        >
            <div className="max-w-6xl mx-auto px-6">
                <Reveal>
                    <h2 className="text-4xl font-bold mb-12">
                        My Skills
                    </h2>
                </Reveal>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {sortedSkills.map((skill, index) => (
                        <div key={skill.name}>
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
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;
