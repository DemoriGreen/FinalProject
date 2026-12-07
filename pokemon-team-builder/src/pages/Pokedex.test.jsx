import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Pokedex from './Pokedex';
import { TeamProvider } from '../context/TeamContext';

vi.mock('../services/pokeApi', () => ({ getPokemonList: vi.fn() }));
import { getPokemonList } from '../services/pokeApi';

const entries = [
  { id: 25, name: 'pikachu', image: '', types: ['electric'], abilities: [], stats: [] },
  { id: 4, name: 'charmander', image: '', types: ['fire'], abilities: [], stats: [] }
];

describe('Pokédex page', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    getPokemonList.mockResolvedValue(entries);
  });

  it('loads Pokémon and filters by name', async () => {
    render(<MemoryRouter><TeamProvider><Pokedex /></TeamProvider></MemoryRouter>);
    expect(await screen.findByRole('heading', { name: 'pikachu' })).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/filter by name/i), { target: { value: 'char' } });
    await waitFor(() => expect(screen.queryByRole('heading', { name: 'pikachu' })).not.toBeInTheDocument());
    expect(screen.getByRole('heading', { name: 'charmander' })).toBeInTheDocument();
  });

  it('filters by type', async () => {
    render(<MemoryRouter><TeamProvider><Pokedex /></TeamProvider></MemoryRouter>);
    await screen.findByRole('heading', { name: 'pikachu' });
    fireEvent.change(screen.getByLabelText(/filter by type/i), { target: { value: 'fire' } });
    expect(screen.queryByRole('heading', { name: 'pikachu' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'charmander' })).toBeInTheDocument();
  });

  it('shows an API error state', async () => {
    getPokemonList.mockRejectedValueOnce(new Error('network'));
    render(<MemoryRouter><TeamProvider><Pokedex /></TeamProvider></MemoryRouter>);
    expect(await screen.findByRole('alert')).toHaveTextContent(/could not load/i);
  });

  it('adds a Pokémon to the default team', async () => {
    render(<MemoryRouter><TeamProvider><Pokedex /></TeamProvider></MemoryRouter>);
    await screen.findByRole('heading', { name: 'pikachu' });
    fireEvent.click(screen.getByRole('button', { name: /add to team/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/added to my first team/i);
  });

  it('adds a Pokémon to the team selected in the card control', async () => {
    localStorage.setItem('pokemon-team-builder-teams', JSON.stringify([
      { id: 'one', name: 'First', pokemon: [] },
      { id: 'two', name: 'Second', pokemon: [] }
    ]));
    render(<MemoryRouter><TeamProvider><Pokedex /></TeamProvider></MemoryRouter>);
    await screen.findByRole('heading', { name: 'pikachu' });
    fireEvent.change(screen.getAllByLabelText(/choose team for pikachu/i)[0], { target: { value: 'two' } });
    fireEvent.click(screen.getAllByRole('button', { name: /add to team/i })[0]);
    expect(screen.getByRole('status')).toHaveTextContent(/added to second/i);
  });
});
