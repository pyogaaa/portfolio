
import { useEffect, useState } from "react";
import "./Preloader.css";

function Preloader() {
    const [progress, setProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    
useEffect(() => {
    let loaded = document.readyState === "complete";
    let finished = false;

    let progressInterval;
    let finishTimeout;
    let hideTimeout;
    let fallbackTimeout;

    const startTime = Date.now();
    const minimumDuration = 3500;

    const finishLoading = () => {
        if (finished) return;

        finished = true;

        const remaining = Math.max(
            0,
            minimumDuration - (Date.now() - startTime)
        );

        finishTimeout = setTimeout(() => {
            clearInterval(progressInterval);

            setProgress(100);

            hideTimeout = setTimeout(() => {
                setIsVisible(false);
            }, 700);
        }, remaining);
    };

    progressInterval = setInterval(() => {
        setProgress((current) => {
            if (current >= 95) return 95;

            return current + 1;
        });
    }, 65);

    const handleLoad = () => {
        loaded = true;
        finishLoading();
    };

    if (loaded) {
        finishLoading();
    } else {
        window.addEventListener("load", handleLoad, {
            once: true,
        });
    }

    fallbackTimeout = setTimeout(() => {
        loaded = true;
        finishLoading();
    }, 10000);

    return () => {
        clearInterval(progressInterval);
        clearTimeout(finishTimeout);
        clearTimeout(hideTimeout);
        clearTimeout(fallbackTimeout);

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
    className={`preloader ${progress === 100 ? "preloader-exit" : ""}`}
        >
            {/* Ambient Background */}
            <div className="preloader-glow preloader-glow-one" />
            <div className="preloader-glow preloader-glow-two" />

            {/* Main Content */}
            <div className="preloader-content">

                <div className="preloader-loading">

                    <div className="preloader-percentage">
                        <span>{progress}</span>
                        <span className="preloader-percent-symbol">
                            %
                        </span>
                    </div>

                    <div
                        className="preloader-track"
                        role="progressbar"
                        aria-valuenow={progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                    >
                        <div
                            className="preloader-bar"
                            style={{
                                width: `${progress}%`,
                            }}
                        />
                    </div>

                    <div className="preloader-caption">
                        YP PORTFOLIO
                    </div>

                </div>

            </div>
        </div>
    );
}

export default Preloader;
