 import React from "react";
import "./PokemonCard.css";

function PokemonCard({ pokemonData }) {
  return (
    <li className="pokemon-card">
      <figure className="pokemon-image-wrapper">
        <img
          src={pokemonData.sprites.other.dream_world.front_default}
          alt={pokemonData.name}
          className="pokemon-image"
        />
      </figure>

      <h2 className="pokemon-name">{pokemonData.name.toUpperCase()}</h2>

      <p className="pokemon-types">
        {pokemonData.types.map((curType) => curType.type.name).join(", ")}
      </p>

      <div className="grid-three-cols">
        <p>
          <span>Height:</span> {pokemonData.height}
        </p>
        <p>
          <span>Weight:</span> {pokemonData.weight}
        </p>
        <p>
          <span>Speed:</span> {pokemonData.stats[5].base_stat}
        </p>
      </div>

      <div className="stat">
        <p>
          <span>Experience:</span> {pokemonData.base_experience}
        </p>
      </div>

      <div className="stat">
        <p>
          <span>Attack:</span> {pokemonData.stats[1].base_stat}
        </p>
      </div>

      <div className="stat">
        <p>
          <span>Abilities:</span>{" "}
          {pokemonData.abilities
            .map((abilityInfo) => abilityInfo.ability.name)
            .slice(0, 1)
            .join(", ")}
        </p>
      </div>
    </li>
  );
}

export default PokemonCard;
