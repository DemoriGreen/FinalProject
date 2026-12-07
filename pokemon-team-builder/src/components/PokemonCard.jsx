import { Link } from 'react-router-dom';

export default function PokemonCard({
  pokemon, actionLabel = 'Add to team', onAction,
  teams = [], selectedTeamId, onTeamChange
}) {
  return (
    <article className="pokemon-card">
      <Link to={`/pokemon/${pokemon.name}`} className="card-link">
        <div className="pokemon-art">
          <img src={pokemon.image || `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`}
            alt={pokemon.name} loading="lazy" />
        </div>
        <div className="card-copy">
          <span className="dex-number">#{String(pokemon.id).padStart(3, '0')}</span>
          <h3>{pokemon.name}</h3>
          <div className="type-list">
            {pokemon.types?.map(type => <span className={`type-pill type-${type}`} key={type}>{type}</span>)}
          </div>
        </div>
      </Link>
      {onAction && teams.length > 0 && (
        <label className="team-picker">
          <span>Add to</span>
          <select aria-label={`Choose team for ${pokemon.name}`} value={selectedTeamId || teams[0].id}
            onChange={event => onTeamChange?.(event.target.value)}>
            {teams.map(team => <option key={team.id} value={team.id}>{team.name}</option>)}
          </select>
        </label>
      )}
      {onAction && <button className="small-button" onClick={() => onAction(pokemon, selectedTeamId || teams[0]?.id)}>
        {actionLabel}
      </button>}
    </article>
  );
}
