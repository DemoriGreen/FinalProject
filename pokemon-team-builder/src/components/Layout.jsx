import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();
  async function handleLogout() {
    try { await logout(); navigate('/'); } catch { /* Session cookie may already have expired. */ }
  }
  return <>
    <header className="site-header"><div className="nav-wrap">
      <NavLink className="brand" to="/">⚡ Pokémon Team Builder</NavLink>
      <nav aria-label="Main navigation">
        <NavLink to="/">Home</NavLink><NavLink to="/pokedex">Pokédex</NavLink>
        <NavLink to="/teams">My Teams</NavLink>
      </nav>
      <div className="account-nav">
        {!loading && (user
          ? <><span className="account-email">{user.email}</span><button onClick={handleLogout}>Log out</button></>
          : <><NavLink to="/login">Log in</NavLink><NavLink className="signup-link" to="/register">Sign up</NavLink></>)}
      </div>
    </div></header>
    <main className="container"><Outlet /></main>
    <footer>Pokémon Team Builder · Powered by PokéAPI</footer>
  </>;
}
