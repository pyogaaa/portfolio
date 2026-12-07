
import { FaInstagram, FaWhatsapp, FaArrowRight } from "react-icons/fa";
import Reveal from "./Reveal";

function Hero() {
    const motto = {
        quote: "Who knows how beautiful it might be at the end of the road; what’s certain is that I’m still on the journey.",
        author: "Monkey D. Luffy",
    };
    const socialMedia = [
        {
            name: "Instagram",
            url: "https://www.instagram.com/yogappratama/",
            icon: <FaInstagram />,
        },
        {
            name: "WhatsApp",
            url: "https://wa.me/6285942912546",
            icon: <FaWhatsapp />,
        },
    ];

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
            "
        >
            {/* Social Media */}
            <div className="
                absolute left-6 top-1/2
                -translate-y-1/2
                hidden lg:flex
                flex-col gap-4
            ">
                {socialMedia.map((social) => (
                    <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={social.name}
                        className="
                            w-12 h-12
                            border border-dark/20
                            rounded-lg
                            flex items-center justify-center
                            text-xl
                            hover:bg-accent
                            hover:border-accent
                            hover:-translate-y-1
                            transition-all duration-300
                        "
                    >
                        {social.icon}
                    </a>
                ))}
            </div>

            {/* Main Content */}
            <div className="
                max-w-6xl
                mx-auto
                w-full
                px-6
                pt-28
                pb-12
                flex-1
                grid grid-cols-1
                md:grid-cols-2
                items-center
                gap-12
            ">

                {/* Text Content */}
                <div className="text-center md:text-left">
                    <Reveal>
                        <p className="
                            text-accent
                            font-semibold
                            tracking-widest
                            text-xl md:text-2xl
                            mb-2
                        ">
                            Welcome,
                        </p>
                        <h1 className="
                            text-4xl
                            md:text-5xl
                            font-bold
                            tracking-tight
                            leading-tight
                        ">
                            I'm Yoga,
                            <br />
                            <span className="italic">
                                Informatics Engineering.
                            </span>
                        </h1>
                    </Reveal>

                    <Reveal delay={150}>
                        <p className="
                            text-dark/70
                            text-base
                            sm:text-lg
                            leading-relaxed
                            max-w-xl
                            mt-6
                            mx-auto
                            md:mx-0
                        ">
                            Flutter Mobile Developer, AI & Deep Learning
                            Enthusiast, and Junior Game Developer.
                            I build digital experiences through technology
                            and creative problem-solving.
                        </p>
                    </Reveal>

                    <Reveal delay={300}>
                        <a
                            href="#projects"
                            className="
                                inline-flex
                                items-center
                                gap-3
                                mt-8
                                px-8 py-3.5
                                bg-accent
                                text-dark
                                rounded-lg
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
                            w-72 h-96
                            sm:w-80 sm:h-[440px]
                            lg:w-[380px] lg:h-[500px]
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
                <div className="
        w-full
        px-6
        pb-10
        pt-6
    ">
                    <div className="
            max-w-6xl
            mx-auto
            border-t border-dark/15
            pt-7
            flex flex-col
            justify-center
            items-center
            text-center
            gap-2
        ">
                        <p className="
                text-sm
                sm:text-base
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
                sm:text-base
                font-medium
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
