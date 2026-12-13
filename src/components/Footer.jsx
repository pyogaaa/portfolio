
import { ArrowUp } from "lucide-react";
import { useSettings } from "../context/SettingsContext";

function Footer() {
    const { t } = useSettings();

    return (
        <footer className="
            relative z-10
            bg-[var(--bg-base)]
            text-dark
            border-t border-[var(--panel-border)]
            py-7 sm:py-8
        ">
            <div className="
                max-w-6xl
                mx-auto
                px-6
                sm:pl-8 md:pl-20
                flex flex-col
                md:flex-row
                items-center
                justify-between
                gap-4
            ">

                {/* Logo */}
                <h2 className="text-xl font-bold text-dark">
                    Yoga Pratama
                    <span className="text-accent">.</span>
                </h2>

                {/* Copyright */}
                <p className="text-muted text-xs sm:text-sm text-center">
                    © 2026 Yoga Pratama. {t.footer.copyright}
                </p>

                {/* Back to Top */}
                <a
                    href="#home"
                    className="
                        group
                        inline-flex items-center justify-center
                        gap-2
                        text-muted
                        text-sm font-semibold
                        hover:text-accent
                        transition-colors duration-150
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-accent
                        rounded-sm
                    "
                >
                    {t.footer.backToTop}

                    <ArrowUp
                        size={17}
                        className="
                            transition-transform duration-150
                            group-hover:-translate-y-1
                        "
                    />
                </a>

            </div>
        </footer>
    );
}

export default Footer;
