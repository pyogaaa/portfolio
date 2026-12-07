import { ArrowUp } from "lucide-react";
import Reveal from "./Reveal";

function Footer() {
    return (
        <footer className="bg-black text-dark py-8">
            <div className="
                max-w-6xl
                mx-auto
                px-6
                flex flex-col
                md:flex-row
                items-center
                justify-between
                gap-4
            ">

                <Reveal>
                    <h2 className="text-xl font-bold">
                        Yoga Pratama
                        <span className="text-accent">.</span>
                    </h2>
                </Reveal>

                <Reveal delay={100}>
                    <p className="text-dark/60 text-sm text-center">
                        © 2026 Yoga Pratama. All rights reserved.
                    </p>
                </Reveal>

                <Reveal delay={200}>
                    <a
                        href="#home"
                        className="
                            group
                            inline-flex
                            items-center
                            gap-2
                            text-dark/70
                            font-medium
                            hover:text-accent
                            transition-colors duration-300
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
                </Reveal>

            </div>
        </footer>
    );
}

export default Footer;