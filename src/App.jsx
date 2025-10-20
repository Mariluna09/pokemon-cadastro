import { useState } from "react";
import PokemonForm from "./components/PokemonForm";
import PokemonList from "./components/PokemonList";
import "./App.css";

export default function App() {
  const [pokemons, setPokemons] = useState([]);

  // Adiciona novo Pokémon
  function handleAdd(newPokemon) {
    setPokemons((prev) => [...prev, newPokemon]);
  }

  // Limpa todos os Pokémons
  function handleClear() {
    const confirmClear = confirm(
      "Tem certeza que deseja apagar todos os Pokémons?"
    );
    if (confirmClear) {
      setPokemons([]);
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Cadastro de Pokémons</h1>
      </header>

      <div className="container">
        <PokemonForm onAdd={handleAdd} />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          <PokemonList pokemons={pokemons} />
          {pokemons.length > 0 && (
            <button className="btn-clear" onClick={handleClear}>
              🧼 Limpar todos os Pokemons
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
