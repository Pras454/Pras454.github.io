import { LIMITS, CREDIT_BUDGET } from './config.js';

export class GuardError extends Error {
  constructor(code, message) { super(message); this.name = 'GuardError'; this.code = code; }
}

export function validateVideoInput({ sizeBytes, durationSeconds, mimeType } = {}) {
  if (!Number.isFinite(sizeBytes) || sizeBytes <= 0)
    throw new GuardError('video_empty', 'Video file is empty or unreadable.');
  if (sizeBytes > LIMITS.maxVideoBytes)
    throw new GuardError('video_too_large',
      `Video is ${(sizeBytes / 1048576).toFixed(1)} MB; limit is ${LIMITS.maxVideoBytes / 1048576} MB.`);
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0)
    throw new GuardError('video_no_duration', 'Could not read video duration.');
  if (durationSeconds > LIMITS.maxVideoSeconds)
    throw new GuardError('video_too_long',
      `Video is ${Math.round(durationSeconds)}s; limit is ${LIMITS.maxVideoSeconds}s. Please sign one or two sentences.`);
  if (mimeType && !LIMITS.acceptedVideoTypes.includes(mimeType))
    throw new GuardError('video_bad_type', `Unsupported video type: ${mimeType}. Use MP4 if possible.`);
  return { ok: true, sizeBytes, durationSeconds, mimeType: mimeType ?? null };
}

export function validateProduceText(text) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!clean) throw new GuardError('text_empty', 'Type a sentence first.');
  if (clean.length > LIMITS.maxProduceChars)
    throw new GuardError('text_too_long',
      `Sentence is ${clean.length} characters; limit is ${LIMITS.maxProduceChars}. Split it into shorter sentences.`);
  return clean;
}

/** Per-visitor cooldown so one person cannot drain API credit. */
export class Cooldown {
  #last = new Map();
  constructor(cooldownMs = LIMITS.cooldownMs, now = () => Date.now()) {
    this.cooldownMs = cooldownMs; this.now = now;
  }
  check(key) {
    const t = this.now(); const prev = this.#last.get(key);
    if (prev !== undefined && t - prev < this.cooldownMs)
      return { allowed: false, retryAfterMs: this.cooldownMs - (t - prev) };
    return { allowed: true, retryAfterMs: 0 };
  }
  record(key) { this.#last.set(key, this.now()); }
  tryAcquire(key) { const r = this.check(key); if (r.allowed) this.record(key); return r; }
}

/** Tracks the 100 free API minutes per bucket; refuses overspend. */
export class CreditBudget {
  #spent = new Map();
  constructor(budget = CREDIT_BUDGET) { this.budget = budget; }
  spent(bucket) { return this.#spent.get(bucket) ?? 0; }
  remaining(bucket) {
    const cap = this.budget.buckets[bucket];
    if (cap === undefined) throw new GuardError('unknown_bucket', `Unknown credit bucket: ${bucket}`);
    return cap - this.spent(bucket);
  }
  totalSpent() { return [...this.#spent.values()].reduce((a, b) => a + b, 0); }
  canSpend(bucket, minutes) {
    return Number.isFinite(minutes) && minutes > 0 &&
      minutes <= this.remaining(bucket) &&
      this.totalSpent() + minutes <= this.budget.total;
  }
  spend(bucket, minutes) {
    if (!this.canSpend(bucket, minutes))
      throw new GuardError('credit_exhausted',
        `Refusing to spend ${minutes} min from "${bucket}" (remaining ${this.remaining(bucket)} min). ` +
        'Cached examples still work; live calls stop here to protect judging.');
    this.#spent.set(bucket, this.spent(bucket) + minutes);
    return { bucket, spent: this.spent(bucket), remaining: this.remaining(bucket) };
  }
  snapshot() {
    return Object.fromEntries(Object.keys(this.budget.buckets)
      .map(b => [b, { spent: this.spent(b), remaining: this.remaining(b) }]));
  }
  /** Persist/restore spend so a server restart cannot reset the budget
   *  and silently re-spend the judge reserve. */
  toJSON() { return { spent: Object.fromEntries(this.#spent) }; }
  static fromJSON(data, budget = CREDIT_BUDGET) {
    const b = new CreditBudget(budget);
    for (const [bucket, minutes] of Object.entries(data?.spent ?? {})) {
      if (!(bucket in budget.buckets) || !Number.isFinite(minutes) || minutes < 0 ||
          minutes > budget.buckets[bucket])
        throw new GuardError('bad_ledger', `Corrupt credit ledger entry: ${bucket}=${minutes}`);
      b.#spent.set(bucket, minutes);
    }
    if (b.totalSpent() > budget.total)
      throw new GuardError('bad_ledger', 'Credit ledger exceeds the 100-minute total.');
    return b;
  }
}
