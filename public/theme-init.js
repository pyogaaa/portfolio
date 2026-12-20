/* ================================
   THEME INIT
   Dijalankan di <head> SEBELUM React dimuat, supaya tema, bahasa
   dan ikon tab sudah benar di frame pertama (tanpa kedip gelap →
   terang saat halaman dibuka).

   Berkas ini juga menyediakan window.__applyTheme(theme), yang
   dipakai SettingsContext.jsx saat tema diganti. Jadi pengaturan
   favicon dan theme-color cukup ditulis di sini (satu tempat).

   Yang masih harus sama dengan src/context/SettingsContext.jsx:
   - kunci localStorage : "theme" dan "lang"
   - nilai yang valid   : theme = dark | light, lang = en | id
   - default            : dark dan en
   Warna theme-color harus sama dengan --bg-base di index.css.

   Berkas ini sengaja plain JS (bukan module, tanpa import) dan
   diletakkan di public/ agar dimuat apa adanya oleh browser.
================================ */
(function () {
    var THEMES = ["dark", "light"];
    var LANGUAGES = ["en", "id"];
    var DEFAULT_THEME = "dark";
    var DEFAULT_LANG = "en";

    // Per tema: warna bar browser di HP dan ikon tab.
    var THEME_ASSETS = {
        dark: {
            color: "#131B2B",
            favicon: "/images/profile/yp-logo-dark.svg",
        },
        light: {
            color: "#FFFFFF",
            favicon: "/images/profile/yp-logo-light.svg",
        },
    };

    // localStorage bisa diblokir (mode privat, kebijakan browser): jangan error.
    function read(key, allowed, fallback) {
        try {
            var value = localStorage.getItem(key);
            return allowed.indexOf(value) !== -1 ? value : fallback;
        } catch (e) {
            return fallback;
        }
    }

    // Terapkan tema ke <html>, theme-color, dan favicon.
    // Elemen <link> dibuat ulang karena beberapa browser tidak
    // memperbarui ikon jika hanya href yang diubah.
    function applyTheme(theme) {
        var assets = THEME_ASSETS[theme] || THEME_ASSETS[DEFAULT_THEME];

        document.documentElement.setAttribute("data-theme", theme);

        var meta = document.getElementById("theme-color");
        if (meta) meta.setAttribute("content", assets.color);

        var icons = document.querySelectorAll('link[rel~="icon"]');
        for (var i = 0; i < icons.length; i++) {
            icons[i].parentNode.removeChild(icons[i]);
        }

        var link = document.createElement("link");
        link.rel = "icon";
        link.type = "image/svg+xml";
        link.href = assets.favicon;
        document.head.appendChild(link);
    }

    window.__applyTheme = applyTheme;

    applyTheme(read("theme", THEMES, DEFAULT_THEME));
    document.documentElement.setAttribute(
        "lang",
        read("lang", LANGUAGES, DEFAULT_LANG)
    );
})();