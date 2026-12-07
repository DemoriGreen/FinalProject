import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError(''); setMessage('');
    if (password.length < 8) { setError('Use a password with at least 8 characters.'); return; }
    setBusy(true);
    try {
      const result = isRegister ? await register(email.trim(), password) : await login(email.trim(), password);
      if (result.needsEmailConfirmation) {
        setMessage('Check your email to confirm your account, then return here to log in.');
      } else {
        navigate(location.state?.from || '/teams', { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally { setBusy(false); }
  }

  return <section className="auth-panel">
    <p className="eyebrow">POKÉMON TRAINER ACCOUNT</p>
    <h1>{isRegister ? 'Create your account' : 'Welcome back'}</h1>
    <p>{isRegister ? 'Sign up to access your trainer area.' : 'Log in to access your protected trainer area.'}</p>
    <form className="auth-form" onSubmit={submit}>
      <label>Email address<input type="email" autoComplete="email" required value={email}
        onChange={event => setEmail(event.target.value)} /></label>
      <label>Password<input type="password" autoComplete={isRegister ? 'new-password' : 'current-password'}
        minLength={8} required value={password} onChange={event => setPassword(event.target.value)} /></label>
      <button className="primary-button" disabled={busy}>{busy ? 'Please wait…' : isRegister ? 'Create account' : 'Log in'}</button>
    </form>
    {error && <p role="alert" className="error">{error}</p>}
    {message && <p role="status" className="success">{message}</p>}
    <p>{isRegister ? 'Already have an account?' : 'New trainer?'}{' '}
      <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Log in' : 'Create an account'}</Link>
    </p>
  </section>;
}
