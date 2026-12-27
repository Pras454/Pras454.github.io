// Browser-side client for this server's own /api (QA D2 + frontend wiring,
// 15 Dec 2026). The page NEVER talks to Sign-Speak directly and never holds
// a key: it calls same-origin /api/mode, /api/recognize, /api/produce and
// the server (src/proxy.js) decides mock vs live from its own env.
//
// Honest labelling rule: the mode shown to the visitor always comes from a
// server response (mode field), refreshed on every call — never hardcoded
// in the page and never guessed. If the server cannot be reached or its
// mode is not exactly 'mock'/'live', the mode is 'unknown' and nothing may
// be presented as a live result. There is deliberately NO silent fallback
// to a local mock adapter: a stale "mock" (or "live") label is worse than
// an honest "unknown".
import { GuardError } from './guards.js';

export const SERVER_MODES = Object.freeze(['mock', 'live']);

/** Anything that is not exactly 'mock' or 'live' is 'unknown'. */
export function normalizeServerMode(value) {
  return SERVER_MODES.includes(value) ? value : 'unknown';
}

/**
 * Visitor-facing label for a server mode. 'checking' is the pre-fetch
 * state; it must not claim mock or live either.
 */
export function describeServerMode(mode) {
  switch (mode) {
    case 'mock':
      return { mode, label: 'Mock mode',
        banner: 'MOCK MODE — example data only. The server reports mock mode: ' +
          'no live Sign-Speak call is made and no credit is used. ' +
          'No video is uploaded or stored.' };
    case 'live':
      return { mode, label: 'Live mode',
        banner: 'LIVE MODE — the server reports live Sign-Speak mode. ' +
          'A signing video you choose is sent to this server for recognition, ' +
          'and staff sentences are sent for signed-avatar production. ' +
          'Always check the transcript before confirming it.' };
    case 'checking':
      return { mode, label: 'Checking server mode',
        banner: 'Checking server mode… do not treat anything here as a live ' +
          'result until the server mode is confirmed.' };
    default:
      return { mode: 'unknown', label: 'Mode unknown',
        banner: 'MODE UNKNOWN — this page could not confirm the server mode, ' +
          'so nothing here should be treated as a live result. ' +
          'Reload when the SignQueue server is reachable.' };
  }
}

// Only these fields may leave the browser. Anything else a caller passes
// (credentials, client-set credit costs, stray fields) is dropped here;
// the server independently refuses such fields if they ever arrive.
const RECOGNIZE_FIELDS = Object.freeze(['scenarioId', 'base64', 'model', 'hint', 'video']);
const PRODUCE_FIELDS = Object.freeze(['english', 'model']);

const pick = (obj, fields) => Object.fromEntries(
  fields.filter(f => obj?.[f] !== undefined).map(f => [f, obj[f]]));

export function createApiClient({ fetchImpl = globalThis.fetch, baseUrl = '' } = {}) {
  if (typeof fetchImpl !== 'function')
    throw new GuardError('no_fetch', 'createApiClient needs a fetch implementation.');

  async function request(path, { method = 'GET', body } = {}) {
    let res;
    try {
      res = await fetchImpl(`${baseUrl}${path}`, {
        method,
        headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
    } catch {
      const e = new GuardError('server_unreachable',
        'Could not reach the SignQueue server. Nothing was sent.');
      e.mode = 'unknown';
      throw e;
    }
    let data = null;
    try { data = await res.json(); } catch { /* handled below as bad response */ }
    const mode = normalizeServerMode(data?.mode);
    if (!res.ok || data?.ok !== true) {
      const e = new GuardError(data?.error ?? `http_${res.status}`,
        data?.message ?? `SignQueue server error (${res.status}).`);
      e.status = res.status;
      e.mode = mode; // label can still follow the server even on an error
      throw e;
    }
    if (mode === 'unknown') {
      // A success without a trustworthy mode must not be labelled mock/live.
      const e = new GuardError('mode_unknown',
        'The server response did not state a valid mode; refusing to label this result.');
      e.mode = 'unknown';
      throw e;
    }
    // A live-sourced result from a mock server is a contradiction; refuse
    // rather than mislabel. (Mock/cached sources under a live server are
    // labelled by their own source field, so they stay honest.)
    if (mode === 'mock' && data.source === 'live') {
      const e = new GuardError('mode_mismatch',
        'Server reported mock mode but a live result; refusing to label this result.');
      e.mode = mode;
      throw e;
    }
    return { ...data, mode };
  }

  return Object.freeze({
    /** Ask the server which mode it is in. Costs no credit, either mode. */
    getMode: () => request('/api/mode'),
    recognize: (payload = {}) =>
      request('/api/recognize', { method: 'POST', body: pick(payload, RECOGNIZE_FIELDS) }),
    produce: (payload = {}) =>
      request('/api/produce', { method: 'POST', body: pick(payload, PRODUCE_FIELDS) }),
  });
}
