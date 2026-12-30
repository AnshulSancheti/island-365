// The private link holds one random secret. From it we derive a login token and a key for your lines.
// The secret itself never leaves the browser.
const enc = new TextEncoder(), dec = new TextDecoder();
export const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
export const fresh = () => b64(crypto.getRandomValues(new Uint8Array(16)));
export const valid = s => /^[\w-]{22}$/.test(s || '');
export async function unlock(secret) {
  const base = await crypto.subtle.importKey('raw', un64(secret), 'HKDF', false, ['deriveBits', 'deriveKey']);
  const how = info => ({ name: 'HKDF', hash: 'SHA-256', salt: enc.encode('island-365'), info: enc.encode(info) });
  const token = b64(await crypto.subtle.deriveBits(how('auth'), base, 256));
  const key = await crypto.subtle.deriveKey(how('lines'), base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  return {
    secret, token,
    async seal(text) { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(text))), o = new Uint8Array(12 + c.length); o.set(iv); o.set(c, 12); return b64(o); },
    async open(s) { try { const b = un64(s); return dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12))); } catch { return ''; } },
  };
}
