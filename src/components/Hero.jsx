
import {
    FaArrowRight,
    FaFileAlt,
    FaDownload
} from "react-icons/fa";

import Reveal from "./Reveal";

function Hero() {
    const motto = {
        quote: "Who knows how beautiful it might be at the end of the road; what’s certain is that I’m still on the journey.",
        author: "Monkey D. Luffy",
    };

    return (
        <section
            id="home"
            className="
                hero-gradient
                relative
                min-h-screen
                text-dark
                flex flex-col
                justify-center
                sm:pl-8
                md:pl-12
            "
        >
            {/* Main Content */}
            <div className="
                max-w-6xl
                mx-auto
                w-full
                px-5 sm:px-6
                pt-24 sm:pt-28
                pb-10 sm:pb-12
                flex-1
                grid grid-cols-1
                md:grid-cols-2
                items-center
                gap-10 md:gap-12
            ">

                {/* Text Content */}
                <div className="text-center md:text-left">

                    <Reveal>
                        <p className="
                            text-accent
                            font-semibold
                            tracking-widest
                            text-lg md:text-xl
                            mb-2
                        ">
                            Welcome,
                        </p>

                        <h1 className="
                            text-4xl
                            sm:text-5xl
                            md:text-6xl
                            font-bold
                            tracking-tight
                            leading-tight
                        ">
                            I'm Yoga<span className="text-accent">.</span>
                        </h1>

                        <p className="
                            mt-4
                            max-w-lg
                            mx-auto md:mx-0
                            text-sm sm:text-base
                            leading-relaxed
                            text-dark/70
                        ">
                            Informatics student passionate about software
                            development, artificial intelligence, and
                            building meaningful digital solutions.
                        </p>
                    </Reveal>

                    {/* Resume & CV Buttons */}
                    <Reveal delay={200}>
                        <div className="
                            flex
                            flex-row
                            justify-center
                            md:justify-start
                            items-center
                            gap-3
                            mt-6
                        ">

                            {/* Resume */}
                            <a
                                href="/documents/resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="View Resume"
                                className="
                                    glass glass-hover
                                    inline-flex
                                    items-center
                                    gap-2
                                    px-3 sm:px-4
                                    py-2
                                    rounded-lg
                                    text-dark
                                    transition-all duration-300
                                    group
                                "
                            >
                                <span className="
                                    flex items-center justify-center
                                    w-8 h-8
                                    rounded-md
                                    bg-accent/20
                                    text-blue-light
                                    group-hover:bg-accent/30
                                    transition-all duration-300
                                ">
                                    <FaFileAlt className="text-base" />
                                </span>

                                <span className="
                                    text-xs sm:text-sm
                                    font-semibold
                                ">
                                    Resume
                                </span>
                            </a>

                            {/* CV */}
                            <a
                                href="/documents/cv.pdf"
                                download
                                aria-label="Download CV"
                                className="
                                    glass glass-hover
                                    inline-flex
                                    items-center
                                    gap-2
                                    px-3 sm:px-4
                                    py-2
                                    rounded-lg
                                    text-dark
                                    transition-all duration-300
                                    group
                                "
                            >
                                <span className="
                                    flex items-center justify-center
                                    w-8 h-8
                                    rounded-md
                                    bg-accent/20
                                    text-blue-light
                                    group-hover:bg-accent/30
                                    transition-all duration-300
                                ">
                                    <FaDownload className="text-base" />
                                </span>

                                <span className="
                                    text-xs sm:text-sm
                                    font-semibold
                                ">
                                    CV
                                </span>
                            </a>

                        </div>
                    </Reveal>

                    {/* Explore Button */}
                    <Reveal delay={300}>
                        <a
                            href="#projects"
                            className="
                                inline-flex
                                items-center
                                gap-2
                                mt-7
                                px-6 sm:px-8
                                py-3
                                bg-accent
                                text-dark
                                rounded-lg
                                text-sm sm:text-base
                                font-semibold
                                hover:brightness-110
                                hover:-translate-y-1
                                transition-all duration-300
                                group
                            "
                        >
                            Explore My Work

                            <FaArrowRight className="
                                text-sm
                                group-hover:translate-x-1
                                transition-transform duration-300
                            " />
                        </a>
                    </Reveal>

                </div>

                {/* Profile Image */}
                <Reveal delay={200}>
                    <div className="
                        flex
                        justify-center
                        md:justify-end
                        items-center
                    ">
                        <div className="
                            relative
                            w-64 h-80
                            sm:w-72 sm:h-96
                            lg:w-[360px] lg:h-[470px]
                        ">

                            {/* Decorative Border */}
                            <div className="
                                absolute
                                inset-4
                                border border-accent/50
                                rounded-2xl
                                translate-x-4
                                translate-y-4
                            " />

                            <img
                                src="/images/profile.jpg"
                                alt="Profile Yoga Pratama"
                                className="
                                    relative
                                    w-full h-full
                                    object-cover
                                    object-top
                                    rounded-2xl
                                    shadow-2xl
                                    [mask-image:linear-gradient(to_bottom,black_90%,transparent_100%)]
                                    hover:scale-[1.02]
                                    transition-transform duration-500
                                "
                            />

                        </div>
                    </div>
                </Reveal>

            </div>

            {/* Motto */}
            <Reveal delay={400}>
                <div className="w-full px-4 pb-8 sm:pb-10 pt-5">
                    <div className="
                        max-w-6xl
                        mx-auto
                        border-t border-dark/15
                        pt-6
                        flex flex-col
                        justify-center
                        items-center
                        text-center
                        gap-2
                    ">
                        <p className="
                            text-xs
                            sm:text-sm
                            md:text-base
                            font-normal
                            tracking-normal
                            leading-relaxed
                            text-dark/70
                            max-w-3xl
                        ">
                            “{motto.quote}”
                        </p>

                        <p className="
                            text-xs
                            sm:text-sm
                            md:text-base
                            font-normal
                            tracking-wide
                            text-dark/70
                        ">
                            ({motto.author})
                        </p>
                    </div>
                </div>
            </Reveal>

        </section>
    );
}

export default Hero;
