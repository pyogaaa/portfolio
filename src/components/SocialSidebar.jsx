
import { useEffect, useState } from "react";
import {
    FaInstagram,
    FaLinkedin,
    FaGithub,
    FaEnvelope,
} from "react-icons/fa";

function SocialSidebar() {
    const [isContactSocialVisible, setIsContactSocialVisible] = useState(false);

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
        {
            name: "Email",
            url: "mailto:yogapratama0467@gmail.com",
            icon: <FaEnvelope />,
        },
    ];

    useEffect(() => {
        const contactSocial = document.querySelector("#contact-social");

        if (!contactSocial) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsContactSocialVisible(entry.isIntersecting);
            },
            {
                threshold: 0.5,
            }
        );

        observer.observe(contactSocial);

        return () => observer.disconnect();
    }, []);

    return (
        <aside
            aria-label="Social media links"
            className={`
                hidden md:flex
                fixed z-40
                left-4 lg:left-6
                top-1/2 -translate-y-1/2
                flex-col gap-3
                transition-all duration-300
                ${
                    isContactSocialVisible
                        ? "opacity-0 invisible pointer-events-none"
                        : "opacity-100 visible"
                }
            `}
        >
            {socialMedia.map((social) => (
                <a
                    key={social.name}
                    href={social.url}
                    target={social.name === "Email" ? undefined : "_blank"}
                    rel={
                        social.name === "Email"
                            ? undefined
                            : "noopener noreferrer"
                    }
                    aria-label={social.name}
                    className="
                        group
                        relative
                        w-10 h-10
                        lg:w-12 lg:h-12
                        rounded-lg
                        border border-dark/20
                        flex items-center justify-center
                        text-dark text-xl
                        glass glass-hover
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
                            left-full
                            ml-3
                            px-3 py-2
                            rounded-lg
                            bg-[#0B2F4F]
                            border border-[#1596D1]/30
                            text-white text-xs font-semibold
                            whitespace-nowrap
                            opacity-0 invisible
                            -translate-x-2
                            group-hover:opacity-100
                            group-hover:visible
                            group-hover:translate-x-0
                            group-focus-visible:opacity-100
                            group-focus-visible:visible
                            group-focus-visible:translate-x-0
                            transition-all duration-200
                            pointer-events-none
                            shadow-lg
                        "
                    >
                        {social.name}
                    </span>
                </a>
            ))}
        </aside>
    );
}

export default SocialSidebar;
