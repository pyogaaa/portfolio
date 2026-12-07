
import { useEffect, useRef } from "react";

function Parallax({
    children,
    speed = 0.15,
    className = "",
}) {
    const elementRef = useRef(null);

    useEffect(() => {
        const element = elementRef.current;

        if (!element) return;

        // Menghormati pengaturan reduced motion pengguna
        const motionPreference = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        if (motionPreference.matches) return;

        let animationFrame;

        const updateParallax = () => {
            cancelAnimationFrame(animationFrame);

            animationFrame = requestAnimationFrame(() => {
                const rect = element.getBoundingClientRect();

                // Menghitung posisi tengah elemen terhadap layar
                const elementCenter = rect.top + rect.height / 2;
                const screenCenter = window.innerHeight / 2;

                // Menghitung pergerakan berdasarkan posisi scroll
                const movement = (screenCenter - elementCenter) * speed;

                element.style.transform = `translate3d(0, ${movement}px, 0)`;
            });
        };

        window.addEventListener("scroll", updateParallax, {
            passive: true,
        });

        window.addEventListener("resize", updateParallax);

        updateParallax();

        return () => {
            window.removeEventListener("scroll", updateParallax);
            window.removeEventListener("resize", updateParallax);
            cancelAnimationFrame(animationFrame);
        };
    }, [speed]);

    return (
        <div
            ref={elementRef}
            className={className}
            style={{ willChange: "transform" }}
        >
            {children}
        </div>
    );
}

export default Parallax;
