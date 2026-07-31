const url = "https://swapi.info/api/people"

//Enlace del API

const contenedor = document.getElementById("cards");
const buscador = document.querySelector(".search-input");
const orden = document.getElementById("order")
let biblioteca = [];

function mostrarTarjetas(personajes) {
        contenedor.innerHTML = "";

        personajes.forEach(personaje => {
            const card = document.createElement("div");
            card.classList.add("card")
            card.addEventListener("click", () => {
            card.classList.toggle("is-flipped");
            });
            card.innerHTML = `
                <div class="card-face card-front">
                        <div class="card-content">
                        <div class="indicator">
                            <span class="line"></span>
                            <span class="dot"></span>
                        </div>
                            <h2 class="card-title">${personaje.name}</h2>
                        </div>
                    </div>
                    <div class="card-face card-back">
                        <div class="card-content">
                            <h3>Height:</h3>
                            <p>${personaje.height}cm</p>
                            <h3>Weigth:</h3><p>${personaje.mass}kg</p>
                            <h3>Gender:</h3><p>${personaje.gender}</p>
                            <h3>Birth Date:</h3><p>${personaje.birth_year}</p>
                        </div>
                    </div>
                    `;
            contenedor.appendChild(card);
        });}

async function ObtenerPersonajes(){
    try {
    const respuesta = await fetch(url);
    biblioteca = await respuesta.json();
    mostrarTarjetas(biblioteca);
    } catch(error){
            console.error(error);
    }
}

buscador.addEventListener("input", () => {

    const texto = buscador.value.toLowerCase().trim();

    const resultado = biblioteca.filter(personaje =>
        personaje.name.toLowerCase().includes(texto)
    );

    mostrarTarjetas(resultado);

});
ObtenerPersonajes();

//funcionalidad de sort en el area de busqueda

orden.addEventListener("change", () =>{
    const personajesOrden = [...biblioteca];
    if (orden.value === "down") {
        personajesOrden.sort((a, b)=>
        a.name.localeCompare(b.name));
    } else {
        personajesOrden.sort((a, b)=>
        b.name.localeCompare(a.name))
    }
    const texto = buscador.value.toLowerCase().trim();
    const resultado = personajesOrden.filter(personaje =>
        personaje.name.toLowerCase().includes(texto)
    );
    mostrarTarjetas(resultado)
})