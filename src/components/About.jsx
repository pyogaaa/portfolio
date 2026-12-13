
import Reveal from "./Reveal";
import { useSettings } from "../context/SettingsContext";

function Timeline({ items = [], type }) {
    const validItems = Array.isArray(items)
        ? items.filter((item) => item && typeof item === "object")
        : [];

    return (
        <div className="relative">
            {validItems.map((item, index) => {
                const isLast = index === validItems.length - 1;

                return (
                    <div
                        key={`${item.institution ?? "item"}-${index}`}
                        className={`
                            relative grid
                            grid-cols-[16px_minmax(0,1fr)]
                            gap-4 sm:gap-5
                            ${!isLast ? "pb-9 sm:pb-10" : ""}
                        `}
                    >
                        {/* Timeline Line & Node */}
                        <div className="relative flex justify-center">
                            {!isLast && (
                                <span className="
                                    absolute
                                    top-4 bottom-[-2.25rem]
                                    w-px
                                    bg-[var(--panel-border)]
                                " />
                            )}

                            <span
                                className={`
                                    relative z-10
                                    mt-1
                                    w-3 h-3
                                    shrink-0
                                    rounded-full
                                    ring-4
                                    ring-[var(--panel-bg)]
                                    ${
                                        item.active
                                            ? "bg-accent"
                                            : "bg-[var(--muted)]/50"
                                    }
                                `}
                            />
                        </div>

                        {/* Timeline Content */}
                        <div className="min-w-0">
                            <div className="mb-3">
                                <span className="
                                    text-xs sm:text-[15px]
                                    font-semibold tracking-wide
                                    text-accent
                                ">
                                    {item.period}
                                </span>
                            </div>

                            <div className="
                                flex items-start
                                gap-3 sm:gap-4
                            ">
                                <div className="
                                    shrink-0
                                    w-12 h-12 sm:w-14 sm:h-14
                                    rounded-xl
                                    bg-[var(--inset-bg)]
                                    flex items-center justify-center
                                    p-2.5
                                ">
                                    <img
                                        src={item.logo}
                                        alt={`Logo ${item.institution ?? ""}`}
                                        loading="lazy"
                                        className="
                                            w-full h-full
                                            object-contain
                                        "
                                    />
                                </div>

                                <div className="min-w-0 flex-1 pt-0.5">
                                    <h4 className="
                                        text-[15px] sm:text-base
                                        font-bold leading-snug
                                        text-dark
                                    ">
                                        {item.institution}
                                    </h4>

                                    <p className="
                                        text-muted
                                        text-xs sm:text-sm
                                        leading-relaxed
                                        mt-1.5
                                    ">
                                        {type === "education"
                                            ? item.major
                                            : item.position}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

function About() {
    const { t } = useSettings();

    const education = [
        {
            institution: t.about.education.items[0].institution,
            major: t.about.education.items[0].major,
            period: t.about.education.items[0].period,
            logo: "/images/logo-politeknik-negeri-jember.png",
            active: true,
        },
        {
            institution: t.about.education.items[1].institution,
            major: t.about.education.items[1].major,
            period: t.about.education.items[1].period,
            logo: "/images/dicodingacademy_logo.png",
            active: false,
        },
    ];

    const experiences = [
        {
            institution: t.about.experience.items[0].institution,
            position: t.about.experience.items[0].position,
            period: t.about.experience.items[0].period,
            logo: "/images/logo-artristik.png",
            active: false,
        },
        {
            institution: t.about.experience.items[1].institution,
            position: t.about.experience.items[1].position,
            period: t.about.experience.items[1].period,
            logo: "/images/kmipn-vii.png",
            active: false,
        },
    ];

    return (
        <section
            id="about"
            className="
                about-gradient text-dark
                py-24 sm:py-28
                sm:pl-8 md:pl-12
            "
        >
            <div className="max-w-6xl mx-auto px-6">

                {/* Section Heading */}
                <Reveal>
                    <p className="
                        text-accent font-semibold tracking-widest
                        text-sm sm:text-base mb-5
                    ">
                        {t.about.eyebrow}
                    </p>

                    <h2 className="
                        text-3xl sm:text-4xl
                        font-bold leading-tight mb-5
                    ">
                        {t.about.heading}
                        <br />
                        <span className="text-accent">
                            {t.about.headingAccent}
                        </span>
                    </h2>

                    <p className="
                        text-muted text-sm sm:text-base
                        leading-relaxed max-w-2xl
                    ">
                        {t.about.description}
                    </p>
                </Reveal>

                {/* Information Cards */}
                <div className="
                    grid grid-cols-1 md:grid-cols-2
                    gap-6 sm:gap-8 mt-12
                ">

                    {/* Education */}
                    <Reveal delay={50}>
                        <div className="
                            panel panel-hover panel-shadow
                            h-full rounded-2xl
                            p-5 sm:p-7
                        ">
                            <h3 className="
                                text-xl font-bold
                                mb-8
                            ">
                                {t.about.education.title}
                            </h3>

                            <Timeline
                                items={education}
                                type="education"
                            />
                        </div>
                    </Reveal>

                    {/* Experience */}
                    <Reveal delay={200}>
                        <div className="
                            panel panel-hover panel-shadow
                            h-full rounded-2xl
                            p-5 sm:p-7
                        ">
                            <h3 className="
                                text-xl font-bold
                                mb-8
                            ">
                                {t.about.experience.title}
                            </h3>

                            <Timeline
                                items={experiences}
                                type="experience"
                            />
                        </div>
                    </Reveal>

                </div>
            </div>
        </section>
    );
}

export default About;
