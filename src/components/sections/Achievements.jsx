import { useEffect, useMemo, useRef, useState } from "react";
import Reveal from "../ui/Reveal";
import { X } from "lucide-react";
import { openDetail, closeDetail } from "../../lib/detailNavigation";
import { useSettings } from "../../context/SettingsContext";
import useModal from "../../hooks/useModal";
import { achievementMeta } from "../../data/achievements";

function Achievements() {
    const { t } = useSettings();

    const [selectedAchievement, setSelectedAchievement] = useState(null);

    const modalRef = useRef(null);
    const closeButtonRef = useRef(null);

    const isModalOpen = Boolean(selectedAchievement);

    // Data pencapaian mengikuti bahasa yang dipilih
    const achievements = useMemo(
        () => [
            ...achievementMeta.map((meta, index) => ({
                ...meta,
                ...t.achievements.items[index],
            })),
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

    // Membuka modal
    const handleOpenAchievement = (achievement) => {
        setSelectedAchievement(achievement);
        openDetail("achievements", achievement.slug);
    };

    // Menutup modal
    const handleCloseAchievement = () => {
        setSelectedAchievement(null);
        closeDetail("achievements");
    };

    // Kunci scroll, jebak fokus, Escape, dan kembalikan fokus
    useModal({
        isOpen: isModalOpen,
        onClose: handleCloseAchievement,
        modalRef,
        closeButtonRef,
    });

    return (
        <section
            id="achievements"
            className="
                achievements-gradient text-dark
                py-24 sm:py-28
                sm:pl-8 md:pl-12
            "
        >
            <div className="max-w-6xl mx-auto px-5 sm:px-8 pl-8 md:pl-12">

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
                                onClick={() => handleOpenAchievement(achievement)}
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
                                        loading="lazy"
                                        decoding="async"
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
                            modal-backdrop
                            fixed inset-0 z-[200]
                            bg-[var(--overlay)]
                            flex items-center justify-center
                            p-3 sm:p-4
                            overscroll-contain touch-none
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
                                modal-panel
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