import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

vi.mock('../context/AuthContext', () => ({ useAuth: vi.fn() }));
import { useAuth } from '../context/AuthContext';

describe('ProtectedRoute', () => {
  it('shows a loading state while checking authentication', () => {
    useAuth.mockReturnValue({ user: null, loading: true });
    render(<MemoryRouter><ProtectedRoute><p>Private content</p></ProtectedRoute></MemoryRouter>);
    expect(screen.getByText(/checking your session/i)).toBeInTheDocument();
  });
  it('redirects signed-out visitors to login', () => {
    useAuth.mockReturnValue({ user: null, loading: false });
    render(<MemoryRouter initialEntries={['/teams']}><Routes>
      <Route path="/login" element={<p>Login screen</p>} />
      <Route path="/teams" element={<ProtectedRoute><p>Private content</p></ProtectedRoute>} />
    </Routes></MemoryRouter>);
    expect(screen.getByText('Login screen')).toBeInTheDocument();
  });
  it('renders protected content for a signed-in user', () => {
    useAuth.mockReturnValue({ user: { email: 'trainer@example.com' }, loading: false });
    render(<MemoryRouter><ProtectedRoute><p>Private content</p></ProtectedRoute></MemoryRouter>);
    expect(screen.getByText('Private content')).toBeInTheDocument();
  });
});
