import { RECOGNIZE_MODELS, AVATAR_MODELS, DEFAULT_RECOGNIZE_MODEL, DEFAULT_AVATAR_MODEL } from './config.js';
import { GuardError, validateProduceText } from './guards.js';
import { normalizeRegions } from './intake.js';
import { findScenario } from './scenarios.js';

// Request/response shapes verified against the official public docs
// 28 Dec 2026 (app.theneo.io/sign-speak/sign-speak-api, legacy REST):
// POST /recognize-sign {payload, request_class, model,
// single_recognition_mode, hint} -> 200 {feedback_id, prediction:[regions]}
// or 202 {batch_id}; poll GET /recognize-sign/{id}.
// POST /produce-sign {english, model, request_class} -> 200 mp4 bytes or
// 202 {batch_id}; poll GET /produce-sign/{id}. Header X-api-key.
// NOTE: docs also describe a newer /v1 API (docs.sign-speak.com) whose
// keys differ from legacy keys; which key type the portal issued must be
// confirmed with the first live call before claiming live integration.

export const API_BASE = 'https://api.sign-speak.com';

export function buildRecognizeRequest({ base64, apiKey, model = DEFAULT_RECOGNIZE_MODEL,
  requestClass = 'BLOCKING', singleRecognitionMode = true, hint } = {}) {
  if (!base64 || typeof base64 !== 'string')
    throw new GuardError('no_payload', 'Video payload (base64) is required; the REST API does not accept links.');
  if (!RECOGNIZE_MODELS.includes(model))
    throw new GuardError('bad_model', `Unknown recognize model: ${model}`);
  if (!['BLOCKING', 'BATCH'].includes(requestClass))
    throw new GuardError('bad_request_class', `request_class must be BLOCKING or BATCH, got ${requestClass}`);
  const body = { payload: base64, request_class: requestClass, model,
    single_recognition_mode: Boolean(singleRecognitionMode) };
  if (hint) body.hint = String(hint);
  return { url: `${API_BASE}/recognize-sign`, method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(apiKey ? { 'X-api-key': apiKey } : {}) }, body };
}

export function buildProduceRequest({ english, apiKey, model = DEFAULT_AVATAR_MODEL,
  requestClass = 'BLOCKING' } = {}) {
  const text = validateProduceText(english);
  if (!AVATAR_MODELS.includes(model) && !['MALE', 'FEMALE'].includes(model))
    throw new GuardError('bad_model', `Unknown avatar model: ${model}`);
  if (!['BLOCKING', 'BATCH'].includes(requestClass))
    throw new GuardError('bad_request_class', `request_class must be BLOCKING or BATCH, got ${requestClass}`);
  return { url: `${API_BASE}/produce-sign`, method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(apiKey ? { 'X-api-key': apiKey } : {}) },
    body: { english: text, model, request_class: requestClass } };
}

/** BLOCKING recognize can be downgraded to BATCH -> caller must poll. */
export function parseRecognizeResponse(json) {
  if (Array.isArray(json))
    return { status: 'done', sentences: normalizeRegions(json), feedbackId: null };
  if (json && typeof json === 'object') {
    const regions = Array.isArray(json.prediction) ? json.prediction
      : json.regions ?? json.results ?? json.predictions;
    if (Array.isArray(regions))
      return { status: 'done', sentences: normalizeRegions(regions), feedbackId: json.feedback_id ?? null };
    const requestId = json.request_id ?? json.batch_id ?? json.id;
    if (requestId) return { status: 'pending', requestId, sentences: [] };
  }
  throw new GuardError('bad_response', 'Unrecognized recognize-sign response shape; verify against live API.');
}

export function parseProduceResponse(json) {
  if (json && typeof json === 'object') {
    const batchId = json.batch_id ?? json.request_id;
    if (batchId) return { status: 'pending', requestId: batchId };
    if (json.video_url || json.url) return { status: 'done', videoUrl: json.video_url ?? json.url };
  }
  // BLOCKING produce returns raw mp4 bytes; the fetch layer handles that
  // before JSON parsing. Anything else here is a shape to verify live.
  throw new GuardError('bad_response', 'Unrecognized produce-sign response shape; verify against live API.');
}

export function describeHttpError(status) {
  if (status === 401 || status === 403) return 'API key rejected (401/403). Check key type and portal status; do not retry blindly.';
  if (status === 429) return 'Rate limited or credit exhausted (429). Stop live calls; cached examples still work.';
  if (status >= 500) return `Sign-Speak server error (${status}). Wait and retry once; keep the cached demo available.`;
  return `Unexpected API response (${status}). Log the body and verify against the docs before retrying.`;
}

/** Mock adapter: full UI flow with zero credit, clearly labelled. */
export class MockAdapter {
  constructor() { this.kind = 'mock'; }
  async recognize({ scenarioId } = {}) {
    const scenario = findScenario(scenarioId);
    if (!scenario) throw new GuardError('unknown_scenario',
      'Mock mode only recognizes the built-in example scenarios. Live upload unlocks when the API opens.');
    return { status: 'done', source: 'mock', scenarioId,
      sentences: normalizeRegions(scenario.regions), feedbackId: null };
  }
  async produce({ english, model = DEFAULT_AVATAR_MODEL } = {}) {
    const text = validateProduceText(english);
    return { status: 'done', source: 'mock', placeholder: true, avatarModel: model,
      caption: text,
      note: 'Mock placeholder — the signed avatar video comes from produce-sign once the API opens.' };
  }
}

/**
 * Live adapter. Refuses to run without an explicitly supplied key (never
 * read from chat/files here) and an injected fetch, so tests and the mock
 * UI can never spend credit by accident. 202 batch downgrades are polled
 * via the documented GET /recognize-sign/{id} and GET /produce-sign/{id};
 * a timeout never resubmits (that would spend credit twice).
 */
export class SignSpeakAdapter {
  constructor({ apiKey, fetchImpl, sleep = ms => new Promise(r => setTimeout(r, ms)) } = {}) {
    if (!apiKey) throw new GuardError('no_api_key',
      'No API key supplied. Set SIGN_SPEAK_API_KEY in the server env (secure flow only); use MockAdapter until then.');
    if (typeof fetchImpl !== 'function')
      throw new GuardError('no_fetch', 'Inject a fetch implementation.');
    this.kind = 'live'; this.apiKey = apiKey; this.fetchImpl = fetchImpl; this.sleep = sleep;
  }
  async #send(req) {
    const res = await this.fetchImpl(req.url, { method: req.method, headers: req.headers,
      body: req.body === undefined ? undefined : JSON.stringify(req.body) });
    if (!res.ok && res.status !== 202)
      throw new GuardError(`http_${res.status}`, describeHttpError(res.status));
    return res;
  }
  async #poll(kind, requestId, { maxPolls = 20, pollDelayMs = 3000 } = {}) {
    for (let i = 0; i < maxPolls; i++) {
      await this.sleep(pollDelayMs);
      const res = await this.#send({ url: `${API_BASE}/${kind}/${encodeURIComponent(requestId)}`,
        method: 'GET', headers: { 'X-api-key': this.apiKey } });
      if (res.status !== 202) return res;
    }
    throw new GuardError('pending_timeout',
      `Request ${requestId} still pending after ${maxPolls} polls. Stop; do not resubmit (that would spend credit again).`);
  }
  async recognize(opts = {}, pollOpts = {}) {
    let res = await this.#send(buildRecognizeRequest({ ...opts, apiKey: this.apiKey }));
    if (res.status === 202) {
      const { batch_id: batchId, request_id: requestId } = await res.json();
      res = await this.#poll('recognize-sign', batchId ?? requestId, pollOpts);
    }
    return { source: 'live', ...parseRecognizeResponse(await res.json()) };
  }
  async produce(opts = {}, pollOpts = {}) {
    const req = buildProduceRequest({ ...opts, apiKey: this.apiKey });
    let res = await this.#send(req);
    if (res.status === 202) {
      const { batch_id: batchId, request_id: requestId } = await res.json();
      res = await this.#poll('produce-sign', batchId ?? requestId, pollOpts);
    }
    const type = res.headers?.get?.('content-type') ?? '';
    if (type.includes('video') || type.includes('octet-stream'))
      return { status: 'done', source: 'live', videoBlob: await res.blob(), caption: req.body.english };
    return { source: 'live', caption: req.body.english, ...parseProduceResponse(await res.json()) };
  }
}

/** Build the live adapter from server env only. Key never logged/echoed. */
export function createLiveAdapterFromEnv(env = process.env, fetchImpl = globalThis.fetch) {
  const apiKey = env?.SIGN_SPEAK_API_KEY;
  if (!apiKey) throw new GuardError('no_api_key',
    'SIGN_SPEAK_API_KEY is not set in the server env. Refusing live mode keyless.');
  return new SignSpeakAdapter({ apiKey, fetchImpl });
}
