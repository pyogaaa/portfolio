import { useEffect } from "react";

/* Menjaga hash URL (#about, #projects, ...) mengikuti section yang
   sedang terlihat. Tidak aktif saat modal terbuka (hash berisi "/"),
   supaya alamat detail seperti #projects/trusttok tidak tertimpa. */
function ScrollToHash() {
    useEffect(() => {
        const sections = document.querySelectorAll("section[id]");

        const observer = new IntersectionObserver(
            (entries) => {
                if (window.location.hash.includes("/")) return;

                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    const nextHash = `#${entry.target.id}`;

                    if (window.location.hash === nextHash) return;

                    // Pertahankan state history yang sudah ada, bukan menimpanya dengan null.
                    window.history.replaceState(
                        window.history.state,
                        "",
                        nextHash
                    );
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