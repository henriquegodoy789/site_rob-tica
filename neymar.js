document.addEventListener("DOMContentLoaded", () => {
    iniciarHeader();
});

function iniciarHeader() {
    const header = document.querySelector("header");

    const alturaInicial = 220;
    const alturaCompacta = 110;

    window.addEventListener("scroll", () => {

        const scroll = Math.min(
            window.scrollY,
            alturaInicial - alturaCompacta
        );

        const progresso = scroll / (alturaInicial - alturaCompacta);

        // controla toda a animação
        header.style.setProperty("--progresso", progresso);

        // fixa o header assim que começamos a rolar
        if (window.scrollY > 0) {
            header.classList.add("compacto");
        } else {
            header.classList.remove("compacto");
        }
    });
}