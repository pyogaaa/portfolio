
import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { X } from "lucide-react";
import { openDetail, closeDetail } from "./DetailNavigation";

function Achievements() {
    const [selectedAchievement, setSelectedAchievement] = useState(null);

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

    // Membuka detail berdasarkan URL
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

        return () => {
            window.removeEventListener("popstate", syncAchievementWithUrl);
        };
    }, []);

    // Membuka modal dan mengubah URL
    const handleOpenAchievement = (achievement) => {
        setSelectedAchievement(achievement);
        openDetail("achievements", achievement.slug);
    };

    // Menutup modal dan mengembalikan URL
    const handleCloseAchievement = () => {
        setSelectedAchievement(null);
        closeDetail("achievements");
    };

    return (
        <section
            id="achievements"
            className="achievements-gradient text-dark py-24"
        >
            <div className="max-w-6xl mx-auto px-6">

                {/* Section Heading */}
                <Reveal>
                    <h2 className="text-4xl font-bold mb-4">
                        My Achievements
                    </h2>

                    <p className="text-dark/70 mb-12 max-w-2xl">
                        Recognition and achievements from my
                        academic and technology journey.
                    </p>
                </Reveal>

                {/* Achievement Cards */}
                <div className={`
                    grid gap-8
                    ${achievements.length === 1
                        ? "grid-cols-1"
                        : "grid-cols-1 md:grid-cols-2"
                    }
                `}>
                    {achievements.map((achievement, index) => (
                        <Reveal
                            key={achievement.slug}
                            delay={index * 150}
                        >
                            <div
                                role="button"
                                tabIndex={0}
                                onClick={() =>
                                    handleOpenAchievement(achievement)
                                }
                                onKeyDown={(event) => {
                                    if (
                                        event.key === "Enter" ||
                                        event.key === " "
                                    ) {
                                        event.preventDefault();
                                        handleOpenAchievement(achievement);
                                    }
                                }}
                                className="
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
                                {/* Achievement Image */}
                                <div className="overflow-hidden">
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
                                </div>

                                {/* Achievement Information */}
                                <div className="p-6">
                                    <p className="text-accent text-sm font-semibold mb-3">
                                        {achievement.title}
                                    </p>

                                    <h3 className="text-2xl font-bold mb-3 text-dark">
                                        {achievement.event}
                                    </h3>

                                    <p className="text-dark/70 leading-relaxed">
                                        {achievement.description}
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

                {/* Achievement Preview Modal */}
                {selectedAchievement && (
                    <div
                        className="
                            fixed inset-0
                            z-[200]
                            bg-[#061321]/45
                            backdrop-blur-md
                            flex items-center justify-center
                            p-4
                        "
                        onClick={handleCloseAchievement}
                    >
                        <div
                            className="
                                w-full max-w-5xl
                                h-[85vh]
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
                            <div className="
                                flex items-center justify-between
                                px-5 py-4
                                bg-[#0B2F4F]/30
                                border-b border-white/15
                            ">
                                <div>
                                    <h3 className="font-bold text-dark">
                                        {selectedAchievement.event}
                                    </h3>

                                    <p className="text-dark/70 text-sm">
                                        {selectedAchievement.title}
                                    </p>
                                </div>

                                <button
                                    onClick={handleCloseAchievement}
                                    aria-label="Close achievement preview"
                                    className="
                                        p-2 rounded-lg
                                        text-dark
                                        hover:bg-white/10
                                        hover:text-accent
                                        transition-colors
                                    "
                                >
                                    <X size={22} />
                                </button>
                            </div>

                            {/* Image Preview */}
                            <div className="
                                flex-1 min-h-0
                                overflow-auto
                                flex items-center justify-center
                                p-4
                                bg-[#061321]/35
                            ">
                                <img
                                    src={selectedAchievement.document}
                                    alt={selectedAchievement.title}
                                    className="
                                        max-w-full
                                        max-h-full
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
