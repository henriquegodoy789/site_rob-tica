document.addEventListener("DOMContentLoaded", () => {
    iniciarHeader();
});

function iniciarHeader() {
    const header = document.querySelector("header");
    const nav = document.querySelector("nav");

    const alturaInicial = 220;
    const alturaCompacta = 110;

    window.addEventListener("scroll", () => {

        const scroll = Math.min(
            window.scrollY,
            alturaInicial - alturaCompacta
        );

        const progresso = scroll / (alturaInicial - alturaCompacta);

        header.style.setProperty("--progresso", progresso);

        if (window.scrollY > 0) {
            header.classList.add("compacto");
        } else {
            header.classList.remove("compacto");
        }

        if (progresso >= 0.95) {
            nav.classList.add("compacto");
        } else {
            nav.classList.remove("compacto");
        }
    });
}