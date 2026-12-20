import {
    createContext,
    useContext,
    useEffect,
    useLayoutEffect,
    useMemo,
    useState,
} from "react";

import translations from "./translations";

const SettingsContext = createContext(null);

const THEMES = ["dark", "light"];
const LANGUAGES = ["en", "id"];

// Pengunjung baru selalu mulai dari tema gelap (tidak mengikuti
// pengaturan sistem). Pilihan berikutnya disimpan di browser.
const DEFAULT_THEME = "dark";
const DEFAULT_LANG = "en";

// Baca pilihan tersimpan dengan aman (localStorage bisa diblokir browser).
function readStored(key, allowed, fallback) {
    try {
        const value = localStorage.getItem(key);
        return allowed.includes(value) ? value : fallback;
    } catch {
        return fallback;
    }
}

function store(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        /* abaikan: pilihan tetap berlaku selama sesi */
    }
}

export function SettingsProvider({ children }) {
    const [theme, setTheme] = useState(() =>
        readStored("theme", THEMES, DEFAULT_THEME)
    );
    const [lang, setLang] = useState(() =>
        readStored("lang", LANGUAGES, DEFAULT_LANG)
    );

    // Terapkan tema ke <html data-theme="..."> sebelum browser menggambar.
    useLayoutEffect(() => {
        document.documentElement.dataset.theme = theme;
        // Favicon dan theme-color diatur di public/theme-init.js
        window.__applyTheme?.(theme);
        store("theme", theme);
    }, [theme]);

    // Terapkan bahasa ke <html lang="...">.
    useEffect(() => {
        document.documentElement.lang = lang;
        store("lang", lang);
    }, [lang]);

    const value = useMemo(
        () => ({
            theme,
            setTheme,
            lang,
            setLang,
            t: translations[lang],
        }),
        [theme, lang]
    );

    return (
        <SettingsContext.Provider value={value}>
            {children}
        </SettingsContext.Provider>
    );
}

export function useSettings() {
    const context = useContext(SettingsContext);

    if (!context) {
        throw new Error("useSettings harus dipakai di dalam <SettingsProvider>");
    }

    return context;
}