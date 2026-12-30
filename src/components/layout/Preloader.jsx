
import { useEffect, useState } from "react";
import { setMotionReady } from "../../lib/motionReady";
import "./Preloader.css";

const MIN_DURATION = 3500;
const FALLBACK_DURATION = 10000;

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
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let loaded = document.readyState === "complete";
        let minElapsed = false;
        let done = false;

        let hideTimeout;
        let progressInterval;

        const updateProgress = () => {
            if (done) return;

            setProgress((current) => {
                if (loaded) {
                    return Math.min(current + 2.5, 96);
                }

                return Math.min(current + 0.7, 88);
            });
        };

        progressInterval = setInterval(updateProgress, 45);

        const check = () => {
            if (done || !loaded || !minElapsed) return;

            done = true;

            clearInterval(progressInterval);

            setProgress(100);
            setIsExiting(true);

            setMotionReady();

            hideTimeout = setTimeout(() => {
                setIsVisible(false);
            }, 700);
        };

        const handleLoad = () => {
            loaded = true;
            check();
        };

        if (!loaded) {
            window.addEventListener("load", handleLoad, {
                once: true,
            });
        }

        const minTimeout = setTimeout(() => {
            minElapsed = true;
            check();
        }, MIN_DURATION);

        const fallbackTimeout = setTimeout(() => {
            loaded = true;
            check();
        }, FALLBACK_DURATION);

        return () => {
            clearInterval(progressInterval);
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
            aria-label="Please wait"
        >
            <div className="preloader-glow preloader-glow-one" />
            <div className="preloader-glow preloader-glow-two" />

            <div className="preloader-content">

                {/* LOGO */}
                <div className="preloader-stage">
                    <YpMark />
                </div>

                {/* PROGRESS BAR */}
                <div className="preloader-loading">

                    <div className="preloader-track">
                        <div
                            className="preloader-bar"
                            style={{
                                transform: `translate3d(-${100 - progress}%, 0, 0)`,
                            }}
                        />
                    </div>

                    {/* PLEASE WAIT */}
                    <div className="preloader-loading-footer">
                        PLEASE WAIT
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Preloader;
