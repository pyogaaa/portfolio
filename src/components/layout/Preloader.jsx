import { useEffect, useRef, useState } from "react";
import { setMotionReady } from "../../lib/motionReady";
import "./Preloader.css";

// Lama minimum preloader tampil (ms). Ubah di sini jika ingin lebih singkat.
const MIN_DURATION = 3500;
// Durasi animasi dari posisi terakhir sampai 100% (ms).
const FINISH_DURATION = 600;
// Jika halaman tak kunjung selesai dimuat, paksa lanjut (ms).
const FALLBACK_DURATION = 10000;

const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);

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
    const [progress, setProgress] = useState(0);
    const [isExiting, setIsExiting] = useState(false);
    const [isVisible, setIsVisible] = useState(true);

    const barRef = useRef(null);

    useEffect(() => {
        const startTime = performance.now();

        let loaded = document.readyState === "complete";
        let finishStart = null;
        let finishFrom = 0;
        let frame = 0;
        let hideTimeout;

        const handleLoad = () => {
            loaded = true;
        };

        if (!loaded) {
            window.addEventListener("load", handleLoad, { once: true });
        }

        const fallbackTimeout = setTimeout(handleLoad, FALLBACK_DURATION);

        const tick = (now) => {
            const elapsed = now - startTime;
            let value;

            if (finishStart === null) {
                // Naik halus mengikuti waktu, berhenti di 95%.
                value =
                    95 * easeOutCubic(Math.min(elapsed / MIN_DURATION, 1));

                if (loaded && elapsed >= MIN_DURATION) {
                    finishStart = now;
                    finishFrom = value;
                }
            }

            if (finishStart !== null) {
                const k = Math.min((now - finishStart) / FINISH_DURATION, 1);

                value = finishFrom + (100 - finishFrom) * easeOutCubic(k);

                if (k >= 1) {
                    if (barRef.current) {
                        barRef.current.style.transform = "translate3d(0, 0, 0)";
                    }

                    setProgress(100);
                    setIsExiting(true);
                    setMotionReady();

                    hideTimeout = setTimeout(
                        () => setIsVisible(false),
                        700
                    );

                    return;
                }
            }

            // Bar digerakkan langsung lewat transform (tanpa render ulang).
            if (barRef.current) {
                barRef.current.style.transform = `translate3d(${
                    value - 100
                }%, 0, 0)`;
            }

            // Angka hanya memicu render saat bilangan bulatnya berubah.
            setProgress(Math.round(value));

            frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(frame);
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
        <div className={`preloader ${isExiting ? "preloader-exit" : ""}`}>
            {/* Ambient Background */}
            <div className="preloader-glow preloader-glow-one" />
            <div className="preloader-glow preloader-glow-two" />

            {/* Main Content */}
            <div className="preloader-content">
                <div className="preloader-loading">
                    <div className="preloader-percentage">
                        <span>{progress}</span>
                        <span className="preloader-percent-symbol">%</span>
                    </div>

                    <div
                        className="preloader-track"
                        role="progressbar"
                        aria-valuenow={progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                    >
                        <div ref={barRef} className="preloader-bar" />
                    </div>

                    {/* Logo: tersusun per bagian, dikelilingi cincin dan cahaya */}
                    <div className="preloader-caption">
                        <div className="preloader-stage">
                            <span className="preloader-halo" aria-hidden="true" />
                            <span className="preloader-ring" aria-hidden="true" />
                            <YpMark />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Preloader;