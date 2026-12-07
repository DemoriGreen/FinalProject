import { createClient } from '@supabase/supabase-js';

export function supabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error('Authentication is not configured. Add SUPABASE_URL and SUPABASE_ANON_KEY in the deployment environment.');
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
}

export function cookies(req) {
  return Object.fromEntries((req.headers.cookie || '').split(';').map(part => {
    const index = part.indexOf('=');
    return index < 0 ? ['', ''] : [part.slice(0, index).trim(), decodeURIComponent(part.slice(index + 1).trim())];
  }).filter(([key]) => key));
}

export function setSessionCookies(res, session) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  const base = `; HttpOnly; SameSite=Lax; Path=/; Max-Age=${60 * 60 * 24 * 7}${secure}`;
  res.setHeader('Set-Cookie', [
    `sb-access-token=${encodeURIComponent(session.access_token)}${base}`,
    `sb-refresh-token=${encodeURIComponent(session.refresh_token)}${base}`
  ]);
}

export function clearSessionCookies(res) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', [
    `sb-access-token=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${secure}`,
    `sb-refresh-token=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${secure}`
  ]);
}

export function json(res, status, data) {
  res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

export function enforceSameOrigin(req, res) {
  const origin = req.headers.origin;
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const expected = process.env.APP_ORIGIN || `${req.headers['x-forwarded-proto'] || 'https'}://${host}`;
  try {
    if (!origin || new URL(origin).origin !== new URL(expected).origin) {
      json(res, 403, { error: 'Request origin not allowed.' });
      return false;
    }
    return true;
  } catch {
    json(res, 403, { error: 'Request origin not allowed.' });
    return false;
  }
}

export function methodNotAllowed(res, method) {
  res.setHeader('Allow', method);
  json(res, 405, { error: 'Method not allowed.' });
}
