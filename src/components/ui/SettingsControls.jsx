import { flushSync } from "react-dom";
import { FaMoon, FaSun } from "react-icons/fa";
import { useSettings } from "../../context/SettingsContext";

const LANGUAGE_OPTIONS = [
    { value: "id", short: "ID", nameKey: "langId" },
    { value: "en", short: "EN", nameKey: "langEn" },
];

/* Pilihan bahasa (ID/EN) dan tema (terang/gelap).
   Dipakai di navbar, sisi kanan. Hanya ikon untuk tema
   supaya ringkas. */
function SettingsControls({ className = "" }) {
    const { theme, setTheme, lang, setLang, t } = useSettings();

    // Pergantian tema memudar halus (View Transitions API).
    // Browser yang belum mendukung akan berganti langsung.
    const handleThemeChange = (value) => {
        if (value === theme) return;

        const canAnimate =
            typeof document.startViewTransition === "function" &&
            !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (!canAnimate) {
            setTheme(value);
            return;
        }

        document.startViewTransition(() => {
            flushSync(() => setTheme(value));
        });
    };

    const themeOptions = [
        { value: "light", label: t.controls.light, Icon: FaSun },
        { value: "dark", label: t.controls.dark, Icon: FaMoon },
    ];

    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <div
                className="segmented segmented-compact"
                role="group"
                aria-label={t.controls.language}
            >
                {LANGUAGE_OPTIONS.map((option) => {
                    // Nama bahasa mengikuti bahasa yang sedang dipilih.
                    const name = t.controls[option.nameKey];

                    return (
                        <button
                            key={option.value}
                            type="button"
                            aria-label={name}
                            aria-pressed={lang === option.value}
                            onClick={() => setLang(option.value)}
                            className="segmented-btn"
                        >
                            {option.short}

                            <span className="control-tooltip" aria-hidden="true">
                                {name}
                            </span>
                        </button>
                    );
                })}
            </div>

            <div
                className="segmented segmented-compact"
                role="group"
                aria-label={t.controls.theme}
            >
                {themeOptions.map(({ value, label, Icon }) => (
                    <button
                        key={value}
                        type="button"
                        aria-label={label}
                        aria-pressed={theme === value}
                        onClick={() => handleThemeChange(value)}
                        className="segmented-btn"
                    >
                        <Icon aria-hidden="true" />

                        <span className="control-tooltip" aria-hidden="true">
                            {label}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default SettingsControls;