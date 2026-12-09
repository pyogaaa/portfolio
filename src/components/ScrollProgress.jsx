
import { useState, useEffect } from "react";

function ScrollProgress() {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const updateScrollProgress = () => {
            const scrollTop = window.scrollY;

            const documentHeight =
                document.documentElement.scrollHeight -
                window.innerHeight;

            const progress = documentHeight > 0
                ? (scrollTop / documentHeight) * 100
                : 0;

            setScrollProgress(progress);
        };

        window.addEventListener("scroll", updateScrollProgress);
        updateScrollProgress();

        return () => {
            window.removeEventListener("scroll", updateScrollProgress);
        };
    }, []);

    return (
        <div
            className="
                absolute
                -inset-[1px]
                rounded-[inherit]
                pointer-events-none
                z-20
            "
            style={{
                background: `conic-gradient(
                    from -90deg,
                    #0872AD 0%,
                    #0872AD ${scrollProgress}%,
                    transparent ${scrollProgress}%,
                    transparent 100%
                )`,
                padding: "2px",
                mask: `
                    linear-gradient(#fff 0 0) content-box,
                    linear-gradient(#fff 0 0)
                `,
                maskComposite: "exclude",
                WebkitMaskComposite: "xor",
            }}
        />
    );
}

export default ScrollProgress;
