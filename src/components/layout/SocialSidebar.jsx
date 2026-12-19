import { socialMedia } from "../../data/socialLinks";
import { safeExternalUrl } from "../../lib/security";

function SocialSidebar() {
    return (
        <aside
            id="social-sidebar"
            aria-label="Social media links"
            className="
                hidden md:flex
                fixed z-40
                left-4 lg:left-6
                top-1/2 -translate-y-1/2
                flex-col gap-3
            "
        >
            {socialMedia.map((social) => {
                const href = safeExternalUrl(social.url);
                const isMail = social.name === "Email";

                if (!href) return null;

                return (
                    <a
                        key={social.name}
                        href={href}
                        target={isMail ? undefined : "_blank"}
                        rel={isMail ? undefined : "noopener noreferrer"}
                        aria-label={social.name}
                        className="
                            group relative
                            w-10 h-10 lg:w-12 lg:h-12
                            rounded-lg
                            border border-[var(--panel-border)]
                            flex items-center justify-center
                            text-dark text-xl
                            bg-[var(--panel-bg)]
                            hover:bg-[var(--panel-bg-hover)]
                            hover:border-[var(--panel-border-hover)]
                            transition-all duration-300
                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-accent
                        "
                    >
                        {social.icon}

                        <span
                            className="
                                absolute left-full ml-3
                                px-3 py-2
                                rounded-lg
                                bg-[var(--tooltip-bg)]
                                border border-[var(--tooltip-border)]
                                text-[var(--tooltip-fg)]
                                shadow-[var(--tooltip-shadow)]
                                text-xs font-semibold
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
                            "
                        >
                            {social.name}
                        </span>
                    </a>
                );
            })}
        </aside>
    );
}

export default SocialSidebar;
