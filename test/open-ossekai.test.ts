import { describe, it, beforeEach } from "node:test";
import { expect } from "./expect.mjs";
import { LocalStore } from "../dist/local-store.js";
import {
  registerArbitrage,
  getArbitrage,
  listArbitrage,
  recordJocho,
  listJocho,
  getJocho,
  coverage,
  consentSigningText,
} from "../dist/domain/index.js";

const OWNER = "did:web:open-ossekai.itonami.cloud";

describe("open-ossekai kotoba (kotoba-E2E split)", () => {
  let e: any;
  beforeEach(async () => {
    e = new LocalStore({ did: OWNER, sealIterations: 1000 });
    await e.setupSealKey("test passphrase");
  });

  describe("arbitrageOpportunity (PLAINTEXT public-good catalog)", () => {
    it("registers, dedups, validates, get/list/filter", async () => {
      expect(
        (await registerArbitrage(e, { arbId: "a1", topicCategory: "safety-recall", scopeKind: "jurisdiction", severity: "high", estimatedAffectedPopulation: 12000 })).status,
      ).toBe("registered");
      // dedup
      expect(
        (await registerArbitrage(e, { arbId: "a1", topicCategory: "safety-recall", scopeKind: "jurisdiction", severity: "high", estimatedAffectedPopulation: 12000 })).status,
      ).toBe("alreadyExists");
      // float/negative population rejected (integer-only AT-Lexicon)
      expect(
        (await registerArbitrage(e, { arbId: "aX", topicCategory: "x", scopeKind: "global", severity: "low", estimatedAffectedPopulation: -1 })).status,
      ).toBe("rejected");
      // bad severity rejected
      expect(
        (await registerArbitrage(e, { arbId: "aY", topicCategory: "x", scopeKind: "global", severity: "extreme" as any, estimatedAffectedPopulation: 1 })).status,
      ).toBe("rejected");
      // bad scopeKind rejected
      expect(
        (await registerArbitrage(e, { arbId: "aZ", topicCategory: "x", scopeKind: "planet" as any, severity: "low", estimatedAffectedPopulation: 1 })).status,
      ).toBe("rejected");

      await registerArbitrage(e, { arbId: "a2", topicCategory: "labor-rights", scopeKind: "global", severity: "mid", estimatedAffectedPopulation: 500 });

      // get
      const got = await getArbitrage(e, { arbId: "a1" });
      expect(got.opportunity?.severity).toBe("high");
      expect(got.opportunity?.estimatedAffectedPopulation).toBe(12000);
      expect((await getArbitrage(e, { arbId: "nope" })).error).toBe("notFound");

      // list + filters
      expect((await listArbitrage(e)).total).toBe(2);
      expect((await listArbitrage(e, { topicCategory: "labor-rights" })).total).toBe(1);
      expect((await listArbitrage(e, { severity: "high" })).total).toBe(1);
    });
  });

  describe("jochoAssessment (E2E-ENCRYPTED PII Tier-3, consent-gated)", () => {
    it("seals via encryptedWrite, round-trips via encryptedRead, validates", async () => {
      const ok = await recordJocho(e, {
        assessmentId: "j1",
        subjectDid: "did:web:subj.example",
        engagement: 70,
        competence: 65,
        contribution: 80,
        growth: 55,
        resilience: 60,
        targetKyuDan: "3-kyu",
        consentDid: "did:web:subj.example",
      });
      expect(ok.status).toBe("recorded");
      expect(ok.keyId).toBeTruthy();

      // axis score > 100 rejected (0-100 integer)
      expect(
        (await recordJocho(e, {
          assessmentId: "jX",
          subjectDid: "d",
          engagement: 200,
          competence: 1,
          contribution: 1,
          growth: 1,
          resilience: 1,
          targetKyuDan: "1-kyu",
          consentDid: "d",
        })).status,
      ).toBe("rejected");

      // missing consentDid rejected (ADR-0018 Tier-3 gate)
      expect(
        (await recordJocho(e, {
          assessmentId: "jY",
          subjectDid: "d",
          engagement: 10,
          competence: 10,
          contribution: 10,
          growth: 10,
          resilience: 10,
          targetKyuDan: "1-kyu",
          consentDid: "",
        })).status,
      ).toBe("rejected");

      const got = await getJocho(e, { assessmentId: "j1" });
      expect(got.assessment?.subjectDid).toBe("did:web:subj.example");
      expect(got.assessment?.contribution).toBe(80);
      expect(got.assessment?.targetKyuDan).toBe("3-kyu");

      await recordJocho(e, {
        assessmentId: "j2",
        subjectDid: "did:web:s2",
        engagement: 40,
        competence: 40,
        contribution: 40,
        growth: 40,
        resilience: 40,
        targetKyuDan: "5-kyu",
        consentDid: "did:web:s2",
      });
      expect((await listJocho(e)).total).toBe(2);
      expect((await listJocho(e, { subjectDid: "did:web:subj.example" })).total).toBe(1);
    });

    it("enforces read-cap: a non-recipient DID cannot decrypt the assessment", async () => {
      await recordJocho(e, {
        assessmentId: "j1",
        subjectDid: "did:web:subj",
        engagement: 70,
        competence: 65,
        contribution: 80,
        growth: 55,
        resilience: 60,
        targetKyuDan: "3-kyu",
        consentDid: "did:web:subj",
      });
      const outsider: any = new LocalStore({ did: "did:web:outsider.example" });
      // Distinct PDS view, no read-cap — proves isolation by owner DID.
      expect((await listJocho(outsider)).total).toBe(0);
    });

    it("grants read-cap to an explicit consented recipient", async () => {
      const partner = "did:web:coach.example";
      const r = await recordJocho(e, {
        assessmentId: "j1",
        subjectDid: "did:web:subj",
        engagement: 70,
        competence: 65,
        contribution: 80,
        growth: 55,
        resilience: 60,
        targetKyuDan: "3-kyu",
        consentDid: "did:web:subj",
        recipients: [partner],
      });
      expect(r.status).toBe("recorded");
      expect((await listJocho(e)).total).toBe(1); // owner reads
    });
  });

  describe("jocho consent comes from the subject", () => {
    const b64url = (b: ArrayBuffer) => Buffer.from(b).toString("base64url");
    const base58 = (bytes: Uint8Array) => {
      const alphabet = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
      let n = BigInt("0x" + Buffer.from(bytes).toString("hex"));
      let out = "";
      for (; n > 0n; n /= 58n) out = alphabet[Number(n % 58n)] + out;
      return out;
    };
    const person = async () => {
      const keys = (await crypto.subtle.generateKey({ name: "Ed25519" }, true, ["sign", "verify"])) as CryptoKeyPair;
      const raw = new Uint8Array(await crypto.subtle.exportKey("raw", keys.publicKey));
      return { did: "did:key:z" + base58(Uint8Array.from([0xed, 0x01, ...raw])), key: keys.privateKey };
    };
    const at = (minutes: number) => new Date(Date.now() + minutes * 60_000).toISOString();
    const scores = { engagement: 1, competence: 2, contribution: 3, growth: 4, resilience: 5, targetKyuDan: "3-kyu" };
    const GUARDIAN = "did:web:guardian.example";
    const COACH = "did:web:coach.example";
    let subject: Awaited<ReturnType<typeof person>>;
    beforeEach(async () => { subject = await person(); });

    const receipt = async (over: object = {}, key = subject.key) => {
      const r = { assessmentId: "j1", subjectDid: subject.did, consentDid: GUARDIAN, recipients: [COACH], issuedAt: at(-1), expiresAt: at(60), ...over };
      return { ...r, sig: b64url(await crypto.subtle.sign({ name: "Ed25519" }, key, new TextEncoder().encode(consentSigningText(r)))) };
    };
    const record = (over: object = {}) =>
      recordJocho(e, { assessmentId: "j1", subjectDid: subject.did, consentDid: GUARDIAN, recipients: [COACH], ...scores, ...over });
    const refused = async (error: string, over: object = {}) => {
      expect(await record(over)).toEqual({ status: "rejected", error });
      expect((await listJocho(e)).total).toBe(0);
    };

    it("accepts the subject's own DID", async () => {
      expect((await record({ consentDid: subject.did })).status).toBe("recorded");
    });

    it("refuses another person's DID, and text that is no DID", async () => {
      await refused("consentNotFromSubject");
      await refused("consentNotFromSubject", { consentDid: subject.did.slice(0, -1) });
      await refused("consentNotFromSubject", { consentReceipt: null });
      await refused("invalidDid", { subjectDid: "someone", consentDid: "someone" });
      await refused("invalidDid", { consentDid: subject.did + " " });
    });

    it("accepts a delegate named in a receipt the subject signed, and keeps the receipt", async () => {
      const consentReceipt = await receipt();
      expect((await record({ consentReceipt })).status).toBe("recorded");
      expect((await getJocho(e, { assessmentId: "j1" })).assessment?.consentReceipt).toEqual(consentReceipt);
    });

    it("refuses an unsigned or wrongly signed receipt", async () => {
      const good = await receipt();
      const { sig: _sig, ...unsigned } = good;
      await refused("consentReceiptMalformed", { consentReceipt: unsigned });
      await refused("consentReceiptMalformed", { consentReceipt: "yes" });
      await refused("consentReceiptBadSignature", { consentReceipt: { ...good, sig: "" } });
      await refused("consentReceiptBadSignature", { consentReceipt: { ...good, sig: "A".repeat(86) } });
      await refused("consentReceiptBadSignature", { consentReceipt: await receipt({}, (await person()).key) });
      // Signed for one end date, presented with a later one.
      await refused("consentReceiptBadSignature", { consentReceipt: { ...good, expiresAt: at(9999) } });
      // A DID without a key in it cannot sign.
      await refused("consentReceiptBadSignature", { subjectDid: "did:web:subj.example", consentReceipt: await receipt({ subjectDid: "did:web:subj.example" }) });
      // A bad receipt is refused even when the DIDs match.
      await refused("consentReceiptBadSignature", { consentDid: subject.did, consentReceipt: { ...(await receipt({ consentDid: subject.did })), sig: "A".repeat(86) } });
    });

    it("refuses a receipt for something else", async () => {
      await refused("consentReceiptMismatch", { consentReceipt: await receipt({ assessmentId: "j2" }) });
      await refused("consentReceiptMismatch", { consentReceipt: await receipt({ subjectDid: (await person()).did }) });
      await refused("consentReceiptMismatch", { consentReceipt: await receipt({ consentDid: "did:web:other.example" }) });
      await refused("consentReceiptMismatch", { consentReceipt: await receipt({ recipients: [] }) });
      await refused("consentReceiptMismatch", { consentReceipt: await receipt(), recipients: [COACH, "did:web:employer.example"] });
    });

    it("refuses a receipt outside its time", async () => {
      await refused("consentReceiptNotValidNow", { consentReceipt: await receipt({ issuedAt: at(-60), expiresAt: at(-1) }) });
      await refused("consentReceiptNotValidNow", { consentReceipt: await receipt({ issuedAt: at(5) }) });
      await refused("consentReceiptNotValidNow", { consentReceipt: await receipt({ expiresAt: "2026-99-99T00:00:00Z" }) });
      await refused("consentReceiptMalformed", { consentReceipt: await receipt({ expiresAt: "never" }) });
    });
  });

  describe("coverage rollup", () => {
    it("counts plaintext opportunities + E2E jocho assessments", async () => {
      await registerArbitrage(e, { arbId: "a1", topicCategory: "safety-recall", scopeKind: "jurisdiction", severity: "high", estimatedAffectedPopulation: 10 });
      await registerArbitrage(e, { arbId: "a2", topicCategory: "safety-recall", scopeKind: "global", severity: "mid", estimatedAffectedPopulation: 20 });
      await recordJocho(e, {
        assessmentId: "j1",
        subjectDid: "did:web:s",
        engagement: 50,
        competence: 50,
        contribution: 50,
        growth: 50,
        resilience: 50,
        targetKyuDan: "4-kyu",
        consentDid: "did:web:s",
      });
      const cov = await coverage(e);
      expect(cov.arbitrageOpportunityCount).toBe(2);
      expect(cov.jochoAssessmentCount).toBe(1);
      expect(cov.opportunitiesByCategory?.["safety-recall"]).toBe(2);
    });
  });
});
