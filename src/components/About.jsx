
import Reveal from "./Reveal";
import { useSettings } from "../context/SettingsContext";

function About() {
    const { t } = useSettings();

    const education = [
        {
            institution: t.about.education.items[0].institution,
            major: t.about.education.items[0].major,
            period: t.about.education.items[0].period,
            logo: "/images/logo-politeknik-negeri-jember.png",
        },
        {
            institution: t.about.education.items[1].institution,
            major: t.about.education.items[1].major,
            period: t.about.education.items[1].period,
            logo: "/images/dicodingacademy_logo.png",
        },
    ];

    const experiences = [
        {
            institution: t.about.experience.items[0].institution,
            position: t.about.experience.items[0].position,
            period: t.about.experience.items[0].period,
            logo: "/images/logo-artristik.png",
        },
        {
            institution: t.about.experience.items[1].institution,
            position: t.about.experience.items[1].position,
            period: t.about.experience.items[1].period,
            logo: "/images/kmipn-vii.png",
        },
    ];

    return (
        <section
            id="about"
            className="about-gradient text-dark py-24 sm:py-28 sm:pl-8 md:pl-12"
        >
            <div className="max-w-6xl mx-auto px-6">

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

                {/* Information Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-12">

                    {/* Education */}
                    <Reveal delay={50}>
                        <div className="panel panel-hover panel-shadow h-full rounded-2xl p-5 sm:p-7">
                            <h3 className="text-xl font-bold mb-8">
                                {t.about.education.title}
                            </h3>

                            <div className="flex flex-col gap-7">
                                {education.map((item, index) => (
                                    <div
                                        key={index}
                                        className="
                                            flex items-center gap-4 sm:gap-5
                                            border-b border-[var(--panel-border)]
                                            pb-7 last:border-0 last:pb-0
                                        "
                                    >
                                        <div className="
                                            w-16 h-16 sm:w-20 sm:h-20 shrink-0
                                            bg-[var(--inset-bg)]
                                            border border-[var(--panel-border)]
                                            rounded-xl p-3
                                            flex items-center justify-center
                                        ">
                                            <img
                                                src={item.logo}
                                                alt={`Logo ${item.institution}`}
                                                className="w-full h-full object-contain"
                                            />
                                        </div>

                                        <div className="min-w-0">
                                            <h4 className="text-base sm:text-lg font-bold leading-snug">
                                                {item.institution}
                                            </h4>

                                            <p className="text-muted text-sm mt-2">
                                                {item.major}
                                            </p>

                                            <p className="text-accent text-sm font-semibold mt-2">
                                                {item.period}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Reveal>

                    {/* Experience */}
                    <Reveal delay={200}>
                        <div className="panel panel-hover panel-shadow h-full rounded-2xl p-5 sm:p-7">
                            <h3 className="text-xl font-bold mb-8">
                                {t.about.experience.title}
                            </h3>

                            <div className="flex flex-col gap-7">
                                {experiences.map((item, index) => (
                                    <div
                                        key={index}
                                        className="
                                            flex items-center gap-4 sm:gap-5
                                            border-b border-[var(--panel-border)]
                                            pb-7 last:border-0 last:pb-0
                                        "
                                    >
                                        <div className="
                                            w-16 h-16 sm:w-20 sm:h-20 shrink-0
                                            bg-[var(--inset-bg)]
                                            border border-[var(--panel-border)]
                                            rounded-xl p-3
                                            flex items-center justify-center
                                        ">
                                            <img
                                                src={item.logo}
                                                alt={`Logo ${item.institution}`}
                                                className="w-full h-full object-contain"
                                            />
                                        </div>

                                        <div className="min-w-0">
                                            <h4 className="text-base sm:text-lg font-bold leading-snug">
                                                {item.institution}
                                            </h4>

                                            <p className="text-muted text-sm mt-2">
                                                {item.position}
                                            </p>

                                            <p className="text-accent text-sm font-semibold mt-2">
                                                {item.period}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Reveal>

                </div>
            </div>
        </section>
    );
}

export default About;
