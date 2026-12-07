import { afterEach, describe, expect, it, vi } from 'vitest';
import { getPokemon, getPokemonList, summarizePokemon } from './pokeApi';

const sample = {
  id: 25, name: 'pikachu',
  sprites: { other: { 'official-artwork': { front_default: 'pikachu.png' } }, front_default: 'fallback.png' },
  types: [{ type: { name: 'electric' } }],
  abilities: [{ ability: { name: 'static' } }],
  stats: [{ stat: { name: 'speed' }, base_stat: 90 }]
};

afterEach(() => vi.restoreAllMocks());

describe('PokéAPI service', () => {
  it('transforms API data into the app Pokémon shape', () => {
    expect(summarizePokemon(sample)).toEqual({
      id: 25, name: 'pikachu', image: 'pikachu.png', types: ['electric'],
      abilities: ['static'], stats: [{ name: 'speed', value: 90 }]
    });
  });

  it('requests a Pokémon by normalized name', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => sample });
    const result = await getPokemon('Pikachu');
    expect(fetchMock).toHaveBeenCalledWith('https://pokeapi.co/api/v2/pokemon/pikachu');
    expect(result.name).toBe('pikachu');
  });

  it('rejects failed HTTP responses', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: false, status: 404 });
    await expect(getPokemon('not-a-pokemon')).rejects.toThrow('404');
  });

  it('loads the requested page and its detail records', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({ ok: true, json: async () => ({ results: [{ url: 'https://pokeapi.co/api/v2/pokemon/25/' }] }) })
      .mockResolvedValueOnce({ ok: true, json: async () => sample });
    const result = await getPokemonList(1, 24);
    expect(fetchMock).toHaveBeenNthCalledWith(1, 'https://pokeapi.co/api/v2/pokemon?limit=1&offset=24');
    expect(result[0].name).toBe('pikachu');
  });
});
