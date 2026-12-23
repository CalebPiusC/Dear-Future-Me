import { describe, test, expect } from "vitest";
import { hkdfSha256 } from "../src/lib/crypto/hkdf";
import { generateMasterSecret, deriveCredentials, encryptLetter, decryptLetter, encodePayload, decodePayload, validatePayloadStructure } from "../src/lib/crypto/payload";
import { base64urlEncode, base64urlDecode } from "../src/lib/crypto/base64url";
import { DateEngine } from "../src/lib/dates";

describe("Cryptography Engine", () => {
  test("generates valid master secret", async () => {
    const secret = await generateMasterSecret();
    expect(secret.bytes.length).toBe(32);
  });

  test("generates unique secrets on each call", async () => {
    const a = await generateMasterSecret();
    const b = await generateMasterSecret();
    expect(a.bytes).not.toEqual(b.bytes);
  });

  test("base64url round trip", () => {
    const bytes = new Uint8Array([1, 2, 3, 255, 0, 254]);
    const encoded = base64urlEncode(bytes);
    const decoded = base64urlDecode(encoded);
    expect(decoded).toEqual(bytes);
    expect(encoded).not.toContain("+");
    expect(encoded).not.toContain("/");
    expect(encoded).not.toContain("=");
  });

  test("base64url decode rejects invalid input", () => {
    expect(() => base64urlDecode("!!!not-base64!!!")).toThrow();
  });

  test("HKDF-SHA-256 derives 32-byte key", async () => {
    const secret = await generateMasterSecret();
    const salt = new Uint8Array(16);
    crypto.getRandomValues(salt);
    const keyMaterial = await hkdfSha256({
      ikm: secret.bytes,
      salt,
      info: "test-info",
      length: 32,
    });
    expect(keyMaterial.length).toBe(32);
  });

  test("HKDF-SHA-256 is deterministic", async () => {
    const secret = await generateMasterSecret();
    const salt = new Uint8Array(16);
    crypto.getRandomValues(salt);
    const a = await hkdfSha256({
      ikm: secret.bytes,
      salt,
      info: "test-info",
      length: 32,
    });
    const b = await hkdfSha256({
      ikm: secret.bytes,
      salt,
      info: "test-info",
      length: 32,
    });
    expect(a).toEqual(b);
  });

  test("HKDF-SHA-256 produces different output for different info", async () => {
    const secret = await generateMasterSecret();
    const salt = new Uint8Array(16);
    crypto.getRandomValues(salt);
    const a = await hkdfSha256({
      ikm: secret.bytes,
      salt,
      info: "info-a",
      length: 32,
    });
    const b = await hkdfSha256({
      ikm: secret.bytes,
      salt,
      info: "info-b",
      length: 32,
    });
    expect(a).not.toEqual(b);
  });

  test("deriveCredentials produces valid credentials", async () => {
    const secret = await generateMasterSecret();
    const creds = await deriveCredentials(secret);
    expect(creds.lookupCredential).toBeTruthy();
    expect(creds.deletionCredential).toBeTruthy();
    expect(creds.encryptionKey instanceof CryptoKey).toBe(true);
  });

  test("deriveCredentials produces independent credentials", async () => {
    const secret = await generateMasterSecret();
    const creds = await deriveCredentials(secret);
    expect(creds.lookupCredential).not.toBe(creds.deletionCredential);
  });

  test("encryptLetter and decryptLetter round trip", async () => {
    const secret = await generateMasterSecret();
    const creds = await deriveCredentials(secret);
    const plaintext = "Dear future me, hello from today.";
    const payload = await encryptLetter(plaintext, creds.encryptionKey);
    const decrypted = await decryptLetter(payload, creds.encryptionKey);
    expect(decrypted).toBe(plaintext);
  });

  test("encryptLetter produces unique nonce each call", async () => {
    const secret = await generateMasterSecret();
    const creds = await deriveCredentials(secret);
    const payload1 = await encryptLetter("same plaintext", creds.encryptionKey);
    const payload2 = await encryptLetter("same plaintext", creds.encryptionKey);
    expect(payload1.nonce).not.toEqual(payload2.nonce);
    expect(payload1.ciphertext).not.toEqual(payload2.ciphertext);
  });

  test("decryptLetter rejects wrong key", async () => {
    const secret = await generateMasterSecret();
    const creds = await deriveCredentials(secret);
    const wrongSecret = await generateMasterSecret();
    const wrongCreds = await deriveCredentials(wrongSecret);
    const payload = await encryptLetter("Hello", creds.encryptionKey);
    await expect(decryptLetter(payload, wrongCreds.encryptionKey)).rejects.toThrow();
  });

  test("decryptLetter rejects tampered ciphertext", async () => {
    const secret = await generateMasterSecret();
    const creds = await deriveCredentials(secret);
    const payload = await encryptLetter("Hello", creds.encryptionKey);
    const tampered = new Uint8Array(payload.ciphertext);
    tampered[0] ^= 0xff;
    const tamperedPayload = { ...payload, ciphertext: tampered };
    await expect(decryptLetter(tamperedPayload, creds.encryptionKey)).rejects.toThrow();
  });

  test("decodePayload rejects unsupported version", () => {
    const payload = { version: 99, nonce: new Uint8Array(12), ciphertext: new Uint8Array(16) };
    const encoded = encodePayload(payload);
    expect(() => decodePayload(encoded)).toThrow("Unsupported payload version");
  });

  test("validatePayloadStructure accepts valid payload", async () => {
    const secret = await generateMasterSecret();
    const creds = await deriveCredentials(secret);
    const payload = await encryptLetter("Hello", creds.encryptionKey);
    const encoded = encodePayload(payload);
    expect(validatePayloadStructure(encoded)).toBe(true);
  });

  test("validatePayloadStructure rejects invalid payload", () => {
    expect(validatePayloadStructure("!!!not-valid!!!")).toBe(false);
  });
});

describe("DateEngine", () => {
  test("convertToUtc with local date", async () => {
    const result = await DateEngine.convertToUtc("2027-06-22");
    expect(result.isoDate).toBe("2027-06-22");
    expect(result.timestamp).toBeGreaterThan(0);
  });

  test("convertToUtc with timezone", async () => {
    const result = await DateEngine.convertToUtc("2027-06-22", {
      timezone: "America/New_York",
    });
    expect(result.timezone).toBe("America/New_York");
  });

  test("convertToUtc rejects invalid date", async () => {
    await expect(DateEngine.convertToUtc("invalid")).rejects.toThrow("Invalid date string");
  });
});