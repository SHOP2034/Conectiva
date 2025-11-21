
// ---------------------------------------------
// LOADER
// ---------------------------------------------
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) loader.classList.add("hide");
    }, 550);
});

// ---------------------------------------------
// DARK MODE AUTOMÁTICO
// ---------------------------------------------
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
document.documentElement.setAttribute("data-theme", prefersDark ? "dark" : "light");

// ---------------------------------------------
// NAVBAR HAMBURGUESA
// ---------------------------------------------
const btn = document.getElementById('hamburgerBtn');
const nav = document.getElementById('navLinks');

if (btn && nav) {
    btn.addEventListener('click', function () {
        const open = btn.classList.toggle('open');
        nav.classList.toggle('open', open);

        nav.setAttribute('aria-hidden', open ? 'false' : 'true');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Cerrar al hacer clic afuera
    document.addEventListener('click', function (e) {
        if (!btn.contains(e.target) && !nav.contains(e.target) && nav.classList.contains('open')) {
            btn.classList.remove('open');
            nav.classList.remove('open');
            nav.setAttribute('aria-hidden', 'true');
            btn.setAttribute('aria-expanded', 'false');
        }
    });
}

// ---------------------------------------------
// AOS - Animaciones
// ---------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 800,
            once: true,
            easing: "ease-out-cubic"
        });
    }
});