import { GraduationCap, Briefcase } from "lucide-react";

import Reveal from "../ui/Reveal";
import Timeline from "../ui/Timeline";
import { useSettings } from "../../context/SettingsContext";
import { educationMeta, experienceMeta } from "../../data/about";

/* Kepala panel: ikon di tile beraksen, judul, dan jumlah entri. */
function PanelHeading({ icon: Icon, title, count }) {
    return (
        <div className="flex items-center gap-3.5 mb-7 sm:mb-8">
            <span
                className="
                    shrink-0
                    w-11 h-11
                    rounded-xl
                    bg-accent/10 text-accent
                    flex items-center justify-center
                "
                aria-hidden="true"
            >
                <Icon size={22} />
            </span>

            <h3 className="text-xl font-bold text-dark flex-1 min-w-0">
                {title}
            </h3>

            <span
                className="
                    shrink-0
                    min-w-7 h-7 px-2
                    rounded-full
                    border border-[var(--panel-border)]
                    text-xs font-semibold text-muted
                    flex items-center justify-center
                "
                aria-hidden="true"
            >
                {count}
            </span>
        </div>
    );
}

function About() {
    const { t } = useSettings();

    const education = t.about.education.items.map((item, index) => ({
        ...item,
        ...educationMeta[index],
    }));

    const experiences = t.about.experience.items.map((item, index) => ({
        ...item,
        ...experienceMeta[index],
    }));

    return (
        <section
            id="about"
            className="
                about-gradient text-dark
                py-24 sm:py-28
                sm:pl-8 md:pl-12
            "
        >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 pl-8 md:pl-12">

                {/* Section Heading */}
                <Reveal>
                    <p className="text-accent font-semibold tracking-widest text-sm sm:text-base mb-5">
                        {t.about.eyebrow}
                    </p>

                    <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-5">
                        {t.about.heading}
                        <br />
                        <span className="text-accent">
                            {t.about.headingAccent}
                        </span>
                    </h2>

                    <p className="text-muted text-sm sm:text-base leading-relaxed max-w-2xl">
                        {t.about.description}
                    </p>
                </Reveal>

                {/* Education & Experience */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-12">
                    <Reveal delay={50}>
                        <div className="panel panel-hover panel-shadow h-full rounded-2xl p-5 sm:p-7">
                            <PanelHeading
                                icon={GraduationCap}
                                title={t.about.education.title}
                                count={education.length}
                            />

                            <Timeline
                                items={education}
                                type="education"
                                label={t.about.education.title}
                            />
                        </div>
                    </Reveal>

                    <Reveal delay={200}>
                        <div className="panel panel-hover panel-shadow h-full rounded-2xl p-5 sm:p-7">
                            <PanelHeading
                                icon={Briefcase}
                                title={t.about.experience.title}
                                count={experiences.length}
                            />

                            <Timeline
                                items={experiences}
                                type="experience"
                                label={t.about.experience.title}
                            />
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

export default About;
