
import Reveal from "./Reveal";

function About() {
    const education = [
        {
            institution: "Politeknik Negeri Jember",
            major: "D-4, Informatics Engineering",
            startYear: "2023",
            endYear: "Present",
            logo: "/images/logo-politeknik-negeri-jember.png",
        },
        {
            institution: "Dicoding Academy",
            major: "Artificial intelligence",
            startYear: "Des 2025",
            endYear: "Jun 2026",
            logo: "/images/dicodingacademy_logo.png",
        },
    ];

    const experiences = [
        {
            institution: "PT Artristik Studio Bandung",
            position: "AI Agent Developer Intern",
            startYear: "Juli 2026",
            endYear: "November 2026",
            logo: "/images/logo-artristik.png",
        },
        {
            institution: "BAKORMA",
            position: "Junior Game Developer",
            startYear: "Juli 2025",
            endYear: "Oktober 2025",
            logo: "/images/bakorma.png",
        },
    ];

    return (
        <section
            id="about"
            className="about-gradient text-dark py-28"
        >
            <div className="max-w-6xl mx-auto px-6">

                {/* Section Heading */}
                <Reveal>
                    <p className="text-accent font-semibold tracking-widest text-xl mb-5">
                        About Me
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Turning ideas into
                        <br />
                        digital experiences.
                    </h2>

                    <p className="text-dark/65 text-lg leading-relaxed max-w-3xl">
                        I am an Informatics Engineering student passionate
                        about mobile development, artificial intelligence,
                        and game development.
                        I enjoy building applications, exploring new
                        technologies, and solving real-world problems
                        through technology.
                    </p>
                </Reveal>

                {/* Information Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">

                    {/* Education */}
                    <Reveal delay={100}>
                        <div className="
                            glass glass-hover
                            h-full rounded-2xl p-7
                        ">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-bold">
                                    Education
                                </h3>
                            </div>

                            <div className="flex flex-col gap-7">
                                {education.map((item, index) => (
                                    <div
                                        key={index}
                                        className="
                                            flex items-center gap-5
                                            border-b border-dark/10
                                            pb-7 last:border-0 last:pb-0
                                        "
                                    >
                                        {/* Logo */}
                                        <div className="
                                            w-20 h-20 shrink-0
                                            bg-dark/10
                                            border border-dark/10
                                            rounded-xl p-3
                                            flex items-center justify-center
                                        ">
                                            <img
                                                src={item.logo}
                                                alt={`Logo ${item.institution}`}
                                                className="w-full h-full object-contain"
                                            />
                                        </div>

                                        {/* Information */}
                                        <div className="min-w-0">
                                            <h4 className="text-lg font-bold leading-snug">
                                                {item.institution}
                                            </h4>

                                            <p className="text-dark/60 text-sm mt-2">
                                                {item.major}
                                            </p>

                                            <p className="text-accent text-sm font-medium mt-2">
                                                {item.startYear} – {item.endYear}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Reveal>

                    {/* Experience */}
                    <Reveal delay={250}>
                        <div className="
                            glass glass-hover
                            h-full rounded-2xl p-7
                        ">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-bold">
                                    Experience
                                </h3>
                            </div>

                            <div className="flex flex-col gap-7">
                                {experiences.map((item, index) => (
                                    <div
                                        key={index}
                                        className="
                                            flex items-center gap-5
                                            border-b border-dark/10
                                            pb-7 last:border-0 last:pb-0
                                        "
                                    >
                                        {/* Logo */}
                                        <div className="
                                            w-20 h-20 shrink-0
                                            bg-dark/10
                                            border border-dark/10
                                            rounded-xl p-3
                                            flex items-center justify-center
                                        ">
                                            <img
                                                src={item.logo}
                                                alt={`Logo ${item.institution}`}
                                                className="w-full h-full object-contain"
                                            />
                                        </div>

                                        {/* Information */}
                                        <div className="min-w-0">
                                            <h4 className="text-lg font-bold leading-snug">
                                                {item.institution}
                                            </h4>

                                            <p className="text-dark/60 text-sm mt-2">
                                                {item.position}
                                            </p>

                                            <p className="text-accent text-sm font-medium mt-2">
                                                {item.startYear} – {item.endYear}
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
