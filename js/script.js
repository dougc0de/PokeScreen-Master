const urlApi = 'https://pokeapi.co/api/v2/pokemon'
const formulario = document.getElementById("formulario")
const pokemonbusqueda = document.getElementById("pokemonbusqueda")
const btnBusqueda = document.getElementById("btnBusqueda")

const nombrePokemon = document.getElementById("nombrePokemon")
const imagenPokemon = document.getElementById("imagenPokemon")
const tipo = document.getElementById("tipo")
const tamano = document.getElementById("tamano")
const peso = document.getElementById("peso")
const movimientos = document.getElementById("movimientos")
/*
fetchdata(`${urlApi}/${pokemonbusqueda}`)
    .then(response => response.json())
    .then(data => {
    console.log(data)
        return data;
    })*/


function fetchdata(urlApi){
    return fetch(urlApi)
}



function toPokemonUI(data){
    const img= 
        data.sprites.other?.["official-artwork"]?.front_default ??
        data.sprites.front_default ??
        "";

    return {
        name: data.name,                 // "pikachu"
        heightM: data.height / 10,       // height viene en decímetros -> metros
        weightKg: data.weight / 10,      // weight viene en hectogramos -> kg
        imageUrl: img,                  // URL final de imagen
        types: data.types.map(t => t.type.name),  // ["electric"] o ["water","flying"]
        moves: data.moves.map(m => m.move.name),  // ["mega-punch","pay-day",...]  
    }
}


function renderPokemon(pokemonUI) {
    nombrePokemon.textContent= pokemonUI.name;

  if (pokemonUI.imageUrl) {
    imagenPokemon.src = pokemonUI.imageUrl;
    imagenPokemon.alt = pokemonUI.name;
  } else {
    imagenPokemon.removeAttribute("src");
    imagenPokemon.alt = "";
  }

    tipo.textContent= pokemonUI.types.join(", ");
    tamano.textContent = `${pokemonUI.heightM} m`;
    peso.textContent = `${pokemonUI.weightKg} kg`;
    movimientos.innerHTML = "";
    pokemonUI.moves.slice(0, 30).forEach(moveName => {
        const li = document.createElement("li");
        li.textContent = moveName;
        movimientos.appendChild(li);
  });
}


formulario.addEventListener("submit", async(event) =>
{
    event.preventDefault();
    const query = pokemonbusqueda.value.toLowerCase().trim();

    if(!query) return;

    try{
        const res = await fetch(`${urlApi}/${query}`)
        if(!res.ok) throw new Error('Pokemon no encontrado.')

        const data = await res.json();

        const pokemonUI = toPokemonUI(data);

        renderPokemon(pokemonUI);
    } catch(err){
        console.error(err)

        nombrePokemon.textContent = "No encontrado";
        tipo.textContent = "";
        tamano.textContent = "";
        peso.textContent = "";
        movimientos.innerHTML = "";
        imagenPokemon.removeAttribute("src");
        imagenPokemon.alt = "";
    }
})