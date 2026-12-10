
import Reveal from "./Reveal";
import {
    FaInstagram,
    FaLinkedin,
    FaGithub,
    FaEnvelope,
} from "react-icons/fa";

function Contact() {
    return (
        <section
            id="contact"
            className="contact-gradient text-dark py-28 sm:pl-8
    md:pl-12"
        >
            <div className="max-w-6xl mx-auto px-6 text-center">

                {/* Section Heading */}
                <Reveal>
                    <p className="
                        text-accent
                        font-semibold
                        tracking-widest
                        text-xl md:text-2xl
                        mb-5
                    ">
                        Contact
                    </p>

                    <h2 className="
                        text-4xl md:text-5xl
                        font-bold
                        tracking-tight
                        leading-tight
                        mb-6
                    ">
                        Get in Touch
                    </h2>

                    <p className="
                        text-dark/70
                        text-base sm:text-lg
                        leading-relaxed
                        max-w-2xl
                        mx-auto
                        mb-10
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
                            px-8 py-4
                            font-semibold
                            hover:brightness-110
                            hover:-translate-y-1
                            transition-all duration-300
                        "
                    >
                        <FaEnvelope className="text-lg" />
                        Contact Me
                    </a>
                </Reveal>

                {/* Social Media */}
                <Reveal delay={300}>
                    <div id="contact-social"
                        className="
                        flex
                        justify-center
                        gap-5
                        mt-12
                    ">

                        {/* Instagram */}
                        <a
                            href="https://www.instagram.com/yogappratama/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                            className="
                                w-12 h-12
                                border border-white/15
                                flex items-center justify-center
                                text-dark/70
                                text-xl
                                hover:bg-accent
                                hover:border-accent
                                hover:text-dark
                                hover:-translate-y-1
                                transition-all duration-300
                            "
                        >
                            <FaInstagram />
                        </a>

                        {/* LinkedIn */}
                        <a
                            href="https://www.linkedin.com/in/yoga-pratama-287a28392/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="
                                w-12 h-12
                                border border-white/15
                                flex items-center justify-center
                                text-dark/70
                                text-xl
                                hover:bg-accent
                                hover:border-accent
                                hover:text-dark
                                hover:-translate-y-1
                                transition-all duration-300
                            "
                        >
                            <FaLinkedin />
                        </a>

                        {/* GitHub */}
                        <a
                            href="https://github.com/pyogaaa"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="
                                w-12 h-12
                                border border-white/15
                                flex items-center justify-center
                                text-dark/70
                                text-xl
                                hover:bg-accent
                                hover:border-accent
                                hover:text-dark
                                hover:-translate-y-1
                                transition-all duration-300
                            "
                        >
                            <FaGithub />
                        </a>

                    </div>
                </Reveal>

            </div>
        </section>
    );
}

export default Contact;
