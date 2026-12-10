
import { useEffect, useRef, useState } from "react";

function Reveal({ children, delay = 0 }) {
    const elementRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = elementRef.current;

        if (!element) return;

        // Langsung tampil jika browser tidak mendukung observer
        if (!("IntersectionObserver" in window)) {
            setIsVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(element);
                }
            },
            {
                threshold: 0.05,
                rootMargin: "0px 0px -30px 0px",
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={elementRef}
            style={{
                transitionDelay: isVisible ? `${delay}ms` : "0ms",
            }}
            className={`
                transition-[opacity,transform]
                duration-500 ease-out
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
