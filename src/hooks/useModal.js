import { useEffect, useRef } from "react";

const FOCUSABLE =
    'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

/* ================================
   USE MODAL
   Perilaku bersama untuk semua modal preview:
   - kunci scroll halaman (html + body) dan pulihkan posisinya
   - fokus ke tombol tutup, jebak Tab di dalam modal
   - Escape menutup modal
   - kembalikan fokus ke elemen pemicu saat modal tutup
================================ */
export default function useModal({ isOpen, onClose, modalRef, closeButtonRef }) {
    // Simpan onClose terbaru tanpa menjalankan ulang efek.
    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        if (!isOpen) return;

        const html = document.documentElement;
        const body = document.body;
        const scrollY = window.scrollY;
        const returnFocusTo = document.activeElement;

        const previous = {
            htmlOverflow: html.style.overflow,
            bodyOverflow: body.style.overflow,
            bodyPosition: body.style.position,
            bodyTop: body.style.top,
            bodyLeft: body.style.left,
            bodyRight: body.style.right,
            bodyWidth: body.style.width,
            bodyPaddingRight: body.style.paddingRight,
        };

        const scrollbarWidth = window.innerWidth - html.clientWidth;

        html.style.overflow = "hidden";
        body.style.overflow = "hidden";
        body.style.position = "fixed";
        body.style.top = `-${scrollY}px`;
        body.style.left = "0";
        body.style.right = "0";
        body.style.width = "100%";

        if (scrollbarWidth > 0) {
            body.style.paddingRight = `${scrollbarWidth}px`;
        }

        closeButtonRef?.current?.focus();

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onCloseRef.current?.();
                return;
            }

            if (event.key !== "Tab" || !modalRef?.current) return;

            const focusable = modalRef.current.querySelectorAll(FOCUSABLE);
            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (!first || !last) {
                event.preventDefault();
                return;
            }

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);

            html.style.overflow = previous.htmlOverflow;
            body.style.overflow = previous.bodyOverflow;
            body.style.position = previous.bodyPosition;
            body.style.top = previous.bodyTop;
            body.style.left = previous.bodyLeft;
            body.style.right = previous.bodyRight;
            body.style.width = previous.bodyWidth;
            body.style.paddingRight = previous.bodyPaddingRight;

            window.scrollTo({ top: scrollY, left: 0, behavior: "instant" });

            if (returnFocusTo instanceof HTMLElement) {
                returnFocusTo.focus({ preventScroll: true });
            }
        };
    }, [isOpen, modalRef, closeButtonRef]);
}
