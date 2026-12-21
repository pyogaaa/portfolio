import {
    SiFlutter,
    SiDart,
    SiPython,
    SiLaravel,
    SiReact,
    SiGit,
    SiJavascript,
    SiHtml5,
    SiPhp,
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa";

import Reveal from "../ui/Reveal";
import { useSettings } from "../../context/SettingsContext";

const LEVEL_ORDER = {
    Advanced: 1,
    Intermediate: 2,
    Beginner: 3,
};

const SKILLS = [
    { name: "Git", category: "Advanced", icon: <SiGit /> },
    { name: "PHP", category: "Advanced", icon: <SiPhp /> },
    { name: "HTML", category: "Advanced", icon: <SiHtml5 /> },
    { name: "CSS", category: "Advanced", icon: <FaCss3Alt /> },
    { name: "Flutter", category: "Intermediate", icon: <SiFlutter /> },
    { name: "Dart", category: "Intermediate", icon: <SiDart /> },
    { name: "Python", category: "Intermediate", icon: <SiPython /> },
    { name: "React", category: "Advanced", icon: <SiReact /> },
    { name: "Laravel", category: "Advanced", icon: <SiLaravel /> },
    { name: "JavaScript", category: "Advanced", icon: <SiJavascript /> },
];

const SORTED_SKILLS = [...SKILLS].sort(
    (a, b) => LEVEL_ORDER[a.category] - LEVEL_ORDER[b.category]
);

function Skills() {
    const { t } = useSettings();

    return (
        <section
            id="skills"
            className="
                skills-grid-background text-dark
                py-24 sm:py-28
                sm:pl-8 md:pl-12
            "
        >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 pl-8 md:pl-12">

                {/* Section Heading */}
                <Reveal>
                    <p className="text-accent font-semibold tracking-widest text-sm sm:text-base mb-5">
                        {t.skills.eyebrow}
                    </p>

                    <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-5">
                        {t.skills.heading}
                        <br />
                        <span className="text-accent">
                            {t.skills.headingAccent}
                        </span>
                    </h2>

                    <p className="text-muted text-sm sm:text-base leading-relaxed max-w-2xl">
                        {t.skills.description}
                    </p>
                </Reveal>

                {/* Skills Grid */}
                <div className="
                    grid grid-cols-2
                    md:grid-cols-3
                    lg:grid-cols-4
                    gap-3 sm:gap-5 md:gap-6
                    mt-12
                ">
                    {SORTED_SKILLS.map((skill, index) => (
                        <Reveal key={skill.name} delay={index * 70}>
                            <div className="
                                panel panel-hover panel-shadow
                                h-full min-h-[145px] sm:min-h-[175px]
                                rounded-xl
                                p-4 sm:p-5 md:p-6
                            ">
                                <div className="
                                    text-3xl sm:text-4xl
                                    text-accent
                                    mb-4 sm:mb-5
                                ">
                                    {skill.icon}
                                </div>

                                <h3 className="
                                    text-base sm:text-lg
                                    font-bold
                                    text-dark
                                    mb-2
                                ">
                                    {skill.name}
                                </h3>

                                <p className="text-xs sm:text-sm text-muted">
                                    {t.skills.levels[skill.category.toLowerCase()]}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;