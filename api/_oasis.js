const { OASISClient } = require('@oasisomniverse/web4-api');
const cfg = require('../config/leela');

//const OASIS_API = process.env.OASIS_API_URL || 'https://api.oasisweb4.one';
// Only the production deployment has a default. Anywhere else must set OASIS_API_URL, so it never reaches live.
const OASIS_API = process.env.OASIS_API_URL || (process.env.VERCEL_ENV === 'production' ? cfg.web4ApiUrl : '');

function getBearerToken(req) {
  const header = req.headers['authorization'] || req.headers['Authorization'];
  if (!header || !header.startsWith('Bearer ')) return null;
  return header.slice('Bearer '.length);
}

/** New OASISClient per request - serverless functions are stateless, so there's no session to persist between calls. */
function createClient(token) {
  // The SDK would use the live address for an empty one.
  if (!OASIS_API) throw new Error('Set OASIS_API_URL to the WEB4 address for this deployment.');
  const client = new OASISClient({ baseUrl: OASIS_API, persistSession: false });
  if (token) client.setToken(token);
  return client;
}

module.exports = { OASIS_API, getBearerToken, createClient };
