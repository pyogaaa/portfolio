
import { useEffect, useRef, useState } from "react";

function Reveal({ children, delay = 0 }) {
    const elementRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = elementRef.current;

        if (!element) return;

        if (!("IntersectionObserver" in window)) {
            setIsVisible(true);
            return;
        }

        let fallbackTimer;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(element);
                    clearTimeout(fallbackTimer);
                }
            },
            {
                threshold: 0,
                rootMargin: "0px",
            }
        );

        observer.observe(element);

        // Fallback jika observer tidak memberikan respons.
        fallbackTimer = setTimeout(() => {
            setIsVisible(true);
            observer.disconnect();
        }, 2000);

        return () => {
            observer.disconnect();
            clearTimeout(fallbackTimer);
        };
    }, []);

    return (
        <div
            ref={elementRef}
            style={{
                transitionDelay: isVisible ? `${delay}ms` : "0ms",
            }}
            className={`
                transition-[opacity,transform]
                duration-300 ease-out
                motion-reduce:transition-none
                ${
                    isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-5"
                }
            `}
        >
            {children}
        </div>
    );
}

export default Reveal;
