
import { useEffect, useMemo, useRef, useState } from "react";
import Reveal from "./Reveal";
import { X } from "lucide-react";
import { openDetail, closeDetail } from "./DetailNavigation";
import { useSettings } from "../context/SettingsContext";

function Achievements() {
    const { t } = useSettings();

    const [selectedAchievement, setSelectedAchievement] = useState(null);

    const modalRef = useRef(null);
    const closeButtonRef = useRef(null);
    const triggerRef = useRef(null);

    // Data pencapaian mengikuti bahasa yang dipilih
    const achievements = useMemo(
        () => [
            {
                slug: "kmipn-2025",
                ...t.achievements.items[0],
                image: "/images/kmipn-2025.jpg",
                document: "/images/kmipn-2025.jpg",
            },
        ],
        [t.achievements.items]
    );

    // Sinkronisasi modal dengan URL
    useEffect(() => {
        const syncAchievementWithUrl = () => {
            const [type, slug] = window.location.hash.slice(1).split("/");

            if (type !== "achievements" || !slug) {
                setSelectedAchievement(null);
                return;
            }

            const achievement = achievements.find(
                (item) => item.slug === slug
            );

            setSelectedAchievement(achievement || null);
        };

        syncAchievementWithUrl();

        window.addEventListener("popstate", syncAchievementWithUrl);
        window.addEventListener("hashchange", syncAchievementWithUrl);

        return () => {
            window.removeEventListener("popstate", syncAchievementWithUrl);
            window.removeEventListener("hashchange", syncAchievementWithUrl);
        };
    }, [achievements]);

    // Pengelolaan fokus dan scroll modal
    useEffect(() => {
        if (!selectedAchievement) return;

        const previousOverflow = document.body.style.overflow;
        const previousPaddingRight = document.body.style.paddingRight;

        const scrollbarWidth =
            window.innerWidth - document.documentElement.clientWidth;

        document.body.style.overflow = "hidden";

        if (scrollbarWidth > 0) {
            document.body.style.paddingRight = `${scrollbarWidth}px`;
        }

        closeButtonRef.current?.focus();

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                handleCloseAchievement();
                return;
            }

            if (event.key !== "Tab" || !modalRef.current) return;

            const focusableElements =
                modalRef.current.querySelectorAll(
                    'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );

            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (!firstElement || !lastElement) {
                event.preventDefault();
                return;
            }

            if (
                event.shiftKey &&
                document.activeElement === firstElement
            ) {
                event.preventDefault();
                lastElement.focus();
            } else if (
                !event.shiftKey &&
                document.activeElement === lastElement
            ) {
                event.preventDefault();
                firstElement.focus();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.body.style.paddingRight = previousPaddingRight;

            document.removeEventListener("keydown", handleKeyDown);
            triggerRef.current?.focus();
        };
    }, [selectedAchievement]);

    // Membuka modal
    const handleOpenAchievement = (achievement, event) => {
        triggerRef.current = event.currentTarget;
        setSelectedAchievement(achievement);
        openDetail("achievements", achievement.slug);
    };

    // Menutup modal
    const handleCloseAchievement = () => {
        setSelectedAchievement(null);
        closeDetail("achievements");
    };

    return (
        <section
            id="achievements"
            className="
                achievements-gradient text-dark
                py-20 sm:py-24
                sm:pl-8 md:pl-12
            "
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6">

                {/* Section Heading */}
                <Reveal>
                    <p className="
                        text-accent font-semibold tracking-widest
                        text-sm sm:text-base mb-5
                    ">
                        {t.achievements.eyebrow}
                    </p>

                    <h2 className="
                        text-3xl sm:text-4xl
                        font-bold leading-tight
                        mb-5
                    ">
                        {t.achievements.heading}
                    </h2>

                    <p className="
                        text-muted text-sm sm:text-base
                        leading-relaxed
                        mb-12 sm:mb-14
                        max-w-2xl
                    ">
                        {t.achievements.description}
                    </p>
                </Reveal>

                {/* Achievement Cards */}
                <div className={`
                    grid gap-8 sm:gap-8
                    ${achievements.length === 1
                        ? "grid-cols-1"
                        : "grid-cols-1 md:grid-cols-2"
                    }
                `}>
                    {achievements.map((achievement) => (
                        <div key={achievement.slug}>
                            <button
                                type="button"
                                onClick={(event) =>
                                    handleOpenAchievement(achievement, event)
                                }
                                aria-label={`${t.achievements.view}: ${achievement.event}`}
                                className="
                                    achievement-card
                                    panel panel-shadow
                                    group block
                                    text-left
                                    h-full
                                    max-w-xl w-full mx-auto
                                    overflow-hidden rounded-xl
                                    cursor-pointer
                                    focus-visible:outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-accent
                                "
                            >
                                {/* Achievement Image */}
                                <span className="
                                    block overflow-hidden
                                    aspect-video
                                    bg-[var(--inset-bg)]
                                ">
                                    <img
                                        src={achievement.image}
                                        alt={achievement.title}
                                        width="1280"
                                        height="720"
                                        className="
                                            achievement-card-image
                                            w-full h-full
                                            object-cover
                                        "
                                    />
                                </span>

                                {/* Achievement Information */}
                                <span className="block p-4 sm:p-6">
                                    <span className="
                                        block text-accent
                                        text-xs sm:text-sm
                                        font-semibold
                                        mb-2 sm:mb-3
                                    ">
                                        {achievement.title}
                                    </span>

                                    <span className="
                                        block text-xl sm:text-2xl
                                        font-bold mb-2 sm:mb-3
                                        text-dark
                                    ">
                                        {achievement.event}
                                    </span>

                                    <span className="
                                        block text-sm sm:text-base
                                        text-muted leading-relaxed
                                    ">
                                        {achievement.description}
                                    </span>
                                </span>
                            </button>
                        </div>
                    ))}
                </div>

                {/* Achievement Preview Modal */}
                {selectedAchievement && (
                    <div
                        className="
                            fixed inset-0 z-[200]
                            bg-black/70
                            flex items-center justify-center
                            p-3 sm:p-4
                            overscroll-none
                        "
                        onClick={handleCloseAchievement}
                    >
                        <div
                            ref={modalRef}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="achievement-modal-title"
                            tabIndex={-1}
                            className="
                                panel panel-shadow
                                w-full max-w-5xl
                                h-fit max-h-[85vh]
                                md:h-[85vh]
                                rounded-xl
                                overflow-hidden
                                flex flex-col
                            "
                            onClick={(event) => event.stopPropagation()}
                        >
                            {/* Modal Header */}
                            <div className="
                                flex items-center justify-between
                                gap-3
                                px-4 py-4 sm:px-5
                                bg-[var(--panel-bg)]
                                border-b border-[var(--panel-border)]
                                shrink-0
                            ">
                                <div className="min-w-0">
                                    <h3
                                        id="achievement-modal-title"
                                        className="font-bold text-dark"
                                    >
                                        {selectedAchievement.event}
                                    </h3>

                                    <p className="text-muted text-sm">
                                        {selectedAchievement.title}
                                    </p>
                                </div>

                                <button
                                    ref={closeButtonRef}
                                    type="button"
                                    onClick={handleCloseAchievement}
                                    aria-label={t.achievements.close}
                                    className="
                                        p-2 rounded-lg
                                        text-muted
                                        hover:bg-[var(--inset-bg)]
                                        hover:text-accent
                                        transition-colors
                                        focus-visible:outline-none
                                        focus-visible:ring-2
                                        focus-visible:ring-accent
                                    "
                                >
                                    <X size={22} />
                                </button>
                            </div>

                            {/* Image Preview */}
                            <div className="
                                flex-1 min-h-0
                                max-h-[calc(85vh-80px)]
                                md:max-h-none
                                overflow-auto
                                overscroll-contain
                                flex items-center justify-center
                                p-3 sm:p-4
                                bg-[var(--inset-bg)]
                            ">
                                <img
                                    src={selectedAchievement.document}
                                    alt={selectedAchievement.title}
                                    className="
                                        block
                                        max-w-full
                                        max-h-[calc(85vh-120px)]
                                        md:max-h-full
                                        w-auto h-auto
                                        object-contain
                                        rounded-lg
                                    "
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}

export default Achievements;
