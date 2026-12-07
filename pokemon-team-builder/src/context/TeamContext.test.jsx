import { beforeEach, describe, it, expect } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { TeamProvider, useTeams } from './TeamContext';

function Harness() {
  const { teams, addPokemon, removePokemon, createTeam, deleteTeam } = useTeams();
  const pokemon = id => ({ id, name: `pokemon-${id}`, types: ['electric'] });
  return <div>
    <span data-testid="team-count">{teams.length}</span>
    <span data-testid="member-count">{teams[0].pokemon.length}</span>
    <button onClick={() => addPokemon(pokemon(25))}>Add</button>
    <button onClick={() => addPokemon(pokemon(25))}>Add duplicate</button>
    <button onClick={() => { for (let id=1; id<=7; id++) addPokemon(pokemon(id)); }}>Fill team</button>
    <button onClick={() => removePokemon(teams[0].id, 25)}>Remove</button>
    <button onClick={() => createTeam('Second team')}>Create</button>
    <button onClick={() => deleteTeam(teams[0].id)}>Delete first</button>
  </div>;
}
describe('TeamContext', () => {
  beforeEach(() => localStorage.clear());
  it('adds and removes a Pokémon', () => {
    render(<TeamProvider><Harness /></TeamProvider>);
    fireEvent.click(screen.getByText('Add'));
    expect(screen.getByTestId('member-count')).toHaveTextContent('1');
    fireEvent.click(screen.getByText('Remove'));
    expect(screen.getByTestId('member-count')).toHaveTextContent('0');
  });
  it('creates another team', () => {
    render(<TeamProvider><Harness /></TeamProvider>);
    fireEvent.click(screen.getByText('Create'));
    expect(screen.getByTestId('team-count')).toHaveTextContent('2');
  });
  it('does not allow duplicate Pokémon or more than six members', () => {
    render(<TeamProvider><Harness /></TeamProvider>);
    fireEvent.click(screen.getByText('Add'));
    fireEvent.click(screen.getByText('Add duplicate'));
    expect(screen.getByTestId('member-count')).toHaveTextContent('1');
    fireEvent.click(screen.getByText('Fill team'));
    expect(screen.getByTestId('member-count')).toHaveTextContent('6');
  });
  it('does not delete the last remaining team', () => {
    render(<TeamProvider><Harness /></TeamProvider>);
    fireEvent.click(screen.getByText('Delete first'));
    expect(screen.getByTestId('team-count')).toHaveTextContent('1');
  });
});
