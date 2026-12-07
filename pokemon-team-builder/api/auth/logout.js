import { supabase, cookies, clearSessionCookies, json, enforceSameOrigin, methodNotAllowed } from '../../server/auth.js';
export default async function handler(req, res) {
  if (req.method !== 'POST') return methodNotAllowed(res, 'POST');
  if (!enforceSameOrigin(req, res)) return;
  try {
    const jar = cookies(req);
    const accessToken = jar['sb-access-token'];
    const refreshToken = jar['sb-refresh-token'];
    if (accessToken && refreshToken) {
      const client = supabase();
      await client.auth.setSession({ access_token: accessToken, refresh_token: refreshToken });
      await client.auth.signOut({ scope: 'local' });
    }
  } catch {
    // Always clear the browser session, even if the remote session already expired.
  }
  clearSessionCookies(res);
  return json(res, 200, { success: true });
}
