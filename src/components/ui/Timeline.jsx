import Reveal from "./Reveal";

/* ================================
   TIMELINE
   Daftar riwayat vertikal: rel dengan titik, kartu per entri.
   - Entri aktif: titik terisi, pita periode terisi, garis tepi aksen.
   - Entri lain: titik berlubang, pita periode samar.
   Semua warna memakai token tema, jadi ikut terang/gelap.
================================ */

function Timeline({ items = [], type, label }) {
    const validItems = Array.isArray(items)
        ? items.filter((item) => item && typeof item === "object")
        : [];

    return (
        <ol className="relative list-none m-0 p-0" aria-label={label}>
            {validItems.map((item, index) => {
                const isLast = index === validItems.length - 1;
                const subtitle =
                    type === "education" ? item.major : item.position;

                return (
                    <li
                        key={`${item.institution ?? "item"}-${index}`}
                        className={`
                            relative
                            grid grid-cols-[14px_minmax(0,1fr)]
                            gap-3 sm:gap-4
                            ${isLast ? "" : "pb-5 sm:pb-6"}
                        `}
                    >
                        {/* Rel + titik */}
                        <div className="relative">
                            {!isLast && (
                                <span
                                    aria-hidden="true"
                                    className="absolute left-1/2 top-[29px] bottom-[-42px] sm:bottom-[-46px] w-px -translate-x-1/2"
                                    style={{
                                        background:
                                            "linear-gradient(to bottom, var(--accent), var(--panel-border))",
                                    }}
                                />
                            )}

                            <span
                                aria-hidden="true"
                                className={`
                                    relative z-10 block
                                    mt-[22px] w-3.5 h-3.5
                                    rounded-full
                                    border-2 border-accent
                                    ring-4 ring-[var(--panel-bg)]
                                    ${item.active ? "bg-accent" : "bg-[var(--panel-bg)]"}
                                `}
                            />
                        </div>

                        {/* Kartu entri */}
                        <Reveal delay={index * 120}>
                            <article
                                className={`
                                    rounded-xl
                                    bg-[var(--inset-bg)]
                                    border
                                    p-4 sm:p-5
                                    transition-colors duration-200
                                    hover:border-[var(--panel-border-hover)]
                                    ${
                                        item.active
                                            ? "border-accent"
                                            : "border-[var(--panel-border)]"
                                    }
                                `}
                            >
                                <span
                                    className={`
                                        inline-block
                                        rounded-full
                                        px-3 py-1
                                        text-xs font-semibold
                                        leading-none
                                        ${
                                            item.active
                                                ? "bg-accent text-[var(--on-accent)]"
                                                : "bg-accent/10 text-accent"
                                        }
                                    `}
                                >
                                    {item.period}
                                </span>

                                <div className="mt-4 flex items-center gap-3.5 sm:gap-4">
                                    <div
                                        className="
                                            shrink-0
                                            w-12 h-12 sm:w-14 sm:h-14
                                            rounded-xl
                                            bg-[var(--logo-bg)]
                                            border border-[var(--panel-border)]
                                            p-1.5
                                            flex items-center justify-center
                                        "
                                    >
                                        <img
                                            src={item.logo}
                                            alt=""
                                            loading="lazy"
                                            className="w-full h-full object-contain"
                                        />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h4 className="text-[15px] sm:text-base font-bold leading-snug text-dark break-words">
                                            {item.institution}
                                        </h4>

                                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-muted break-words">
                                            {subtitle}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        </Reveal>
                    </li>
                );
            })}
        </ol>
    );
}

export default Timeline;
