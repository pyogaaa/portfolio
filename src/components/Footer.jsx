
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
{/* Back to Top - Mobile */}
<a
    href="#home"
    className="
        md:hidden
        group inline-flex items-center justify-center gap-2
        px-4 py-2.5 rounded-lg
        border border-white/20
        glass glass-hover
        text-white text-sm font-semibold
        transition-all duration-300
        hover:-translate-y-1
    "
>
    Back to Top
    <ArrowUp size={18} className="group-hover:-translate-y-1 transition-transform" />
</a>

{/* Back to Top - Desktop */}
<a
    href="#home"
    className="
        hidden md:inline-flex
        items-center gap-2
        text-white/80 
        hover:text-accent transition-colors
    "
>
    Back to Top
    <ArrowUp size={18} />
</a>


            </div>
        </footer>
    );
}

export default Footer;
