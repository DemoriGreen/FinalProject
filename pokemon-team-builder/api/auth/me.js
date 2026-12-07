import { supabase, cookies, setSessionCookies, json, methodNotAllowed } from '../../server/auth.js';
export default async function handler(req, res) {
  if (req.method !== 'GET') return methodNotAllowed(res, 'GET');
  try {
    const jar = cookies(req);
    const client = supabase();
    let accessToken = jar['sb-access-token'];
    if (accessToken) {
      const { data, error } = await client.auth.getUser(accessToken);
      if (!error && data.user) return json(res, 200, { user: { id: data.user.id, email: data.user.email } });
    }
    const refreshToken = jar['sb-refresh-token'];
    if (!refreshToken) return json(res, 200, { user: null });
    const { data, error } = await client.auth.refreshSession({ refresh_token: refreshToken });
    if (error || !data.session || !data.user) return json(res, 200, { user: null });
    setSessionCookies(res, data.session);
    return json(res, 200, { user: { id: data.user.id, email: data.user.email } });
  } catch (error) { return json(res, 503, { error: error.message || 'Session check unavailable.' }); }
}
