import { supabase, setSessionCookies, json, enforceSameOrigin, methodNotAllowed } from '../../server/auth.js';
export default async function handler(req, res) {
  if (req.method !== 'POST') return methodNotAllowed(res, 'POST');
  if (!enforceSameOrigin(req, res)) return;
  try {
    const { email, password } = req.body || {};
    if (typeof email !== 'string' || !/^\S+@\S+\.\S+$/.test(email) ||
        typeof password !== 'string' || password.length < 8 || password.length > 72) {
      return json(res, 400, { error: 'Enter a valid email and a password between 8 and 72 characters.' });
    }
    const client = supabase();
    const { data, error } = await client.auth.signUp({ email: email.trim(), password });
    if (error) return json(res, 400, { error: error.message });
    if (data.session) setSessionCookies(res, data.session);
    return json(res, 201, { user: data.user ? { id: data.user.id, email: data.user.email } : null,
      needsEmailConfirmation: !data.session });
  } catch (error) { return json(res, 500, { error: error.message || 'Registration unavailable.' }); }
}
