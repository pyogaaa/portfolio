
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { X } from "lucide-react";
import { openDetail, closeDetail } from "./DetailNavigation";

function Achievements() {
    const [selectedAchievement, setSelectedAchievement] = useState(null);
    const modalRef = useRef(null);
    const closeButtonRef = useRef(null);
    const triggerRef = useRef(null);

    const achievements = [
        {
            slug: "kmipn-2025",
            title: "2nd Place - Art & Visualization",
            event: "KMIPN 2025",
            description:
                "Achieved second place in the Art & Visualization category at the 2025 National Vocational Student Competition.",
            image: "/images/kmipn-2025.jpg",
            document: "/images/kmipn-2025.jpg",
        },
    ];

    // Sinkronisasi modal dengan URL
    useEffect(() => {
        const syncAchievementWithUrl = () => {
            const [type, slug] = window.location.hash
                .slice(1)
                .split("/");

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
    }, []);

    // Pengelolaan fokus dan scroll ketika modal aktif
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
            const lastElement =
                focusableElements[focusableElements.length - 1];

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

            // Kembalikan fokus ke kartu pembuka modal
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
        py-16 sm:py-24
        sm:pl-8 md:pl-12
    "
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                {/* Section Heading */}

                <Reveal>
                    <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4">
                        My Achievements
                    </h2>

                    <p className="text-sm sm:text-base text-dark/70 mb-8 sm:mb-12 max-w-2xl">
                        Recognition and achievements from my
                        academic and technology journey.
                    </p>
                </Reveal>

                {/* Achievement Cards */}
                <div
                    className={`
                        grid gap-8
                        ${achievements.length === 1
                            ? "grid-cols-1"
                            : "grid-cols-1 md:grid-cols-2"
                        }
                    `}
                >
                    {achievements.map((achievement, index) => (
                        <Reveal
                            key={achievement.slug}
                            delay={index * 150}
                        >
                            <button
                                type="button"
                                onClick={(event) =>
                                    handleOpenAchievement(achievement, event)
                                }
                                aria-label={`View ${achievement.event} achievement details`}
                                className="
                                    block
                                    text-left
                                    h-full
                                    max-w-xl w-full mx-auto
                                    bg-black/50
                                    backdrop-blur-sm
                                    border border-white/10
                                    rounded-xl
                                    overflow-hidden
                                    cursor-pointer
                                    hover:border-accent
                                    hover:-translate-y-2
                                    transition-all duration-300
                                    group
                                    focus-visible:outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-accent
                                "
                            >
                                <span className="block overflow-hidden">
                                    <img
                                        src={achievement.image}
                                        alt={achievement.title}
                                        className="
                                            w-full
                                            aspect-video
                                            object-cover
                                            group-hover:scale-105
                                            transition-transform duration-500
                                        "
                                    />
                                </span>

                                <span className="block p-4 sm:p-6">
                                    <p className="text-accent text-xs sm:text-sm font-semibold mb-2 sm:mb-3">
                                        {achievement.title}
                                    </p>

                                    <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-dark">
                                        {achievement.event}
                                    </h3>

                                    <p className="text-sm sm:text-base text-dark/70 leading-relaxed">
                                        {achievement.description}
                                    </p>
                                </span>
                            </button>
                        </Reveal>
                    ))}
                </div>

                {/* Achievement Preview Modal */}
                {selectedAchievement && (
                    <div
                        className="
                            fixed inset-0
                            z-[200]
                            bg-[#061321]/60
                            backdrop-blur-md
                            flex items-center justify-center
                            p-4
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
                                w-full max-w-5xl
                                h-fit max-h-[85vh]
                                md:h-[85vh]
                                bg-[#0B2F4F]/65
                                backdrop-blur-xl
                                border border-[#1596D1]/30
                                rounded-xl
                                shadow-[0_0_40px_rgba(8,114,173,0.15)]
                                overflow-hidden
                                flex flex-col
                            "
                            onClick={(event) => event.stopPropagation()}
                        >
                            {/* Modal Header */}
                            <div
                                className="
                                    flex items-center justify-between
                                    px-5 py-4
                                    bg-[#0B2F4F]/30
                                    border-b border-white/15
                                    shrink-0
                                "
                            >
                                <div>
                                    <h3
                                        id="achievement-modal-title"
                                        className="font-bold text-dark"
                                    >
                                        {selectedAchievement.event}
                                    </h3>

                                    <p className="text-dark/70 text-sm">
                                        {selectedAchievement.title}
                                    </p>
                                </div>

                                <button
                                    ref={closeButtonRef}
                                    type="button"
                                    onClick={handleCloseAchievement}
                                    aria-label="Close achievement preview"
                                    className="
                                        p-2 rounded-lg
                                        text-dark
                                        hover:bg-white/10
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
                            <div
                                className="
                                    flex-1 min-h-0
                                    max-h-[calc(85vh-80px)]
                                    md:max-h-none
                                    overflow-auto
                                    overscroll-contain
                                    flex items-center justify-center
                                    p-3 sm:p-4
                                    bg-[#061321]/35
                                "
                            >
                                <img
                                    src={selectedAchievement.document}
                                    alt={selectedAchievement.title}
                                    className="
                                        block
                                        max-w-full
                                        max-h-[calc(85vh-120px)]
                                        md:max-h-full
                                        w-auto
                                        h-auto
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
