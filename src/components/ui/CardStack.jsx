import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/* ================================
   CARD STACK
   Tumpukan kartu yang bisa digeser.
   - Kartu teratas: geser kiri/kanan untuk berganti, ketuk untuk memilih.
   - Kartu di belakang sedikit mengintip dan bisa diklik:
     urutan 2 langsung naik, urutan 3 naik bertahap (1 → 2 → 3).
   - Isi kartu dikirim lewat renderCard, jadi komponen ini
     bisa dipakai untuk konten apa pun.

   Catatan performa (mobile):
   - Posisi geser TIDAK disimpan di state React. Selama menggeser,
     nilainya ditulis langsung ke CSS variable (--dx, --tilt) pada
     elemen kartu, jadi tidak ada re-render per pergerakan jari.
   - Semua transform memakai translate3d + will-change agar dikerjakan
     GPU di layer sendiri.
   - Kartu yang disingkirkan terbang keluar dulu (tetap di atas tumpukan)
     baru kembali ke belakang, jadi tidak ada "loncatan" z-index.
================================ */
const STEP_DELAY = 220; // ms jeda antar langkah saat melompat > 1 kartu
const SWIPE_DISTANCE = 70; // px geser minimal agar kartu berpindah
const FLICK_DISTANCE = 30; // px minimal untuk sentakan cepat
const FLICK_VELOCITY = 0.5; // px per milidetik
const TAP_TOLERANCE = 6; // px, di bawah ini dianggap ketukan
const MAX_TILT = 14; // derajat, batas kemiringan saat menggeser
const LEAVE_MS = 380; // durasi kartu terbang keluar
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/* Posisi kartu: indeks 0 teratas, berikutnya mengintip di belakang.
   Mobile dibuat tipis agar tidak ramai; desktop lebih lebar agar
   tumpukan terlihat jelas. */
const FAN_MOBILE = [
    { x: 0, y: 0, r: 0, s: 1 },
    { x: 8, y: 14, r: 2, s: 0.96 },
    { x: -8, y: 28, r: -2, s: 0.92 },
];

const FAN_DESKTOP = [
    { x: 0, y: 0, r: 0, s: 1 },
    { x: 28, y: 28, r: 2, s: 0.97 },
    { x: -28, y: 56, r: -2, s: 0.94 },
];

function useMediaQuery(query) {
    const [matches, setMatches] = useState(false);

    useEffect(() => {
        const mql = window.matchMedia(query);
        const update = () => setMatches(mql.matches);

        update();
        mql.addEventListener("change", update);

        return () => mql.removeEventListener("change", update);
    }, [query]);

    return matches;
}

function cardStyle({ offset, reduced, fan, isLeaving }) {
    const duration = reduced ? "0ms" : "400ms";

    // Kartu teratas: posisi diatur lewat CSS variable agar bisa
    // diubah langsung saat menggeser tanpa re-render.
    // --dur bernilai 0ms selama jari menyentuh kartu.
    if (offset === 0) {
        return {
            transform:
                "translate3d(var(--dx, 0px), 0, 0) rotate(var(--tilt, 0deg))",
            transformOrigin: "50% 90%",
            transition: `transform var(--dur, ${duration}) ${EASE}`,
            willChange: "transform",
            zIndex: 30,
        };
    }

    // Kartu yang baru dilepas: terbang keluar ke kiri, tetap di atas tumpukan
    if (isLeaving) {
        return {
            transform: "translate3d(-120%, 0, 0) rotate(-14deg)",
            transformOrigin: "50% 90%",
            transition: `transform ${LEAVE_MS}ms ${EASE}, opacity ${
                LEAVE_MS - 60
            }ms ease-out`,
            willChange: "transform, opacity",
            zIndex: 31,
            opacity: 0,
            pointerEvents: "none",
        };
    }

    const { x, y, r, s } = fan[Math.min(offset, fan.length - 1)];
    const visible = offset <= fan.length - 1;

    return {
        transform: `translate3d(${x}px, ${y}px, 0) rotate(${r}deg) scale(${s})`,
        transformOrigin: "50% 90%",
        transition: `transform ${duration} ${EASE}, opacity ${
            reduced ? "0ms" : "300ms"
        }`,
        // Hanya kartu yang terlihat yang perlu layer GPU
        willChange: visible ? "transform" : "auto",
        zIndex: 30 - offset,
        opacity: visible ? 1 : 0,
    };
}

function CardStack({
    items = [],
    getKey,
    renderCard,
    onSelect,
    getLabel = () => "",
    dotLabel = (item, index) => String(index + 1),
    ariaLabel = "",
    prevLabel = "Previous",
    nextLabel = "Next",
    hint = "",
    // Lebar tumpukan: ramping di mobile, lebar di desktop
    widthClass = "max-w-[21rem] sm:max-w-md lg:max-w-5xl",
    // Tinggi total termasuk ruang untuk kartu yang mengintip
    heightClass = "h-[410px] sm:h-[480px] lg:h-[440px]",
}) {
    const total = items.length;

    const [current, setCurrent] = useState(0);
    // Indeks kartu yang sedang terbang keluar (null jika tidak ada)
    const [leaving, setLeaving] = useState(null);

    const drag = useRef({
        startX: 0,
        startTime: 0,
        dx: 0,
        moved: false,
        active: false,
        el: null,
    });
    const timers = useRef([]);
    const leaveTimer = useRef(null);
    const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
    const isWide = useMediaQuery("(min-width: 1024px)");

    const clearTimers = () => {
        timers.current.forEach(clearTimeout);
        timers.current = [];
    };

    // Bersihkan semua timer saat komponen dilepas
    useEffect(
        () => () => {
            clearTimers();
            clearTimeout(leaveTimer.current);
        },
        []
    );

    if (total === 0) return null;

    const fan = isWide ? FAN_DESKTOP : FAN_MOBILE;

    // Jaga indeks tetap valid kalau jumlah item berubah
    const active = current % total;

    const goTo = (index) => {
        clearTimers();
        setCurrent(((index % total) + total) % total);
    };

    const goNext = () => {
        // Kartu teratas terbang keluar dulu sebelum kembali ke belakang
        if (total > 1 && !reducedMotion) {
            clearTimeout(leaveTimer.current);
            setLeaving(active);
            leaveTimer.current = setTimeout(
                () => setLeaving(null),
                LEAVE_MS
            );
        }

        goTo(active + 1);
    };
    const goPrev = () => goTo(active - 1);

    // Maju beberapa kartu sekaligus, selangkah demi selangkah
    const jumpBy = (steps) => {
        clearTimers();

        for (let i = 0; i < steps; i++) {
            const delay = reducedMotion ? 0 : i * STEP_DELAY;

            if (delay === 0) {
                setCurrent((c) => c + 1);
            } else {
                timers.current.push(
                    setTimeout(() => setCurrent((c) => c + 1), delay)
                );
            }
        }
    };

    /* ---------- Geser ---------- */

    // Kembalikan variable ke kondisi diam. Transisi aktif lagi karena
    // --dur dihapus, jadi kartu meluncur mulus ke posisi barunya.
    const releaseDrag = () => {
        const d = drag.current;

        if (!d.active) return 0;

        d.active = false;

        const el = d.el;
        el.style.removeProperty("--dur");
        el.style.setProperty("--dx", "0px");
        el.style.setProperty("--tilt", "0deg");

        return d.dx;
    };

    const handlePointerDown = (event) => {
        // Batalkan lompatan yang sedang berjalan
        clearTimers();

        const el = event.currentTarget;

        drag.current = {
            startX: event.clientX,
            startTime: performance.now(),
            dx: 0,
            moved: false,
            active: total > 1,
            el,
        };

        if (total < 2) return;

        // Ikuti jari secara langsung, tanpa transisi
        el.style.setProperty("--dur", "0ms");
        el.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event) => {
        const d = drag.current;

        if (!d.active) return;

        const delta = event.clientX - d.startX;

        if (Math.abs(delta) > TAP_TOLERANCE) d.moved = true;

        d.dx = delta;

        const tilt = reducedMotion
            ? 0
            : Math.max(
                  -MAX_TILT,
                  Math.min(MAX_TILT, delta / (isWide ? 45 : 22))
              );

        // Langsung ke DOM: tidak memicu render ulang React
        d.el.style.setProperty("--dx", `${delta}px`);
        d.el.style.setProperty("--tilt", `${tilt}deg`);
    };

    const handlePointerUp = () => {
        const d = drag.current;

        if (!d.active) return;

        const elapsed = Math.max(performance.now() - d.startTime, 1);
        const dx = releaseDrag();
        const flicked =
            Math.abs(dx) > FLICK_DISTANCE &&
            Math.abs(dx / elapsed) > FLICK_VELOCITY;

        if (dx <= -SWIPE_DISTANCE || (flicked && dx < 0)) goNext();
        else if (dx >= SWIPE_DISTANCE || (flicked && dx > 0)) goPrev();
    };

    // Dibatalkan browser (misalnya mulai menggulir halaman): jangan berpindah
    const handlePointerCancel = () => {
        releaseDrag();
    };

    const handleClick = () => {
        // Abaikan klik yang sebenarnya akhir dari gerakan geser
        if (drag.current.moved) return;

        onSelect?.(items[active]);
    };

    const handleKeyDown = (event) => {
        if (event.key === "ArrowRight") {
            event.preventDefault();
            goNext();
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            goPrev();
        } else if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onSelect?.(items[active]);
        }
    };

    const activeLabel = getLabel(items[active]);

    return (
        <div className={`mx-auto w-full ${widthClass}`}>
            {/* Tumpukan */}
            <div
                role="group"
                aria-roledescription="carousel"
                aria-label={`${ariaLabel} (${active + 1}/${total}): ${activeLabel}`}
                tabIndex={0}
                onKeyDown={handleKeyDown}
                className={`
                    relative ${heightClass}
                    rounded-2xl
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-accent/60
                `}
            >
                {/* Ruang kosong di bawah dipakai kartu yang mengintip */}
                <div className="absolute inset-x-0 top-0 bottom-8 lg:bottom-14">
                    {items.map((item, index) => {
                        const offset = (index - active + total) % total;
                        const isTop = offset === 0;
                        const isLeaving = !isTop && index === leaving;
                        // Kartu yang terlihat mengintip di belakang
                        const isPeeking =
                            !isTop && !isLeaving && offset < fan.length;

                        return (
                            <div
                                key={getKey(item)}
                                aria-hidden={!isTop}
                                onPointerDown={isTop ? handlePointerDown : undefined}
                                onPointerMove={isTop ? handlePointerMove : undefined}
                                onPointerUp={isTop ? handlePointerUp : undefined}
                                onPointerCancel={isTop ? handlePointerCancel : undefined}
                                onClick={
                                    isTop
                                        ? handleClick
                                        : isPeeking
                                        ? () => jumpBy(offset)
                                        : undefined
                                }
                                style={cardStyle({
                                    offset,
                                    reduced: reducedMotion,
                                    fan,
                                    isLeaving,
                                })}
                                className={`
                                    group
                                    absolute inset-0
                                    panel panel-shadow
                                    rounded-2xl overflow-hidden
                                    flex flex-col lg:flex-row
                                    select-none touch-pan-y
                                    [backface-visibility:hidden]
                                    ${
                                        isTop
                                            ? "cursor-grab active:cursor-grabbing"
                                            : isPeeking
                                            ? "cursor-pointer"
                                            : "pointer-events-none"
                                    }
                                `}
                            >
                                {renderCard(item, { isTop })}

                                {/* Penggelap kartu di belakang (mengikuti warna tema).
                                    Efek hover hanya untuk perangkat dengan mouse,
                                    agar tidak "menempel" di layar sentuh. */}
                                {!isTop && !isLeaving && (
                                    <div
                                        aria-hidden="true"
                                        className="
                                            absolute inset-0 z-10
                                            bg-[color-mix(in_srgb,var(--panel-bg)_88%,transparent)]
                                            [@media(hover:hover)]:transition-colors
                                            [@media(hover:hover)]:duration-300
                                            [@media(hover:hover)]:group-hover:bg-[color-mix(in_srgb,var(--panel-bg)_76%,transparent)]
                                        "
                                    />
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Pengumuman posisi untuk pembaca layar */}
            <p className="sr-only" aria-live="polite">
                {`${active + 1} / ${total}: ${activeLabel}`}
            </p>

            {/* Kontrol */}
            {total > 1 && (
                <>
                    <div className="mt-4 lg:mt-6 flex items-center justify-center gap-3 sm:gap-4">
                        <button
                            type="button"
                            onClick={goPrev}
                            aria-label={prevLabel}
                            className="
                                p-2.5 rounded-full
                                border border-[var(--panel-border)]
                                text-muted
                                hover:text-accent hover:border-accent
                                transition-colors
                            "
                        >
                            <ChevronLeft size={18} />
                        </button>

                        <div className="flex items-center">
                            {items.map((item, index) => (
                                <button
                                    key={getKey(item)}
                                    type="button"
                                    onClick={() => goTo(index)}
                                    aria-label={dotLabel(item, index)}
                                    aria-current={index === active}
                                    className="p-1.5"
                                >
                                    <span
                                        className={`
                                            block h-1.5 rounded-full
                                            transition-all duration-300
                                            ${
                                                index === active
                                                    ? "w-6 bg-accent"
                                                    : "w-1.5 bg-[var(--panel-border-hover)]"
                                            }
                                        `}
                                    />
                                </button>
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={goNext}
                            aria-label={nextLabel}
                            className="
                                p-2.5 rounded-full
                                border border-[var(--panel-border)]
                                text-muted
                                hover:text-accent hover:border-accent
                                transition-colors
                            "
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>

                    {hint && (
                        <p className="mt-3 text-center text-xs text-muted">
                            {hint}
                        </p>
                    )}
                </>
            )}
        </div>
    );
}

export default CardStack;