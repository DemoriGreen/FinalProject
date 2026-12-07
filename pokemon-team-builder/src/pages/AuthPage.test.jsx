import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import AuthPage from './AuthPage';

vi.mock('../context/AuthContext', () => ({ useAuth: vi.fn() }));
import { useAuth } from '../context/AuthContext';

describe('authentication forms', () => {
  beforeEach(() => vi.clearAllMocks());

  it('logs in and navigates to the protected destination', async () => {
    const login = vi.fn().mockResolvedValue({ user: { email: 'trainer@example.com' } });
    useAuth.mockReturnValue({ login, register: vi.fn() });
    render(<MemoryRouter initialEntries={['/login']}><Routes>
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/teams" element={<p>Team dashboard</p>} />
    </Routes></MemoryRouter>);
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'trainer@example.com' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'securepass123' } });
    fireEvent.click(screen.getByRole('button', { name: /log in/i }));
    expect(await screen.findByText('Team dashboard')).toBeInTheDocument();
    expect(login).toHaveBeenCalledWith('trainer@example.com', 'securepass123');
  });

  it('rejects passwords shorter than eight characters', async () => {
    const login = vi.fn();
    useAuth.mockReturnValue({ login, register: vi.fn() });
    render(<MemoryRouter><AuthPage mode="login" /></MemoryRouter>);
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'trainer@example.com' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'short' } });
    fireEvent.click(screen.getByRole('button', { name: /log in/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/at least 8 characters/i);
    expect(login).not.toHaveBeenCalled();
  });

  it('explains when registration requires email confirmation', async () => {
    const register = vi.fn().mockResolvedValue({ user: null, needsEmailConfirmation: true });
    useAuth.mockReturnValue({ login: vi.fn(), register });
    render(<MemoryRouter><AuthPage mode="register" /></MemoryRouter>);
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'trainer@example.com' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'securepass123' } });
    fireEvent.click(screen.getByRole('button', { name: /create account/i }));
    expect(await screen.findByRole('status')).toHaveTextContent(/check your email/i);
    expect(register).toHaveBeenCalledWith('trainer@example.com', 'securepass123');
  });
});
