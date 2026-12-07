
import { useEffect } from "react";

function ScrollToHash() {
    useEffect(() => {
        const sections = document.querySelectorAll("section[id]");

        const observer = new IntersectionObserver(
            (entries) => {
                if (window.location.hash.includes("/")) return;

                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        window.history.replaceState(
                            null,
                            "",
                            `#${entry.target.id}`
                        );
                    }
                });
            },
            {
                threshold: 0,
                rootMargin: "-40% 0px -55% 0px",
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    return null;
}

export default ScrollToHash;
