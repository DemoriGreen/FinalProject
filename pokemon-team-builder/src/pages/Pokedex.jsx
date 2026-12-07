import { useEffect, useState } from 'react';
import PokemonCard from '../components/PokemonCard';
import { getPokemonList } from '../services/pokeApi';
import { useTeams } from '../context/TeamContext';

export default function Pokedex() {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [type, setType] = useState('all');
  const [offset, setOffset] = useState(0);
  const [selectedTeamId, setSelectedTeamId] = useState('');
  const [notice, setNotice] = useState('');
  const { addPokemon, teams } = useTeams();

  useEffect(() => {
    let active = true;
    setLoading(true); setError('');
    getPokemonList(24, offset).then(items => { if (active) setPokemon(items); })
      .catch(() => { if (active) setError('Could not load the Pokédex. Please try again.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [offset]);

  useEffect(() => {
    if (!teams.some(team => team.id === selectedTeamId)) setSelectedTeamId(teams[0]?.id || '');
  }, [teams, selectedTeamId]);

  const visible = pokemon.filter(item => item.name.includes(search.toLowerCase()) &&
    (type === 'all' || item.types.includes(type)));
  const types = ['normal','fire','water','electric','grass','ice','fighting','poison','ground','flying','psychic','bug','rock','ghost','dragon','dark','steel','fairy'];

  function add(item, teamId) {
    const result = addPokemon(item, teamId);
    setNotice(result === 'added' ? `${item.name} added to ${teams.find(t => t.id === teamId)?.name || 'your team'}.`
      : result === 'full' ? 'That team already has six Pokémon.'
      : result === 'duplicate' ? 'That Pokémon is already on this team.'
      : 'Choose a valid team first.');
  }

  return <section>
    <div className="page-heading"><p className="eyebrow">THE WORLD OF POKÉMON</p><h1>Pokédex</h1><p>Find your favorites and choose which team receives them.</p></div>
    <div className="filters">
      <input aria-label="Filter by name" placeholder="Search this page…" value={search} onChange={event => setSearch(event.target.value)} />
      <select aria-label="Filter by type" value={type} onChange={event => setType(event.target.value)}>
        <option value="all">All types</option>{types.map(item => <option key={item} value={item}>{item[0].toUpperCase()+item.slice(1)}</option>)}
      </select>
    </div>
    {notice && <p className="success" role="status">{notice}</p>}
    {loading ? <p className="status">Loading Pokémon…</p> : error ? <p role="alert" className="error">{error}</p>
      : visible.length ? <div className="pokemon-grid">{visible.map(item =>
        <PokemonCard key={item.id} pokemon={item} teams={teams} selectedTeamId={selectedTeamId}
          onTeamChange={setSelectedTeamId} onAction={add} />)}</div>
      : <p className="status">No Pokémon match those filters on this page.</p>}
    <div className="pagination"><button disabled={!offset || loading} onClick={() => setOffset(value => Math.max(0, value-24))}>← Previous</button>
      <span>Pokédex entries {offset+1}–{offset+24}</span>
      <button disabled={loading} onClick={() => setOffset(value => value+24)}>Next →</button></div>
  </section>;
}
