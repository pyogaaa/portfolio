import Reveal from "./Reveal";

/* ================================
   TIMELINE
   Rel tipis dengan titik, tanpa kartu.
   Urutan: periode (sejajar titik), lalu logo + instansi + jabatan.
   - Entri aktif: titik terisi, periode berwarna aksen.
   - Entri lain: titik berlubang, periode abu-abu.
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
                        className={`relative pl-7 ${isLast ? "" : "pb-9"}`}
                    >
                        {/* Garis ke entri berikutnya */}
                        {!isLast && (
                            <span
                                aria-hidden="true"
                                className="
                                    absolute left-[4px]
                                    top-[18px] bottom-[-5px]
                                    w-px
                                    bg-[var(--panel-border)]
                                "
                            />
                        )}

                        {/* Titik: sejajar dengan baris tanggal */}
                        <span
                            aria-hidden="true"
                            className={`
                                absolute left-0 top-[6px]
                                block w-[9px] h-[9px]
                                rounded-full
                                border-2
                                ${
                                    item.active
                                        ? "bg-accent border-accent"
                                        : "bg-transparent border-[var(--panel-border-hover)]"
                                }
                            `}
                        />

                        <Reveal delay={index * 120}>
                            {/* Tanggal: tinggi baris 20px, pusatnya sejajar titik */}
                            <p
                                className={`
                                    text-xs font-medium tracking-wide leading-5
                                    ${item.active ? "text-accent" : "text-muted"}
                                `}
                            >
                                {item.period}
                            </p>

                            <div className="mt-3 flex items-start gap-3.5">
                                <div
                                    className="
                                        shrink-0
                                        w-10 h-10 sm:w-11 sm:h-11
                                        rounded-lg
                                        bg-[var(--logo-bg)]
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
                                    <h4 className="text-[15px] sm:text-base font-semibold leading-snug text-dark break-words">
                                        {item.institution}
                                    </h4>

                                    <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-muted break-words">
                                        {subtitle}
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                    </li>
                );
            })}
        </ol>
    );
}

export default Timeline;