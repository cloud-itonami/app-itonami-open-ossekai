/**
 * Consent for a jocho assessment (ADR-0018 Tier-3): it has to come from the
 * person being assessed.
 *
 *   - consentDid is the subject's own DID, or
 *   - the subject signed a receipt naming the DID that may consent for them.
 *
 * A receipt covers one assessment and its exact recipients, for a limited time.
 * It is an Ed25519 signature by the subject's did:key. Without a receipt the
 * DIDs are only typed in: they show whose consent is claimed, not that it was given.
 */

export const CONSENT_SCHEMA = "itonami.open-ossekai.consent.v1";
const DID = /^did:[a-z0-9]+:[A-Za-z0-9._:%-]+$/;
const BASE58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;

export interface ConsentReceipt {
  assessmentId: string;
  subjectDid: string;
  consentDid: string;
  recipients: string[];
  issuedAt: string;
  expiresAt: string;
  /** base64url Ed25519 signature over consentSigningText. */
  sig: string;
}

export interface ConsentRequest {
  assessmentId: string;
  subjectDid: string;
  consentDid: string;
  recipients?: string[];
  consentReceipt?: ConsentReceipt;
}

/** What the subject signs. */
export function consentSigningText(r: Omit<ConsentReceipt, "sig">): string {
  return JSON.stringify([CONSENT_SCHEMA, r.assessmentId, r.subjectDid, r.consentDid, [...r.recipients].sort(), r.issuedAt, r.expiresAt]);
}

function keyOfDid(did: string): Uint8Array<ArrayBuffer> | null {
  if (!did.startsWith("did:key:z")) return null;
  const bytes: number[] = [];
  for (const ch of did.slice("did:key:z".length)) {
    let carry = BASE58.indexOf(ch);
    if (carry < 0) return null;
    for (let i = 0; i < bytes.length; i++) {
      carry += bytes[i] * 58;
      bytes[i] = carry & 255;
      carry >>= 8;
    }
    for (; carry > 0; carry >>= 8) bytes.push(carry & 255);
  }
  bytes.reverse();
  // multicodec ed25519-pub
  return bytes.length === 34 && bytes[0] === 0xed && bytes[1] === 0x01 ? Uint8Array.from(bytes.slice(2)) : null;
}

async function signedBySubject(r: ConsentReceipt): Promise<boolean> {
  const key = keyOfDid(r.subjectDid);
  if (!key || !/^[A-Za-z0-9_-]{86}$/.test(r.sig)) return false;
  try {
    const sig = Uint8Array.from(atob(r.sig.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
    const publicKey = await crypto.subtle.importKey("raw", key, { name: "Ed25519" }, false, ["verify"]);
    return await crypto.subtle.verify({ name: "Ed25519" }, publicKey, sig, new TextEncoder().encode(consentSigningText(r)));
  } catch {
    return false;
  }
}

/** Why the assessment may not be recorded, or null when the subject consented. */
export async function consentProblem(q: ConsentRequest, now: number = Date.now()): Promise<string | null> {
  if (!DID.test(q.subjectDid) || !DID.test(q.consentDid)) return "invalidDid";
  const r = q.consentReceipt;
  if (r === undefined || r === null) return q.consentDid === q.subjectDid ? null : "consentNotFromSubject";
  if (typeof r !== "object" || !Array.isArray(r.recipients) || typeof r.sig !== "string") return "consentReceiptMalformed";
  if (r.assessmentId !== q.assessmentId || r.subjectDid !== q.subjectDid || r.consentDid !== q.consentDid) return "consentReceiptMismatch";
  if (JSON.stringify([...r.recipients].sort()) !== JSON.stringify([...(q.recipients ?? [])].sort())) return "consentReceiptMismatch";
  if (!ISO.test(String(r.issuedAt)) || !ISO.test(String(r.expiresAt))) return "consentReceiptMalformed";
  // Written so that an impossible date (NaN) is refused too.
  if (!(Date.parse(r.issuedAt) <= now && now < Date.parse(r.expiresAt))) return "consentReceiptNotValidNow";
  return (await signedBySubject(r)) ? null : "consentReceiptBadSignature";
}
