
import { useEffect, useRef, useState } from "react";

function Reveal({ children, delay = 0 }) {
    const elementRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = elementRef.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            {
                threshold: 0.01,
                rootMargin: "0px 0px 100px 0px",
            }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, []);

    return (
        <div
            ref={elementRef}
            style={{
                transitionDelay: `${isVisible ? delay : 0}ms`,
            }}
            className={`reveal-motion transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
                isVisible
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-6 scale-[0.99]"
            }`}
        >
            {children}
        </div>
    );
}

export default Reveal;
