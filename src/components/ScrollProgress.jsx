
import { useState, useEffect } from "react";

function ScrollProgress() {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const updateScrollProgress = () => {
            const scrollTop = window.scrollY;

            const documentHeight =
                document.documentElement.scrollHeight -
                window.innerHeight;

            const progress =
                documentHeight > 0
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
        <div className="fixed top-0 left-0 w-full h-1 bg-secondary/70 z-[100]">
            <div
                className="
                    h-full
                    bg-accent
                    shadow-[0_0_10px_rgba(8,114,173,0.7)]
                    transition-[width]
                    duration-150
                    ease-out
                "
                style={{ width: `${scrollProgress}%` }}
            />
        </div>
    );
}

export default ScrollProgress;
