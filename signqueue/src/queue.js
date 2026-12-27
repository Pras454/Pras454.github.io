// SignQueue core: the differentiator over a plain ASL transcript wrapper
// (QA 15 Dec 2026). A confirmed transcript becomes a numbered, categorized
// service ticket with a visible queue status; staff replies attach to the
// ticket as large clear text; an emergency ticket needs one tap and no
// transcript. Pure/in-memory so it is fully testable offline with the mock
// adapter — no API key, no network. Tickets hold text only, never video.
import { GuardError } from './guards.js';

export const TICKET_CATEGORIES = Object.freeze([
  'general', 'pharmacy', 'clinic', 'documents', 'payment', 'emergency',
]);
export const TICKET_STATUSES = Object.freeze([
  'waiting', 'called', 'in-service', 'done', 'cancelled',
]);
// Lifecycle; done/cancelled are terminal. Exported so the staff UI offers
// exactly the transitions setStatus() will accept — no more, no fewer
// (QA D2: the lifecycle must be operable from the UI, not only in core).
export const NEXT_STATUSES = Object.freeze({
  waiting: Object.freeze(['called', 'cancelled']),
  called: Object.freeze(['in-service', 'waiting', 'cancelled']),
  'in-service': Object.freeze(['done', 'cancelled']),
  done: Object.freeze([]),
  cancelled: Object.freeze([]),
});
const NEXT = NEXT_STATUSES;

// Staff-facing button labels per target status.
const STAFF_ACTION_LABELS = Object.freeze({
  called: 'Call visitor',
  'in-service': 'Start service',
  waiting: 'Back to waiting',
  done: 'Mark done',
  cancelled: 'Cancel ticket',
});

/**
 * Actions staff may take on a ticket in `status`, in lifecycle order:
 * [{status, label}]. Terminal/unknown statuses yield [].
 * waiting -> called -> in-service -> done, with cancelled reachable from
 * every non-terminal status and called -> waiting for a no-show requeue.
 */
export function staffActionsFor(status) {
  return (NEXT_STATUSES[status] ?? []).map(next => ({
    status: next, label: STAFF_ACTION_LABELS[next],
  }));
}

const clean = (v, max = 1000) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

export class SignQueue {
  #seq = 0;
  #tickets = new Map();
  constructor({ now = () => Date.now(), prefix = 'SQ' } = {}) {
    this.now = now; this.prefix = prefix;
  }

  /**
   * Create a ticket ONLY from a transcript the visitor confirmed/corrected.
   * Recognition errors must be caught by the signer before staff act on them.
   */
  // source defaults to 'manual': a ticket with no recognition result behind
  // it must never be labelled mock or live by default. Callers pass the
  // server-reported source ('mock' | 'live' | 'cached-real') explicitly.
  createTicket({ category = 'general', transcript, confirmed = false, source = 'manual' } = {}) {
    if (!TICKET_CATEGORIES.includes(category))
      throw new GuardError('bad_category', `Unknown category: ${category}`);
    const text = clean(transcript);
    if (!text) throw new GuardError('ticket_empty', 'Nothing to put on the ticket yet.');
    if (confirmed !== true)
      throw new GuardError('ticket_unconfirmed',
        'Please read the transcript, fix any mistakes, and confirm it before sending.');
    return this.#add({ category, transcript: text, source, priority: category === 'emergency' });
  }

  /** One-tap emergency: no transcript, no confirmation step, jumps the queue.
   *  Source is 'manual' — no recognition (mock or live) produced it. */
  createEmergencyTicket({ source = 'manual' } = {}) {
    return this.#add({
      category: 'emergency', priority: true, source,
      transcript: 'EMERGENCY — visitor needs urgent help now.',
    });
  }

  #add({ category, transcript, source, priority }) {
    const number = `${this.prefix}-${String(++this.#seq).padStart(3, '0')}`;
    const ticket = {
      number, category, transcript, source, priority: Boolean(priority),
      status: 'waiting', createdAt: new Date(this.now()).toISOString(),
      replies: [], // {at, text} staff replies shown large to the visitor
    };
    this.#tickets.set(number, ticket);
    return structuredClone(ticket);
  }

  get(number) {
    const t = this.#tickets.get(number);
    return t ? structuredClone(t) : null;
  }

  /** Waiting list: emergencies first, then oldest first. */
  waiting() {
    return [...this.#tickets.values()]
      .filter(t => t.status === 'waiting' || t.status === 'called')
      .sort((a, b) => (b.priority - a.priority) || a.number.localeCompare(b.number))
      .map(t => structuredClone(t));
  }

  /**
   * Every ticket in creation order, including in-service/done/cancelled.
   * The staff board needs this: waiting() alone would hide a ticket the
   * moment service starts, leaving no way to mark it done from the UI.
   */
  all() {
    return [...this.#tickets.values()].map(t => structuredClone(t));
  }

  /** 1-based position among waiting tickets, or null when not waiting. */
  positionOf(number) {
    const i = this.waiting().findIndex(t => t.number === number);
    return i === -1 ? null : i + 1;
  }

  setStatus(number, status) {
    const t = this.#mustGet(number);
    if (!NEXT[t.status].includes(status))
      throw new GuardError('bad_transition',
        `Ticket ${number} cannot go from ${t.status} to ${status}.`);
    t.status = status;
    return structuredClone(t);
  }

  /** Staff reply: plain text, capped, attached to the ticket. */
  addReply(number, text) {
    const t = this.#mustGet(number);
    if (t.status === 'done' || t.status === 'cancelled')
      throw new GuardError('ticket_closed', `Ticket ${number} is ${t.status}; replies are closed.`);
    const cleanText = clean(text, 500);
    if (!cleanText) throw new GuardError('reply_empty', 'Type a reply first.');
    t.replies.push({ at: new Date(this.now()).toISOString(), text: cleanText });
    return structuredClone(t);
  }

  #mustGet(number) {
    const t = this.#tickets.get(number);
    if (!t) throw new GuardError('unknown_ticket', `No ticket ${number}.`);
    return t;
  }

  /** Downloadable visitor history (text). Honest source label per ticket. */
  exportHistory() {
    const lines = ['SignQueue — my visit history', ''];
    if (this.#tickets.size === 0) lines.push('(no tickets yet)');
    for (const t of this.#tickets.values()) {
      lines.push(`Ticket ${t.number} · ${t.category} · ${t.status} · ${t.createdAt}`);
      lines.push(`Source: ${t.source === 'mock' ? 'mock example — not a real API result'
        : t.source === 'cached-real' ? 'saved example from a real API call'
        : t.source === 'live' ? 'live API call'
        : t.source === 'manual' ? 'typed/confirmed on this device — no recognition result'
        : 'unknown source'}`);
      lines.push(`You said: ${t.transcript}`);
      for (const r of t.replies) lines.push(`Staff replied: ${r.text}`);
      lines.push('');
    }
    lines.push('No video is stored by SignQueue. This history is text only.');
    return lines.join('\n');
  }
}
