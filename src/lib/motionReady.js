/* ================================
   MOTION READY
   Animasi masuk (Reveal) baru dijalankan setelah preloader
   mulai menghilang. Tanpa ini, animasi Hero selesai di
   belakang preloader dan tidak pernah terlihat.
================================ */

let ready = false;
const listeners = new Set();

export function setMotionReady() {
    if (ready) return;

    ready = true;
    listeners.forEach((listener) => listener());
    listeners.clear();
}

export function onMotionReady(listener) {
    if (ready) {
        listener();
        return () => {};
    }

    listeners.add(listener);

    return () => listeners.delete(listener);
}

// Pengaman: jika preloader tidak dipasang atau gagal,
// konten tetap muncul.
if (typeof window !== "undefined") {
    window.setTimeout(setMotionReady, 12000);
}
