import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPokemon } from '../services/pokeApi';
import { useTeams } from '../context/TeamContext';

export default function PokemonDetails() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [teamId, setTeamId] = useState('');
  const { addPokemon, teams } = useTeams();

  useEffect(() => {
    let active = true;
    setLoading(true); setError(''); setPokemon(null); setMessage('');
    getPokemon(name).then(result => { if (active) setPokemon(result); })
      .catch(() => { if (active) setError('We could not find that Pokémon.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [name]);

  useEffect(() => {
    if (!teams.some(team => team.id === teamId)) setTeamId(teams[0]?.id || '');
  }, [teams, teamId]);

  function add() {
    const result = addPokemon(pokemon, teamId);
    setMessage(result === 'added' ? 'Pokémon added successfully!'
      : result === 'full' ? 'This team already has six Pokémon.'
      : result === 'duplicate' ? 'This Pokémon is already on this team.'
      : 'Please choose a team.');
  }

  if (loading) return <p className="status">Loading Pokémon details…</p>;
  if (error) return <div className="status"><p role="alert">{error}</p><Link to="/pokedex">Back to Pokédex</Link></div>;

  return <section className="detail-panel">
    <Link to="/pokedex" className="back-link">← Back to Pokédex</Link>
    <div className="detail-layout"><div className="detail-art"><img src={pokemon.image} alt={pokemon.name} /></div>
      <div><p className="eyebrow">POKÉDEX #{String(pokemon.id).padStart(3, '0')}</p>
        <h1 className="detail-name">{pokemon.name}</h1>
        <div className="type-list">{pokemon.types.map(item => <span className={`type-pill type-${item}`} key={item}>{item}</span>)}</div>
        <h2>Abilities</h2><p>{pokemon.abilities.join(', ')}</p>
        <h2>Base stats</h2><div className="stats">{pokemon.stats.map(stat =>
          <div className="stat-row" key={stat.name}><span>{stat.name.replace('-', ' ')}</span>
            <div className="stat-track"><div style={{ width: `${Math.min(stat.value/180*100, 100)}%` }} /></div><strong>{stat.value}</strong></div>)}</div>
        <label className="detail-team-picker">Add to team<select value={teamId} onChange={event => setTeamId(event.target.value)}>
          {teams.map(team => <option key={team.id} value={team.id}>{team.name}</option>)}</select></label>
        <button onClick={add} className="primary-button">＋ Add to selected team</button>
        {message && <p role="status" className="success">{message}</p>}
      </div>
    </div>
  </section>;
}
