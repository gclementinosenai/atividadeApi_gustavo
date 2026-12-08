const grid = document.getElementById("grid");
const campo = document.getElementById("campo");
const form = document.getElementById("busca");
const btnResetar = document.getElementById("resetar");

const cores = {
  fire: "#f08030",
  water: "#6890f0",
  grass: "#78c850",
  electric: "#d4ac0d",
  psychic: "#f85888",
  normal: "#a8a878",
  poison: "#a040a0",
  bug: "#a8b820",
  ground: "#c4a246",
  fairy: "#ee99ac"
};

// 1. EXIBE O CARD COMPLETO DE UM POKÉMON ESPECÍFICO
async function mostrarPokemon(nomeOuNumero) {
  const texto = nomeOuNumero.toString().toLowerCase().trim();
  grid.innerHTML = "<p style='color: white;'>Buscando...</p>";

  const resposta = await fetch("https://pokeapi.co/api/v2/pokemon/" + texto);

  if (!resposta.ok) {
    grid.innerHTML = "<p style='color: white;'>Pokémon não encontrado!</p>";
    return;
  }

  const dados = await resposta.json();
  const tipo = dados.types[0].type.name;
  const cor = cores[tipo] || "#999";

  // Garante que o grid fique no modo de card centralizado
  grid.className = "modo-card";

  grid.innerHTML = `
    <div class="card" style="border-top-color: ${cor}">
      <small>#${dados.id}</small>
      <img src="${dados.sprites.front_default}" alt="${dados.name}">
      <h2>${dados.name}</h2>
      <span class="tipo" style="background: ${cor}">${tipo}</span>
      <p>HP: ${dados.stats[0].base_stat} | ATK: ${dados.stats[1].base_stat}</p>
    </div>
  `;
}

// 2. CARREGA APENAS A LISTA DE NOMES INICIALMENTE
async function carregarListaNomes() {
  grid.innerHTML = "<p style='color: white;'>Carregando lista...</p>";
  
  //BUSCA OS PRIMEIROS 20
  const resposta = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
  const dados = await resposta.json();

  grid.className = "modo-lista";
  grid.innerHTML = "";

  dados.results.forEach((pokemon, index) => {
    const numero = index + 1;
    
    //APARECE APENAS O NOME E O NÚMERO

    const item = document.createElement("div");
    item.className = "item-lista";
    item.innerHTML = `<span>#${numero}</span> <strong>${pokemon.name}</strong>`;
    
    //BÔNUS
    item.addEventListener("click", () => {
      campo.value = pokemon.name;
      mostrarPokemon(pokemon.name);
    });

    grid.appendChild(item);
  });
}

// QUANDO CLICAR NO BOTÃO BUSCAR
form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  if (campo.value.trim() === "") {
    carregarListaNomes();
  } else {
    mostrarPokemon(campo.value);
  }
});

// QUANDO CLICAR NO BOTÃO RESETAR
btnResetar.addEventListener("click", function () {
  campo.value = "";
  carregarListaNomes();
});

carregarListaNomes();