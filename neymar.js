document.addEventListener("DOMContentLoaded", () => {
    iniciarHeader();
});

function iniciarHeader() {
    const header = document.querySelector("header");
    const nav = document.querySelector("nav");
    const alturaInicial = 220;
    const alturaCompacta = 110;
    const limiteScroll = alturaInicial - alturaCompacta;

    window.addEventListener("scroll", () => {
        const scroll = Math.min(window.scrollY, limiteScroll);
        const progresso = scroll / limiteScroll;
        header.style.setProperty("--progresso", progresso);

        if (progresso >= 0.95) {
            nav.classList.add("compacto");
        } else {
            nav.classList.remove("compacto");
        }
    });
}