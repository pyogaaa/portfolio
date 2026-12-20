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
================================ */
const STEP_DELAY = 220; // ms jeda antar langkah saat melompat > 1 kartu
const SWIPE_DISTANCE = 70; // px geser minimal agar kartu berpindah
const FLICK_DISTANCE = 30; // px minimal untuk sentakan cepat
const FLICK_VELOCITY = 0.5; // px per milidetik
const TAP_TOLERANCE = 6; // px, di bawah ini dianggap ketukan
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

function cardStyle({ offset, dragX, isDragging, reduced, fan, isWide }) {
    const duration = reduced ? "0ms" : "400ms";

    if (offset === 0) {
        const tilt = reduced ? 0 : dragX / (isWide ? 45 : 22);

        return {
            transform: `translateX(${dragX}px) rotate(${tilt}deg)`,
            transformOrigin: "50% 90%",
            transition: isDragging
                ? "none"
                : `transform ${duration} ${EASE}`,
            zIndex: 30,
        };
    }

    const { x, y, r, s } = fan[Math.min(offset, fan.length - 1)];

    return {
        transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`,
        transformOrigin: "50% 90%",
        transition: `transform ${duration} ${EASE}, opacity ${
            reduced ? "0ms" : "300ms"
        }`,
        zIndex: 30 - offset,
        opacity: offset > fan.length - 1 ? 0 : 1,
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
    const [dragX, setDragX] = useState(0);
    const [isDragging, setIsDragging] = useState(false);

    const drag = useRef({ startX: 0, startTime: 0, moved: false });
    const timers = useRef([]);
    const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
    const isWide = useMediaQuery("(min-width: 1024px)");

    const clearTimers = () => {
        timers.current.forEach(clearTimeout);
        timers.current = [];
    };

    // Bersihkan timer saat komponen dilepas
    useEffect(() => clearTimers, []);

    if (total === 0) return null;

    const fan = isWide ? FAN_DESKTOP : FAN_MOBILE;

    // Jaga indeks tetap valid kalau jumlah item berubah
    const active = current % total;

    const goTo = (index) => {
        clearTimers();
        setCurrent(((index % total) + total) % total);
    };
    const goNext = () => goTo(active + 1);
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

    const handlePointerDown = (event) => {
        // Batalkan lompatan yang sedang berjalan
        clearTimers();

        drag.current = {
            startX: event.clientX,
            startTime: performance.now(),
            moved: false,
        };

        if (total < 2) return;

        setIsDragging(true);
        event.currentTarget.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event) => {
        if (!isDragging) return;

        const delta = event.clientX - drag.current.startX;

        if (Math.abs(delta) > TAP_TOLERANCE) drag.current.moved = true;

        setDragX(delta);
    };

    const handlePointerUp = () => {
        if (!isDragging) return;

        const elapsed = Math.max(
            performance.now() - drag.current.startTime,
            1
        );
        const flicked =
            Math.abs(dragX) > FLICK_DISTANCE &&
            Math.abs(dragX / elapsed) > FLICK_VELOCITY;

        setIsDragging(false);
        setDragX(0);

        if (dragX <= -SWIPE_DISTANCE || (flicked && dragX < 0)) goNext();
        else if (dragX >= SWIPE_DISTANCE || (flicked && dragX > 0)) goPrev();
    };

    // Dibatalkan browser (misalnya mulai menggulir halaman): jangan berpindah
    const handlePointerCancel = () => {
        setIsDragging(false);
        setDragX(0);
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
                        // Kartu yang terlihat mengintip di belakang
                        const isPeeking = !isTop && offset < fan.length;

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
                                    dragX,
                                    isDragging,
                                    reduced: reducedMotion,
                                    fan,
                                    isWide,
                                })}
                                className={`
                                    group
                                    absolute inset-0
                                    panel panel-shadow
                                    rounded-2xl overflow-hidden
                                    flex flex-col lg:flex-row
                                    select-none touch-pan-y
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

                                {/* Penggelap kartu di belakang (mengikuti warna tema) */}
                                {!isTop && (
                                    <div
                                        aria-hidden="true"
                                        className="
                                            absolute inset-0 z-10
                                            bg-[color-mix(in_srgb,var(--panel-bg)_88%,transparent)]
                                            transition-colors duration-300
                                            group-hover:bg-[color-mix(in_srgb,var(--panel-bg)_76%,transparent)]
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