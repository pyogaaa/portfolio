import { useEffect, useRef, useState } from "react";
import { setMotionReady } from "../../lib/motionReady";
import "./Preloader.css";

// Lama minimum preloader tampil (ms). Ubah di sini jika ingin lebih singkat.
const MIN_DURATION = 3500;
// Jika halaman tak kunjung selesai dimuat, paksa lanjut (ms).
const FALLBACK_DURATION = 10000;

/* Logo YP sebagai SVG inline supaya tiap bagiannya bisa dianimasikan.
   Warna mengikuti tema lewat CSS (Preloader.css), jadi tema terang
   dan gelap otomatis memakai warna yang sesuai. */
function YpMark() {
    return (
        <svg
            className="preloader-logo"
            viewBox="0 0 1024 1024"
            role="img"
            aria-label="YP"
            focusable="false"
        >
            <defs>
                <linearGradient
                    id="preloaderGrad"
                    x1="0"
                    y1="1"
                    x2="1"
                    y2="0"
                >
                    <stop offset="0" className="preloader-stop-a" />
                    <stop offset="1" className="preloader-stop-b" />
                </linearGradient>
            </defs>

            <g transform="translate(512 512) scale(0.86) translate(-512 -527)">
                <path
                    className="pl-piece pl-y"
                    d="M93 204H228L448 552L440 568V850L325 760V568Z"
                />
                <path
                    className="pl-piece pl-shard-1"
                    fill="url(#preloaderGrad)"
                    d="M540 204H673L601 317H468Z"
                />
                <path
                    className="pl-piece pl-shard-2"
                    fill="url(#preloaderGrad)"
                    d="M403 418L446 352H580L469 522Z"
                />
                <path
                    className="pl-piece pl-p"
                    fill="url(#preloaderGrad)"
                    d="M625 376V507H712C775 507 816 465 816 412C816 360 775 317 712 317H642L714 204H715C840 204 932 295 932 412C932 530 840 617 715 617H625V760L510 850V552Z"
                />
                <circle
                    className="pl-piece pl-dot"
                    fill="url(#preloaderGrad)"
                    cx="905"
                    cy="790"
                    r="24"
                />
            </g>
        </svg>
    );
}
function Preloader() {
    const [isExiting, setIsExiting] = useState(false);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        let loaded = document.readyState === "complete";
        let minElapsed = false;
        let done = false;
        let hideTimeout;

        const check = () => {
            if (done || !loaded || !minElapsed) return;

            done = true;
            setIsExiting(true);
            setMotionReady();

            hideTimeout = setTimeout(() => setIsVisible(false), 700);
        };

        const handleLoad = () => {
            loaded = true;
            check();
        };

        if (!loaded) {
            window.addEventListener("load", handleLoad, { once: true });
        }

        const minTimeout = setTimeout(() => {
            minElapsed = true;
            check();
        }, MIN_DURATION);

        const fallbackTimeout = setTimeout(handleLoad, FALLBACK_DURATION);

        return () => {
            clearTimeout(minTimeout);
            clearTimeout(fallbackTimeout);
            clearTimeout(hideTimeout);
            window.removeEventListener("load", handleLoad);
        };
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isVisible]);

    if (!isVisible) return null;

    return (
        <div
            className={`preloader ${isExiting ? "preloader-exit" : ""}`}
            role="status"
            aria-label="Loading"
        >
            {/* Ambient Background */}
            <div className="preloader-glow preloader-glow-one" />
            <div className="preloader-glow preloader-glow-two" />

            {/* Logo: tersusun per bagian, dikelilingi cincin dan cahaya */}
            <div className="preloader-content">
                <div className="preloader-stage">
                    <span className="preloader-halo" aria-hidden="true" />
                    <span className="preloader-ring" aria-hidden="true" />
                    <YpMark />
                </div>
            </div>
        </div>
    );
}

export default Preloader;