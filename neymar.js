document.addEventListener("DOMContentLoaded", () => {
    iniciarHeader();
});

function iniciarHeader() {
    const header = document.querySelector("header");
    const nav = document.querySelector("nav");
    const menuMobile = document.querySelector(".menu-mobile");

    const alturaInicial = 220;
    const alturaCompacta = 110;
    const limiteScroll = alturaInicial - alturaCompacta;

    function atualizarHeader() {

        /* mobile: header completamente estático */
        if (window.innerWidth <= 750) {
        header.style.setProperty("--progresso", "0");
        header.classList.remove("compacto");
        nav.classList.remove("compacto");

            return;
        }

        /* desktop */
        const scroll = Math.min(window.scrollY, limiteScroll);
        const progresso = scroll / limiteScroll;

        header.style.setProperty("--progresso", progresso);

        if (progresso >= 0.95) {
            nav.classList.add("compacto");
        } else {
            nav.classList.remove("compacto");
        }
    }

    function fecharMenu() {
        nav.classList.remove("menu-aberto");

        if (menuMobile) {
            menuMobile.classList.remove("ativo");
            menuMobile.setAttribute("aria-expanded", "false");
            menuMobile.textContent = "☰ Menu";
        }
    }

    function alternarMenu() {
        const aberto = nav.classList.toggle("menu-aberto");

        menuMobile.classList.toggle("ativo", aberto);
        menuMobile.setAttribute("aria-expanded", aberto);

        if (aberto) {
            menuMobile.textContent = "✕ Fechar";
        } else {
            menuMobile.textContent = "☰ Menu";
        }
    }

    if (menuMobile) {
        menuMobile.addEventListener("click", alternarMenu);
    }

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", fecharMenu);
    });

    window.addEventListener("scroll", atualizarHeader);

    window.addEventListener("resize", () => {
        if (window.innerWidth > 750) {
            fecharMenu();
        }

        atualizarHeader();
    });

    atualizarHeader();
}