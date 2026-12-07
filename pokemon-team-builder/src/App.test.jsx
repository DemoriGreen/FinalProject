import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

vi.mock('./services/pokeApi', () => ({ getPokemonList: vi.fn().mockResolvedValue([]), getPokemon: vi.fn() }));

describe('application routing', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true, json: async () => ({ user: null })
    }));
  });

  it('renders the Pokédex route directly', async () => {
    window.history.replaceState({}, '', '/pokedex');
    render(<App />);
    expect(await screen.findByRole('heading', { name: 'Pokédex' })).toBeInTheDocument();
  });

  it('redirects protected team routes to the login page when signed out', async () => {
    window.history.replaceState({}, '', '/teams');
    render(<App />);
    expect(await screen.findByRole('heading', { name: 'Welcome back' })).toBeInTheDocument();
  });

  it('renders the not-found route for unknown paths', async () => {
    window.history.replaceState({}, '', '/not-a-real-page');
    render(<App />);
    expect(await screen.findByRole('heading', { name: /route ran away/i })).toBeInTheDocument();
  });
});
