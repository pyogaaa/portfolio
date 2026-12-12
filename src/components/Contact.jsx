
import Reveal from "./Reveal";
import {
    FaInstagram,
    FaLinkedin,
    FaGithub,
    FaEnvelope,
} from "react-icons/fa";

function Contact() {
    const socialMedia = [
        {
            name: "Instagram",
            url: "https://www.instagram.com/yogappratama/",
            icon: <FaInstagram />,
        },
        {
            name: "LinkedIn",
            url: "https://www.linkedin.com/in/yoga-pratama-287a28392/",
            icon: <FaLinkedin />,
        },
        {
            name: "GitHub",
            url: "https://github.com/pyogaaa",
            icon: <FaGithub />,
        },
    ];

    return (
        <section
            id="contact"
            className="
                contact-gradient text-dark
                py-10 sm:py-20 md:py-24
                sm:pl-8 md:pl-12
            "
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">

                {/* Section Heading */}
                <Reveal>
                    <p className="
                        text-accent
                        font-semibold
                        tracking-widest
                        text-base sm:text-xl md:text-2xl
                        mb-3 sm:mb-5
                    ">
                        Contact
                    </p>

                    <h2 className="
                        text-2xl sm:text-4xl md:text-5xl
                        font-bold
                        tracking-tight
                        leading-tight
                        mb-4 sm:mb-6
                    ">
                        Get in Touch
                    </h2>

                    <p className="
                        text-dark/70
                        text-sm sm:text-base md:text-lg
                        leading-relaxed
                        max-w-2xl
                        mx-auto
                        mb-8 sm:mb-10
                    ">
                        Interested in working together or discussing a project?
                        Feel free to contact me.
                    </p>
                </Reveal>

                {/* Contact Button */}
                <Reveal delay={150}>
                    <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=yogapratama0467@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            inline-flex
                            items-center
                            justify-center
                            gap-3
                            bg-accent
                            text-dark
                            px-6 sm:px-8
                            py-3 sm:py-4
                            text-sm sm:text-base
                            font-semibold
                            hover:brightness-110
                            hover:-translate-y-1
                            transition-all duration-300
                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-accent
                        "
                    >
                        <FaEnvelope className="text-lg" />
                        Contact Me
                    </a>
                </Reveal>

                {/* Social Media */}
                <Reveal delay={300}>
                    <div
                        id="contact-social"
                        className="
                            flex
                            justify-center
                            gap-4 sm:gap-5
                            mt-10 sm:mt-12
                        "
                    >
                        {socialMedia.map((social) => (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.name}
                                className="
                                    group
                                    relative
                                    w-11 h-11 sm:w-12 sm:h-12
                                    border border-white/15
                                    flex items-center justify-center
                                    text-dark/70
                                    text-lg sm:text-xl
                                    hover:bg-accent
                                    hover:border-accent
                                    hover:text-dark
                                    hover:-translate-y-1
                                    transition-all duration-300
                                    focus-visible:outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-accent
                                "
                            >
                                {social.icon}

                                {/* Tooltip */}
                                <span
                                    className="
                                        absolute
                                        bottom-full
                                        mb-3
                                        left-1/2
                                        -translate-x-1/2
                                        px-3 py-2
                                        rounded-lg
                                        bg-[#0B2F4F]
                                        border border-[#1596D1]/30
                                        text-white text-xs font-semibold
                                        whitespace-nowrap
                                        opacity-0 invisible
                                        translate-y-2
                                        group-hover:opacity-100
                                        group-hover:visible
                                        group-hover:translate-y-0
                                        group-focus-visible:opacity-100
                                        group-focus-visible:visible
                                        group-focus-visible:translate-y-0
                                        transition-all duration-200
                                        pointer-events-none
                                        shadow-lg
                                    "
                                >
                                    {social.name}
                                </span>
                            </a>
                        ))}
                    </div>
                </Reveal>

            </div>
        </section>
    );
}

export default Contact;
