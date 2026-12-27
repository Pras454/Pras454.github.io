// Scenario-cache honesty gate. A scenario may be labelled a saved real
// API example only with provenance (when produced, which models, source
// sentence). Mock data must stay labelled mock — never upgraded by hand.
import { GuardError } from './guards.js';

export function validateScenario(s) {
  if (!s || typeof s !== 'object' || !s.id || !s.title)
    throw new GuardError('bad_scenario', 'Scenario needs id and title.');
  if (!Array.isArray(s.regions) || s.regions.length === 0)
    throw new GuardError('bad_scenario', `Scenario ${s.id} has no transcript regions.`);
  if (s.source === 'mock') return { ...s, label: 'Mock example — not a real API result' };
  if (s.source === 'cached-real') {
    const p = s.provenance ?? {};
    for (const field of ['producedAt', 'produceModel', 'recognizeModel', 'sourceSentence'])
      if (!p[field]) throw new GuardError('bad_scenario',
        `Cached-real scenario ${s.id} is missing provenance.${field}; refusing the "real API" label.`);
    if (!s.videoUrl) throw new GuardError('bad_scenario',
      `Cached-real scenario ${s.id} has no cached avatar videoUrl.`);
    return { ...s, label: 'Saved example from a real API call' };
  }
  throw new GuardError('bad_scenario', `Scenario ${s.id} has unknown source: ${s.source}`);
}

export function validateScenarioSet(list) {
  if (!Array.isArray(list) || list.length === 0)
    throw new GuardError('bad_scenario', 'Scenario set is empty.');
  const seen = new Set();
  return list.map(s => {
    const v = validateScenario(s);
    if (seen.has(v.id)) throw new GuardError('bad_scenario', `Duplicate scenario id: ${v.id}`);
    seen.add(v.id);
    return v;
  });
}
