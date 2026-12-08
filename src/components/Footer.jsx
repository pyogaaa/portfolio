
import { ArrowUp } from "lucide-react";

function Footer() {
    return (
        <footer className="glass text-white py-8 relative z-10">
            <div className="
                max-w-6xl
                mx-auto
                px-6
                md:pl-20
                flex flex-col
                md:flex-row
                items-center
                justify-between
                gap-4
            ">

                {/* Logo */}
                <h2 className="text-xl font-bold text-white">
                    Yoga Pratama
                    <span className="text-accent">.</span>
                </h2>

                {/* Copyright */}
                <p className="text-white/80 text-sm text-center">
                    © 2026 Yoga Pratama. All rights reserved.
                </p>

                {/* Back to Top */}
                <a
                    href="#home"
                    className="
                        group
                        inline-flex
                        items-center
                        gap-2
                        text-white/90
                        font-medium
                        hover:text-accent
                        transition-colors duration-300
                        cursor-pointer
                    "
                >
                    Back to Top

                    <ArrowUp
                        size={20}
                        className="
                            transition-transform duration-300
                            group-hover:-translate-y-1
                        "
                    />
                </a>

            </div>
        </footer>
    );
}

export default Footer;
