import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TeamProvider } from './context/TeamContext';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Home from './pages/Home';
import Pokedex from './pages/Pokedex';
import PokemonDetails from './pages/PokemonDetails';
import Teams from './pages/Teams';
import TeamDetails from './pages/TeamDetails';
import NotFound from './pages/NotFound';
import AuthPage from './pages/AuthPage';

export default function App() {
  return <AuthProvider><TeamProvider><BrowserRouter>
    <Routes><Route element={<Layout />}>
      <Route path="/" element={<Home />} />
      <Route path="/pokedex" element={<Pokedex />} />
      <Route path="/pokemon/:name" element={<PokemonDetails />} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route path="/teams" element={<ProtectedRoute><Teams /></ProtectedRoute>} />
      <Route path="/teams/:teamId" element={<ProtectedRoute><TeamDetails /></ProtectedRoute>} />
      <Route path="*" element={<NotFound />} />
    </Route></Routes>
  </BrowserRouter></TeamProvider></AuthProvider>;
}
