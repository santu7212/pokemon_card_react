 import React, { useEffect, useState } from "react";
import PokemonCard from "./PokemonCard";
import "./Pokemon.css";

function Pokemon() {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const API = "https://pokeapi.co/api/v2/pokemon?limit=24";

  const fetchPokemon = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();

      const detailedPokemonData = data.results.map(async (curPokemon) => {
        const res = await fetch(curPokemon.url);
        const data = await res.json();
        return data;
      });

      const detailedResponse = await Promise.all(detailedPokemonData);
      setPokemon(detailedResponse);
      setLoading(false);
    } catch (error) {
      setError(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, []);

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const searchPokemon = pokemon.filter((curPokemon) =>
    curPokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <div className="loading">Loading....</div>;
  }

  if (error) {
    return <div className="error">{error.message}</div>;
  }

  return (
    <section className="pokemon-section">
      <header className="pokemon-header">
        <h1>Let's Catch Pokémon</h1>
      </header>

      <input
        className="pokemon-search"
        type="text"
        placeholder="Search Pokémon..."
        value={search}
        onChange={handleSearch}
      />

      <ul className="pokemon-list">
        {searchPokemon.map((curPokemon) => (
          <PokemonCard key={curPokemon.id} pokemonData={curPokemon} />
        ))}
      </ul>
    </section>
  );
}

export default Pokemon;
