
const url = "https://swapi.info/api/people"

//Enlace del API

const contenedor = document.getElementById("cards");
async function ObtenerPersonajes() {
    try{
        const respuesta = await fetch(url)
        const personajes = await respuesta.json();
        const personajesAleatorios = personajes.sort(() => Math.random() - 1);
        const personajesMostrar = personajesAleatorios.slice(0, 15);
        personajesMostrar.forEach(personaje => {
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
                            <h3>Altura:</h3>
                            <p>${personaje.height}cm</p>
                            <h3>Weight:</h3><p>${personaje.mass}kg</p>
                            <h3>Gender:</h3><p>${personaje.gender}</p>
                            <h3>Birth Date:</h3><p>${personaje.birth_year}</p>
                        </div>
                    </div>
                    `;
            contenedor.appendChild(card);
        });
        console.log(personajes)
    }catch(error){
        console.log(error);
    }
}

ObtenerPersonajes();



