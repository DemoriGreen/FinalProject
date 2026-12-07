import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import PokemonCard from '../components/PokemonCard';
import { getPokemon } from '../services/pokeApi';
import { useTeams } from '../context/TeamContext';

export default function Home() {
  const [name, setName] = useState('');
  const [found, setFound] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [teamId, setTeamId] = useState('');
  const [notice, setNotice] = useState('');
  const { addPokemon, teams } = useTeams();
  const navigate = useNavigate();

  async function search(event) {
    event.preventDefault();
    if (!name.trim()) return;
    setLoading(true); setError(''); setFound(null); setNotice('');
    try { setFound(await getPokemon(name.trim())); }
    catch { setError('Pokémon not found. Check the spelling and try again.'); }
    finally { setLoading(false); }
  }

  function add(item, destination) {
    const result = addPokemon(item, destination);
    setNotice(result === 'added' ? 'Pokémon added to your selected team!'
      : result === 'full' ? 'That team already has six Pokémon.'
      : result === 'duplicate' ? 'That Pokémon is already on this team.'
      : 'Please choose a team.');
  }

  return <section className="hero"><div className="hero-copy">
    <p className="eyebrow">YOUR NEXT ADVENTURE STARTS HERE</p>
    <h1>Build a team that's <span>legendary.</span></h1>
    <p>Explore Pokémon, compare their abilities and stats, and put together teams of up to six favorites.</p>
    <form className="search-form" onSubmit={search}>
      <input aria-label="Search Pokémon" value={name} onChange={event => setName(event.target.value)} placeholder="Try Pikachu, Charizard…" />
      <button disabled={loading}>{loading ? 'Searching…' : 'Search Pokémon'}</button>
    </form>
    {error && <p role="alert" className="error">{error}</p>}
    {found && <div className="featured-result"><PokemonCard pokemon={found} teams={teams}
      selectedTeamId={teamId || teams[0]?.id} onTeamChange={setTeamId} onAction={add} /></div>}
    {notice && <p role="status" className="success">{notice}</p>}
    <div className="hero-actions"><Link className="primary-link" to="/pokedex">Explore the Pokédex</Link>
      <button className="text-button" onClick={() => navigate('/teams')}>View my teams →</button></div>
  </div><div className="hero-orb" aria-hidden="true"><div className="pokeball"><div className="pokeball-center" /></div>
    <span className="spark spark-one">✦</span><span className="spark spark-two">✧</span></div></section>;
}
