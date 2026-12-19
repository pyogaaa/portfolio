import { useEffect, useRef } from "react";
import { onMotionReady } from "../../lib/motionReady";

/* ================================
   SHARED OBSERVER
   Satu IntersectionObserver untuk semua elemen Reveal.
   Class diubah langsung di DOM, jadi tidak ada render
   ulang React saat elemen muncul.

   threshold 0  : tidak bergantung pada tinggi elemen,
                  jadi blok tinggi di mobile tetap muncul.
   rootMargin   : animasi baru mulai setelah elemen masuk
                  cukup jauh dari tepi bawah layar, supaya
                  gerakannya terlihat.
================================ */

let sharedObserver = null;

function getObserver() {
    if (sharedObserver) return sharedObserver;
    if (typeof IntersectionObserver === "undefined") return null;

    sharedObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");
                sharedObserver.unobserve(entry.target);
            });
        },
        {
            threshold: 0,
            rootMargin: "0px 0px -12% 0px",
        }
    );

    return sharedObserver;
}

/* variant: "up" (default) | "left" | "right" | "scale" | "fade" */
function Reveal({ children, delay = 0, variant = "up" }) {
    const elementRef = useRef(null);

    useEffect(() => {
        const element = elementRef.current;

        if (!element) return;

        const observer = getObserver();

        // Browser lama: tampilkan langsung.
        if (!observer) {
            element.classList.add("is-visible", "is-done");
            return;
        }

        const handleTransitionEnd = (event) => {
            if (
                event.target === element &&
                event.propertyName === "opacity"
            ) {
                element.classList.add("is-done");
            }
        };

        element.addEventListener("transitionend", handleTransitionEnd);

        const stopWaiting = onMotionReady(() => observer.observe(element));

        return () => {
            stopWaiting();
            observer.unobserve(element);
            element.removeEventListener(
                "transitionend",
                handleTransitionEnd
            );
        };
    }, []);

    return (
        <div
            ref={elementRef}
            data-reveal={variant}
            className="reveal"
            style={{ "--reveal-delay": `${delay}ms` }}
        >
            {children}
        </div>
    );
}

export default Reveal;