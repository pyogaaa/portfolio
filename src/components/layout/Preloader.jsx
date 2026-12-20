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

                    {/* Logo mengikuti tema: gelap = logo dark, terang = logo light
                        (pergantiannya diatur di Preloader.css) */}
                    <div className="preloader-caption">
                        <img
                            className="preloader-logo preloader-logo-dark"
                            src="/images/profile/yp-logo-dark.svg"
                            alt="YP"
                            width="70"
                            height="70"
                            draggable={false}
                        />
                        <img
                            className="preloader-logo preloader-logo-light"
                            src="/images/profile/yp-logo-light.svg"
                            alt="YP"
                            width="70"
                            height="70"
                            draggable={false}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Preloader;