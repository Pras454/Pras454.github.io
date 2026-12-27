// Ready-made counter phrases for staff mode. Short, plain English signs
// better and keeps produce-sign calls (and credit) small.
export const COUNTER_PHRASES = Object.freeze([
  { id: 'greet', category: 'greeting', text: 'Hello, how can I help you today?' },
  { id: 'wait', category: 'greeting', text: 'Please wait a moment. I will check for you.' },
  { id: 'name', category: 'intake', text: 'Please show me your ID card.' },
  { id: 'pain-where', category: 'intake', text: 'Where does it hurt?' },
  { id: 'pain-scale', category: 'intake', text: 'On a scale of one to ten, how bad is the pain?' },
  { id: 'allergy', category: 'intake', text: 'Are you allergic to any medicine?' },
  { id: 'meds-now', category: 'intake', text: 'What medicine do you take now?' },
  { id: 'prescription', category: 'pharmacy', text: 'Do you have a prescription from a doctor?' },
  { id: 'dosage', category: 'pharmacy', text: 'Take one tablet after food, two times a day.' },
  { id: 'ready', category: 'pharmacy', text: 'Your medicine is ready. Please check the label.' },
  { id: 'pay', category: 'payment', text: 'Please pay at the cashier.' },
  { id: 'interpreter', category: 'safety', text: 'For important medical decisions, we can call a certified interpreter.' },
  { id: 'repeat', category: 'safety', text: 'I did not understand. Please sign again, slowly.' },
  { id: 'thanks', category: 'greeting', text: 'Thank you. Take care and get well soon.' },
]);

export function findPhrase(id) {
  return COUNTER_PHRASES.find(p => p.id === id) ?? null;
}
export function phrasesByCategory(category) {
  return COUNTER_PHRASES.filter(p => p.category === category);
}
