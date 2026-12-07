import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';

const TeamContext = createContext(null);
const STORAGE_KEY = 'pokemon-team-builder-teams';
const DEFAULT_TEAMS = [{ id: 'main-team', name: 'My First Team', pokemon: [] }];

function readTeams() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved) || saved.length === 0) return DEFAULT_TEAMS;
    const valid = saved.filter(team => team && typeof team.id === 'string' &&
      typeof team.name === 'string' && Array.isArray(team.pokemon));
    return valid.length ? valid : DEFAULT_TEAMS;
  } catch {
    return DEFAULT_TEAMS;
  }
}

export function TeamProvider({ children }) {
  const [teams, setTeams] = useState(readTeams);
  const teamsRef = useRef(teams);

  // Keep a synchronous reference so rapid/batched actions cannot bypass team rules.
  const updateTeams = updater => {
    const next = typeof updater === 'function' ? updater(teamsRef.current) : updater;
    teamsRef.current = next;
    setTeams(next);
  };

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(teams)); } catch {
      // The app remains usable if browser storage is disabled or full.
    }
  }, [teams]);

  const addPokemon = (pokemon, teamId = teamsRef.current[0]?.id) => {
    if (!pokemon?.id || !pokemon?.name) return 'invalid';
    const target = teamsRef.current.find(team => team.id === teamId);
    if (!target) return 'missing';
    if (target.pokemon.some(item => item.id === pokemon.id)) return 'duplicate';
    if (target.pokemon.length >= 6) return 'full';
    updateTeams(current => current.map(team => team.id === teamId
      ? { ...team, pokemon: [...team.pokemon, pokemon] } : team));
    return 'added';
  };

  const removePokemon = (teamId, pokemonId) => updateTeams(current => current.map(team =>
    team.id === teamId
      ? { ...team, pokemon: team.pokemon.filter(item => item.id !== pokemonId) }
      : team));

  const createTeam = name => {
    const cleanName = String(name || '').trim();
    if (!cleanName) return null;
    const id = globalThis.crypto?.randomUUID?.() || `team-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    updateTeams(current => [...current, { id, name: cleanName.slice(0, 40), pokemon: [] }]);
    return id;
  };

  const deleteTeam = id => updateTeams(current =>
    current.length > 1 ? current.filter(team => team.id !== id) : current);

  const value = useMemo(() => ({ teams, addPokemon, removePokemon, createTeam, deleteTeam }),
    [teams]);

  return <TeamContext.Provider value={value}>{children}</TeamContext.Provider>;
}

export function useTeams() {
  const value = useContext(TeamContext);
  if (!value) throw new Error('useTeams must be used within TeamProvider');
  return value;
}
