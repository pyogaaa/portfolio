import { useEffect, useRef } from "react";

/* Cincin progress scroll di sekeliling navbar.
   Nilainya ditulis ke CSS variable (--sp) lewat
   requestAnimationFrame, jadi scroll tidak memicu
   render ulang React. */
function ScrollProgress() {
    const ringRef = useRef(null);

    useEffect(() => {
        const ring = ringRef.current;

        if (!ring) return;

        let maxScroll = 1;
        let frame = 0;

        const measure = () => {
            maxScroll = Math.max(
                1,
                document.documentElement.scrollHeight - window.innerHeight
            );
        };

        const paint = () => {
            frame = 0;

            // Saat modal terbuka, body dikunci (position: fixed)
            // dan scrollY menjadi 0. Abaikan agar cincin tidak reset.
            if (document.body.style.position === "fixed") return;

            const progress = Math.min(
                100,
                Math.max(0, (window.scrollY / maxScroll) * 100)
            );

            ring.style.setProperty("--sp", progress.toFixed(2));
        };

        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(paint);
        };

        const handleResize = () => {
            measure();
            schedule();
        };

        measure();
        paint();

        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", handleResize);

        // Tinggi halaman berubah saat gambar selesai dimuat.
        const resizeObserver =
            typeof ResizeObserver !== "undefined"
                ? new ResizeObserver(handleResize)
                : null;

        resizeObserver?.observe(document.body);

        return () => {
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", handleResize);
            resizeObserver?.disconnect();

            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <div
            ref={ringRef}
            aria-hidden="true"
            className="
                scroll-ring
                absolute
                -inset-[1px]
                rounded-[inherit]
                pointer-events-none
                z-0
            "
            style={{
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
