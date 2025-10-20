import { useState } from "react";

const POKEMON_TYPES = [
  { value: "normal", label: "Normal 🟤" },
  { value: "fire", label: "Fire (Fogo) 🔥" },
  { value: "water", label: "Water (Água) 💧" },
  { value: "grass", label: "Grass (Grama) 🌱" },
  { value: "flying", label: "Flying (Voador) 🕊️" },
  { value: "fighting", label: "Fighting (Lutador) 🥊" },
  { value: "poison", label: "Poison (Veneno) ☠️" },
  { value: "electric", label: "Electric (Elétrico) ⚡" },
  { value: "ground", label: "Ground (Terra) 🟫" },
  { value: "rock", label: "Rock (Pedra) 🪨" },
  { value: "psychic", label: "Psychic (Psíquico) 🧠" },
  { value: "ice", label: "Ice (Gelo) 🧊" },
  { value: "bug", label: "Bug (Inseto) 🐛" },
  { value: "ghost", label: "Ghost (Fantasma) 👻" },
  { value: "steel", label: "Steel (Ferro) ⚙️" },
  { value: "dragon", label: "Dragon (Dragão) 🐉" },
  { value: "dark", label: "Dark (Sombrio) 🌑" },
  { value: "fairy", label: "Fairy (Fada) 🧚" },
];

export default function PokemonForm({ onAdd }) {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");
  const [power, setPower] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  function validate() {
    const e = {};
    if (!name.trim()) e.name = "Nome é obrigatório.";
    if (!type) e.type = "Escolha um tipo.";
    if (!description.trim()) e.description = "Descrição é obrigatória.";
    if (power === "" || power === null) e.power = "Poder é obrigatório.";
    else {
      const n = Number(power);
      if (Number.isNaN(n) || n < 0 || n > 100)
        e.power = "Poder deve ser entre 0 e 100.";
    }
    return e;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    const newPokemon = {
      id: Date.now(),
      name: name.trim(),
      type,
      description: description.trim(),
      power: Number(power),
      createdAt: new Date().toISOString(),
    };

    onAdd(newPokemon);
    setSuccess("🎉 Pokémon cadastrado com sucesso!");
    setName("");
    setType("");
    setDescription("");
    setPower("");
    setErrors({});
    setTimeout(() => setSuccess(""), 2500);
  }

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <h2>Cadastro de Pokémon</h2>

      <label>
        <span>Nome</span>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: Pikachu..."
        />
        {errors.name && <small className="error">{errors.name}</small>}
      </label>

      <label>
        <span>Tipo</span>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">— selecione o tipo —</option>
          {POKEMON_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        {errors.type && <small className="error">{errors.type}</small>}
      </label>

      <label>
        <span>Descrição</span>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Uma breve descrição..."
          rows={4}
        />
        {errors.description && (
          <small className="error">{errors.description}</small>
        )}
      </label>

      <label>
        <span>Poder (0 - 100)</span>
        <input
          type="number"
          value={power}
          onChange={(e) => setPower(e.target.value)}
          min="0"
          max="100"
          placeholder="50"
        />
        {errors.power && <small className="error">{errors.power}</small>}
      </label>

      <div className="actions">
        <button type="submit" className="btn">
          Cadastrar
        </button>
      </div>

      {success && <div className="success">{success}</div>}
    </form>
  );
}
