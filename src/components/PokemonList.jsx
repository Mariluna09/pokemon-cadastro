import React from "react";

const TYPE_LABEL = {
  normal: "Normal 🟤",
  fire: "Fire (Fogo) 🔥",
  water: "Water (Água) 💧",
  grass: "Grass (Grama) 🌱",
  flying: "Flying (Voador) 🕊️",
  fighting: "Fighting (Lutador) 🥊",
  poison: "Poison (Veneno) ☠️",
  electric: "Electric (Elétrico) ⚡",
  ground: "Ground (Terra) 🟫",
  rock: "Rock (Pedra) 🪨",
  psychic: "Psychic (Psíquico) 🧠",
  ice: "Ice (Gelo) 🧊",
  bug: "Bug (Inseto) 🐛",
  ghost: "Ghost (Fantasma) 👻",
  steel: "Steel (Ferro) ⚙️",
  dragon: "Dragon (Dragão) 🐉",
  dark: "Dark (Sombrio) 🌑",
  fairy: "Fairy (Fada) 🧚",
};

export default function PokemonList({ pokemons }) {
  if (!pokemons.length) {
    return (
      <section className="card list-card">
        <h3>Pokémons cadastrados</h3>
        <p className="lilas">
          Nenhum Pokémon cadastrado ainda. Cadastre o primeiro!
        </p>
      </section>
    );
  }

  return (
    <section className="card list-card">
      <h3>Pokémons cadastrados ({pokemons.length})</h3>
      <div className="grid">
        {pokemons.map((p) => (
          <article key={p.id} className="pokemon-card">
            <header>
              <h4>{p.name}</h4>
              <span className="type">{TYPE_LABEL[p.type] || p.type}</span>
            </header>
            <p className="desc">{p.description}</p>
            <footer>
              <div className="power">
                Poder: <strong>{p.power}</strong>
              </div>
              <small className="lilas">
                cadastrado em: {new Date(p.createdAt).toLocaleString("pt-BR")}
              </small>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
