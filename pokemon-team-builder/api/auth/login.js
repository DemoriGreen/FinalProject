import { supabase, setSessionCookies, json, enforceSameOrigin, methodNotAllowed } from '../../server/auth.js';
export default async function handler(req, res) {
  if (req.method !== 'POST') return methodNotAllowed(res, 'POST');
  if (!enforceSameOrigin(req, res)) return;
  try {
    const { email, password } = req.body || {};
    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
      return json(res, 400, { error: 'Email and password are required.' });
    }
    const { data, error } = await supabase().auth.signInWithPassword({ email: email.trim(), password });
    if (error || !data.session) return json(res, 401, { error: 'Email or password is incorrect.' });
    setSessionCookies(res, data.session);
    return json(res, 200, { user: { id: data.user.id, email: data.user.email } });
  } catch (error) { return json(res, 500, { error: error.message || 'Login unavailable.' }); }
}
