const tarjetas = document.querySelectorAll(".card");

tarjetas.forEach((tarjeta) => {
    tarjeta.addEventListener("click", () => {
        tarjeta.classList.toggle("is-flipped");
    });
});