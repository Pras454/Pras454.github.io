// Central limits. Values come from the 14 Dec 2026 research note
// (~/workspace/manajer/riset-iris-20261214-0635.md): short counter clips,
// 100 free API minutes that must survive until judging ends 5 Jan 2027.
export const LIMITS = Object.freeze({
  maxVideoSeconds: 30,
  maxVideoBytes: 10 * 1024 * 1024,
  maxProduceChars: 200,
  cooldownMs: 15_000,
  acceptedVideoTypes: Object.freeze(['video/mp4', 'video/webm', 'video/quicktime']),
});

// Credit budget (minutes), written plan in CREDIT-BUDGET.md (QA 15 Dec):
// build/test total <= 50 (integration 25 + demo 15 + buffer 10), judge
// reserve 50 (>= the 30-minute floor) is never spent on development.
export const CREDIT_BUDGET = Object.freeze({
  total: 100,
  buckets: Object.freeze({
    integration: 25, // live integration tests from 16 Dec
    demo: 15,        // cached scenarios + demo video production
    judgeReserve: 50,
    buffer: 10,
  }),
});

export const RECOGNIZE_MODELS = Object.freeze([
  'iris.5.glimpse', 'iris.5.glance', 'iris.5.view', 'iris.5.gaze',
]);
export const AVATAR_MODELS = Object.freeze(['v2_subj1', 'v2_subj2', 'v2_subj3']);
export const DEFAULT_RECOGNIZE_MODEL = 'iris.5.glance'; // speed/accuracy compromise; verify 16 Dec
export const DEFAULT_AVATAR_MODEL = 'v2_subj1';

export const DISCLAIMER =
  'SignQueue assists counter communication. It is not a substitute for a ' +
  'certified sign-language interpreter for medical or legal decisions.';

// Public-demo rate limit, enforced server-side per IP (src/proxy.js) so one
// visitor cannot drain the 100 free minutes during judging 1-5 Jan 2027.
export const DEMO_RATE_LIMIT = Object.freeze({
  perIpMax: 6,            // live calls per IP per window
  windowMs: 10 * 60_000,  // 10 minutes
  globalMax: 60,          // all IPs per window
  maxBodyBytes: 14 * 1024 * 1024, // base64 video cap at the proxy door
});

// Server-side per-call credit estimate (minutes). NEVER taken from the
// client: a client-supplied estimate could be shrunk to ~0 to drain the
// 100 free minutes unrecorded. Replace with the real per-call cost once
// the portal defines it on 16 Dec 2026 (see CREDIT-BUDGET.md).
export const LIVE_COST_ESTIMATE = Object.freeze({
  recognize: 0.5,
  produce: 0.25,
});
