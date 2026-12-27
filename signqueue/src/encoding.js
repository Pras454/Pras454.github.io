// Chunked bytes -> base64 for the recognize-sign `payload` field.
// Chunking avoids call-stack limits of String.fromCharCode(...bytes)
// on multi-MB video. Pure/offline: works in browser and Node >= 18.
import { GuardError } from './guards.js';

export function bytesToBase64(bytes) {
  if (!(bytes instanceof Uint8Array) || bytes.length === 0)
    throw new GuardError('no_payload', 'Video payload is empty.');
  let binary = '';
  const CHUNK = 0x8000;
  for (let i = 0; i < bytes.length; i += CHUNK)
    binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
  return btoa(binary);
}

/** Strip a data: URL prefix if present; validate base64 alphabet/padding. */
export function normalizeBase64Payload(input) {
  let s = String(input ?? '').trim();
  const comma = s.startsWith('data:') ? s.indexOf(',') : -1;
  if (comma >= 0) s = s.slice(comma + 1);
  s = s.replace(/\s+/g, '');
  if (!s || s.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(s))
    throw new GuardError('bad_payload', 'Video payload is not valid base64.');
  return s;
}
