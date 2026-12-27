import { DISCLAIMER } from './config.js';
import { GuardError } from './guards.js';

// Sign-Speak returns confidence as log-e; exp() maps it to 0..1 (docs).
// Values already in (0,1] pass through; anything else clamps safely.
export function confidence01(raw) {
  if (!Number.isFinite(raw)) return null;
  const v = raw <= 0 ? Math.exp(raw) : raw;
  return Math.min(1, Math.max(0, v));
}

/** Normalize recognize-sign regions into display sentences. */
export function normalizeRegions(regions) {
  if (!Array.isArray(regions)) throw new GuardError('bad_response', 'Recognition result is not a list.');
  return regions
    .map(r => ({
      text: String(r?.prediction ?? r?.text ?? '').replace(/\s+/g, ' ').trim(),
      startSeconds: Number.isFinite(r?.timestamp_start_sec) ? r.timestamp_start_sec
        : Number.isFinite(r?.start_time) ? r.start_time
        : Number.isFinite(r?.start) ? r.start : null,
      endSeconds: Number.isFinite(r?.timestamp_end_sec) ? r.timestamp_end_sec
        : Number.isFinite(r?.end_time) ? r.end_time
        : Number.isFinite(r?.end) ? r.end : null,
      confidence: confidence01(r?.confidence),
    }))
    .filter(s => s.text.length > 0)
    .sort((a, b) => (a.startSeconds ?? 0) - (b.startSeconds ?? 0));
}

export const QUICK_CHIPS = Object.freeze({
  painScale: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
  commonAllergies: Object.freeze(['penicillin', 'sulfa drugs', 'aspirin', 'peanuts', 'none known']),
});

function cleanList(list) {
  if (!Array.isArray(list)) return [];
  return [...new Set(list.map(x => String(x).trim()).filter(Boolean))];
}

/** Printable/copyable intake summary from confirmed transcript + chips. */
export function buildIntakeSummary({ sentences = [], pain = null, allergies = [], medications = [], confirmed = false } = {}) {
  if (pain !== null && (!Number.isInteger(pain) || pain < 1 || pain > 10))
    throw new GuardError('bad_pain', 'Pain scale must be a whole number from 1 to 10.');
  const lines = ['SignQueue — visit summary', ''];
  lines.push('Visitor said (ASL → text):');
  if (sentences.length === 0) lines.push('- (nothing recognized yet)');
  for (const s of sentences) {
    const conf = s.confidence === null || s.confidence === undefined
      ? '' : `  [confidence ${Math.round(s.confidence * 100)}%]`;
    lines.push(`- ${s.text}${conf}`);
  }
  lines.push('');
  lines.push(`Pain (1–10): ${pain ?? 'not stated'}`);
  lines.push(`Allergies: ${cleanList(allergies).join(', ') || 'not stated'}`);
  lines.push(`Current medication: ${cleanList(medications).join(', ') || 'not stated'}`);
  lines.push(`Transcript confirmed by visitor: ${confirmed ? 'yes' : 'no — please confirm before acting'}`);
  lines.push('', DISCLAIMER);
  return lines.join('\n');
}
