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

   Catatan performa (penting untuk mobile):
   - Saat menggeser, posisi kartu diubah langsung lewat CSS variable
     (--dx, --tilt) tanpa setState, jadi React tidak render ulang
     di setiap gerakan jari.
   - Kartu yang berpindah terbang keluar dulu, baru muncul lagi di
     belakang tumpukan, jadi tidak ada kartu yang "loncat" tiba-tiba.
================================ */
const STEP_DELAY = 220; // ms jeda antar langkah saat melompat > 1 kartu
const EXIT_MS = 340; // ms kartu terbang keluar
const RETURN_MS = 420; // ms kartu muncul lagi di belakang tumpukan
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

const mod = (n, m) => ((n % m) + m) % m;

function useMediaQuery(query) {
    // Nilai awal langsung dibaca supaya tidak ada lompatan layout saat pertama tampil
    const [matches, setMatches] = useState(
        () => typeof window !== "undefined" && window.matchMedia(query).matches
    );

    useEffect(() => {
        const mql = window.matchMedia(query);
        const update = () => setMatches(mql.matches);

        update();
        mql.addEventListener("change", update);

        return () => mql.removeEventListener("change", update);
    }, [query]);

    return matches;
}

/* Urutan fungsi transform sengaja selalu sama
   (translate3d → rotate → scale) supaya browser bisa
   menganimasikannya dengan mulus, tanpa jalur aneh. */
function cardStyle({ offset, fx, reduced, fan }) {
    const duration = reduced ? 0 : 400;

    // Kartu teratas: posisinya dikendalikan --dx / --tilt saat digeser
    if (offset === 0) {
        return {
            transform:
                "translate3d(var(--dx, 0px), 0, 0) rotate(var(--tilt, 0deg))",
            transformOrigin: "50% 90%",
            opacity: 1,
            transition: `transform var(--td, ${duration}ms) ${EASE}, opacity ${
                reduced ? 0 : 250
            }ms ease`,
            zIndex: 30,
            willChange: "transform",
            backfaceVisibility: "hidden",
        };
    }

    // Kartu yang baru dilepas: terbang keluar, tetap di atas tumpukan
    if (fx?.phase === "exit") {
        return {
            transform: `translate3d(${fx.dir * 115}%, -3%, 0) rotate(${
                fx.dir * 14
            }deg)`,
            transformOrigin: "50% 90%",
            opacity: 0,
            transition: `transform ${EXIT_MS - 20}ms ${EASE}, opacity ${
                EXIT_MS - 80
            }ms ease-in`,
            zIndex: 40,
            willChange: "transform, opacity",
            backfaceVisibility: "hidden",
        };
    }

    const { x, y, r, s } = fan[Math.min(offset, fan.length - 1)];
    const hidden = offset > fan.length - 1;

    return {
        transform: `translate3d(${x}px, ${y}px, 0) rotate(${r}deg) scale(${s})`,
        transformOrigin: "50% 90%",
        opacity: hidden ? 0 : 1,
        // Fase "return": langsung pindah ke slot belakang (masih transparan),
        // lalu memudar masuk
        transition:
            fx?.phase === "return"
                ? `transform 0ms, opacity ${reduced ? 0 : RETURN_MS}ms ease-out`
                : `transform ${duration}ms ${EASE}, opacity ${
                      reduced ? 0 : 300
                  }ms ease`,
        zIndex: 30 - offset,
        willChange: hidden ? "auto" : "transform",
        backfaceVisibility: "hidden",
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
    // Animasi kartu yang berpindah: { [indeks]: { id, phase, dir } }
    const [fx, setFx] = useState({});

    const currentRef = useRef(current);
    currentRef.current = current;

    const drag = useRef({
        active: false,
        el: null,
        pointerId: null,
        startX: 0,
        startOffset: 0,
        startTime: 0,
        dx: 0,
        moved: false,
        suppressClickUntil: 0,
        tiltDiv: 22,
        raf: 0,
    });
    const timers = useRef([]); // langkah lompatan (boleh dibatalkan)
    const fxTimers = useRef([]); // pembersih animasi (tidak dibatalkan)
    const fxSeq = useRef(0);

    const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
    const isWide = useMediaQuery("(min-width: 1024px)");

    const clearTimers = () => {
        timers.current.forEach(clearTimeout);
        timers.current = [];
    };

    // Bersihkan semua timer dan frame saat komponen dilepas
    useEffect(() => {
        const dragState = drag.current;

        return () => {
            timers.current.forEach(clearTimeout);
            fxTimers.current.forEach(clearTimeout);
            if (dragState.raf) cancelAnimationFrame(dragState.raf);
        };
    }, []);

    if (total === 0) return null;

    const fan = isWide ? FAN_DESKTOP : FAN_MOBILE;

    // Jaga indeks tetap valid kalau jumlah item berubah
    const active = mod(current, total);

    /* ---------- Perpindahan ---------- */

    const later = (fn, ms) => {
        fxTimers.current.push(setTimeout(fn, ms));
    };

    // Kartu teratas terbang keluar lalu muncul lagi di belakang
    const launch = (index, dir) => {
        if (reducedMotion || total < 2) return;

        const id = ++fxSeq.current;

        setFx((prev) => ({ ...prev, [index]: { id, phase: "exit", dir } }));

        later(() => {
            setFx((prev) =>
                prev[index]?.id === id
                    ? { ...prev, [index]: { id, phase: "return", dir } }
                    : prev
            );
        }, EXIT_MS);

        later(() => {
            setFx((prev) => {
                if (prev[index]?.id !== id) return prev;
                const next = { ...prev };
                delete next[index];
                return next;
            });
        }, EXIT_MS + RETURN_MS);
    };

    // Maju (+1) atau mundur (-1) satu kartu
    const stepBy = (delta) => {
        const from = mod(currentRef.current, total);
        const next = currentRef.current + delta;

        currentRef.current = next;
        setCurrent(next);
        launch(from, delta > 0 ? -1 : 1);
    };

    const goTo = (index) => {
        clearTimers();

        const from = mod(currentRef.current, total);
        const to = mod(index, total);

        if (to === from) return;

        currentRef.current = to;
        setCurrent(to);
        launch(from, to > from ? -1 : 1);
    };

    const goNext = () => {
        clearTimers();
        stepBy(1);
    };

    const goPrev = () => {
        clearTimers();
        stepBy(-1);
    };

    // Maju beberapa kartu sekaligus, selangkah demi selangkah
    const jumpBy = (steps) => {
        clearTimers();

        for (let i = 0; i < steps; i++) {
            if (i === 0 || reducedMotion) {
                stepBy(1);
            } else {
                timers.current.push(setTimeout(() => stepBy(1), i * STEP_DELAY));
            }
        }
    };

    /* ---------- Geser ---------- */

    // Posisi kartu diubah langsung di DOM lewat CSS variable,
    // satu kali per frame, tanpa memicu render ulang React.
    const applyDrag = () => {
        const d = drag.current;

        d.raf = 0;
        if (!d.el) return;

        d.el.style.setProperty("--dx", `${d.dx}px`);
        d.el.style.setProperty("--tilt", `${d.dx / d.tiltDiv}deg`);
    };

    const handlePointerDown = (event) => {
        // Batalkan lompatan yang sedang berjalan
        clearTimers();

        const d = drag.current;

        d.moved = false;

        if (total < 2 || d.active) return;
        if (event.pointerType === "mouse" && event.button !== 0) return;

        const el = event.currentTarget;

        // Kalau kartu sedang bergerak, lanjutkan dari posisinya sekarang
        // supaya tidak ada lompatan saat dipegang
        let startOffset = 0;
        const matrix = getComputedStyle(el).transform;

        if (matrix && matrix !== "none") {
            try {
                startOffset = new DOMMatrixReadOnly(matrix).m41;
            } catch {
                startOffset = 0;
            }
        }

        d.active = true;
        d.el = el;
        d.pointerId = event.pointerId;
        d.startX = event.clientX;
        d.startOffset = startOffset;
        d.startTime = performance.now();
        d.dx = startOffset;
        d.tiltDiv = reducedMotion ? Infinity : isWide ? 45 : 22;

        el.style.setProperty("--td", "0ms");
        applyDrag();

        el.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event) => {
        const d = drag.current;

        if (!d.active || event.pointerId !== d.pointerId) return;

        const delta = event.clientX - d.startX;

        if (Math.abs(delta) > TAP_TOLERANCE) d.moved = true;

        d.dx = d.startOffset + delta;

        if (!d.raf) d.raf = requestAnimationFrame(applyDrag);
    };

    const releaseDrag = (commit) => {
        const d = drag.current;

        if (!d.active) return;

        d.active = false;

        // Browser mengirim "click" tepat setelah geseran selesai. Klik itu
        // jatuh ke kartu yang baru dilepas (yang kini sudah jadi kartu
        // belakang), jadi harus diabaikan agar tidak memicu lompatan lagi.
        if (d.moved) d.suppressClickUntil = performance.now() + 400;

        if (d.raf) {
            cancelAnimationFrame(d.raf);
            d.raf = 0;
        }

        const el = d.el;

        d.el = null;

        const delta = d.dx - d.startOffset;
        const elapsed = Math.max(performance.now() - d.startTime, 1);
        const flicked =
            Math.abs(delta) > FLICK_DISTANCE &&
            Math.abs(delta / elapsed) > FLICK_VELOCITY;

        // Kembalikan kendali ke CSS (transisi kembali menyala)
        if (el) {
            el.style.removeProperty("--td");
            el.style.setProperty("--dx", "0px");
            el.style.setProperty("--tilt", "0deg");
        }

        if (!commit) return;

        if (delta <= -SWIPE_DISTANCE || (flicked && delta < 0)) stepBy(1);
        else if (delta >= SWIPE_DISTANCE || (flicked && delta > 0)) stepBy(-1);
    };

    const handlePointerUp = (event) => {
        if (event.pointerId !== drag.current.pointerId) return;
        releaseDrag(true);
    };

    // Dibatalkan browser (misalnya mulai menggulir halaman): jangan berpindah
    const handlePointerCancel = (event) => {
        if (event.pointerId !== drag.current.pointerId) return;
        releaseDrag(false);
    };

    const handleClick = () => {
        // Abaikan klik yang sebenarnya akhir dari gerakan geser
        if (drag.current.moved) return;

        onSelect?.(items[active]);
    };

    // Klik pada kartu yang mengintip di belakang
    const handlePeekClick = (offset) => {
        if (performance.now() < drag.current.suppressClickUntil) return;

        jumpBy(offset);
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
                        const offset = mod(index - active, total);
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
                                        ? () => handlePeekClick(offset)
                                        : undefined
                                }
                                style={cardStyle({
                                    offset,
                                    fx: fx[index],
                                    reduced: reducedMotion,
                                    fan,
                                })}
                                className={`
                                    group
                                    absolute inset-0
                                    panel panel-shadow
                                    rounded-2xl overflow-hidden
                                    flex flex-col lg:flex-row
                                    select-none touch-pan-y
                                    [-webkit-tap-highlight-color:transparent]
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
                                    Selalu ada dan memudar lewat opacity, jadi saat
                                    kartu naik ke atas kecerahannya berubah halus. */}
                                <div
                                    aria-hidden="true"
                                    className={`
                                        pointer-events-none
                                        absolute inset-0 z-10
                                        bg-[color-mix(in_srgb,var(--panel-bg)_88%,transparent)]
                                        transition-opacity duration-300
                                        ${
                                            isTop
                                                ? "opacity-0"
                                                : "opacity-100 group-hover:opacity-[0.86]"
                                        }
                                    `}
                                />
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