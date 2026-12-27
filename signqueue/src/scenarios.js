// Cached example scenarios. In the live build these are produced once by
// produce-sign (avatar) and recognized once by recognize-sign, then cached
// and honestly labelled "saved example from a real API call" so judges can
// try the full flow at zero credit. Until the API opens (16 Dec 20:00 WIB)
// the sentences below are mock data and the UI says so.
export const SCENARIOS = Object.freeze([
  {
    id: 'pharmacy-refill',
    title: 'Pharmacy refill',
    source: 'mock',
    regions: [
      { prediction: 'Hello, I need a refill of my blood pressure medicine.', start_time: 0.2, end_time: 3.8, confidence: -0.08 },
      { prediction: 'I take one tablet every morning.', start_time: 4.1, end_time: 6.5, confidence: -0.15 },
    ],
  },
  {
    id: 'clinic-pain',
    title: 'Clinic visit — pain',
    source: 'mock',
    regions: [
      { prediction: 'My stomach hurts since yesterday.', start_time: 0.1, end_time: 3.0, confidence: -0.21 },
      { prediction: 'The pain is about seven out of ten.', start_time: 3.4, end_time: 6.2, confidence: -0.12 },
    ],
  },
  {
    id: 'allergy-check',
    title: 'Allergy check',
    source: 'mock',
    regions: [
      { prediction: 'I am allergic to penicillin.', start_time: 0.2, end_time: 2.9, confidence: -0.05 },
      { prediction: 'Please write that on my record.', start_time: 3.2, end_time: 5.6, confidence: -0.3 },
    ],
  },
]);

export function findScenario(id) {
  return SCENARIOS.find(s => s.id === id) ?? null;
}
