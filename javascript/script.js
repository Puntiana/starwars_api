const tarjetas = document.querySelectorAll(".card");

tarjetas.forEach((tarjeta) => {
    tarjeta.addEventListener("click", () => {
        tarjeta.classList.toggle("is-flipped");
    });
});

const url = "https://swapi.info/api/people"

async function ObtenerPersonajes() {
    try{
        const respuesta = await fetch(url)
        const personajes = await respuesta.json();
        console.log(personajes)
    }catch(error){
        console.log(error);
    }
}

ObtenerPersonajes();

