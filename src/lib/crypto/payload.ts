/**
 * Dear Future Me — M2 Cryptography Engine
 *
 * Provider-independent browser cryptography using the Web Crypto API.
 * All operations run in the browser. Nothing in this module sends data to a
 * server, stores keys in localStorage, or hardcodes secrets.
 *
 * Architecture:
 *   1. Master secret S (32 bytes) is generated with crypto.getRandomValues().
 *   2. HKDF-SHA-256 derives three independent credentials from S:
 *      - lookup credential   (finds the letter on the server)
 *      - encryption key      (AES-256-GCM key for the letter body)
 *      - deletion credential (removes the letter)
 *   3. AES-256-GCM encrypts the letter with a unique 96-bit nonce per
 *      encryption. GCM provides both confidentiality and authenticity.
 *   4. The encrypted payload is encoded as:
 *        base64url(version || nonce || ciphertext)
 *      where ciphertext already carries the GCM authentication tag.
 *
 * Security model (frozen v1.0, SPEC §9):
 *   - The server never receives secret S or the encryption key.
 *   - Lookup and deletion credentials are independent.
 *   - The server stores hashes of the lookup and deletion credentials.
 *   - Ciphertext is never returned before the opening instant.
 *   - No letter content or secret is written to application logs.
 *
 * This module does NOT claim independently verified end-to-end encryption.
 * Independent security review happens in milestone M7.
 */

import { hkdfSha256 } from "./hkdf";
import { base64urlEncode, base64urlDecode } from "./base64url";

export const CRYPTO_VERSION = 1;

export interface MasterSecret {
  readonly bytes: Uint8Array;
}

export async function generateMasterSecret(): Promise<MasterSecret> {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return { bytes };
}

export interface DerivedCredentials {
  /** Used to look up the letter on the server (server stores its hash). */
  readonly lookupCredential: string;
  /** AES-256-GCM key material used to encrypt/decrypt the letter body. */
  readonly encryptionKey: CryptoKey;
  /** Used to delete the letter (server stores its hash, independent of lookup). */
  readonly deletionCredential: string;
}

export async function deriveCredentials(
  secret: MasterSecret
): Promise<DerivedCredentials> {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);

  // Lookup credential: 32 bytes, base64url-encoded.
  const lookupKeyMaterial = await hkdfSha256({
    ikm: secret.bytes,
    salt,
    info: "dear-future-me/lookup-credential",
    length: 32,
  });
  const lookupCredential = base64urlEncode(lookupKeyMaterial);

  // Encryption key: AES-256-GCM key derived from S.
  const encryptionKeyMaterial = await hkdfSha256({
    ikm: secret.bytes,
    salt,
    info: "dear-future-me/encryption-key",
    length: 32,
  });
  const encryptionKey = await crypto.subtle.importKey(
    "raw",
    encryptionKeyMaterial as unknown as ArrayBuffer,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );

  // Deletion credential: 32 bytes, base64url-encoded, independent of lookup.
  const deletionKeyMaterial = await hkdfSha256({
    ikm: secret.bytes,
    salt,
    info: "dear-future-me/deletion-credential",
    length: 32,
  });
  const deletionCredential = base64urlEncode(deletionKeyMaterial);

  return { lookupCredential, encryptionKey, deletionCredential };
}

export interface EncryptedPayload {
  /** Version byte for future format migration. */
  readonly version: number;
  /** 96-bit nonce used for this encryption (unique per encryption). */
  readonly nonce: Uint8Array;
  /** Ciphertext including the GCM authentication tag (16 bytes appended). */
  readonly ciphertext: Uint8Array;
}

export async function encryptLetter(
  plaintext: string,
  key: CryptoKey,
): Promise<EncryptedPayload> {
  const encoder = new TextEncoder();
  const data = encoder.encode(plaintext);

  // 96-bit nonce (12 bytes) — recommended for AES-GCM.
  const nonce = crypto.getRandomValues(new Uint8Array(12));

  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce },
    key,
    data,
  );

  return {
    version: CRYPTO_VERSION,
    nonce,
    ciphertext: new Uint8Array(ciphertext),
  };
}

export async function decryptLetter(
  payload: EncryptedPayload,
  key: CryptoKey,
): Promise<string> {
  if (payload.version !== CRYPTO_VERSION) {
    throw new Error("Unsupported payload version");
  }

  const decrypted = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: payload.nonce as unknown as ArrayBuffer },
    key,
    payload.ciphertext as unknown as ArrayBuffer,
  );

  const decoder = new TextDecoder();
  return decoder.decode(decrypted);
}

export function encodePayload(payload: EncryptedPayload): string {
  const parts: Array<Uint8Array> = [
    new Uint8Array([payload.version]),
    payload.nonce,
    payload.ciphertext,
  ];
  const total = parts.reduce((sum, p) => sum + p.length, 0);
  const combined = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    combined.set(part, offset);
    offset += part.length;
  }
  return base64urlEncode(combined);
}

export function decodePayload(encoded: string): EncryptedPayload {
  const combined = base64urlDecode(encoded);

  if (combined.length < 1 + 12) {
    throw new Error("Payload too short");
  }

  const version = combined[0];
  if (version !== CRYPTO_VERSION) {
    throw new Error("Unsupported payload version");
  }

  const nonce = combined.slice(1, 1 + 12);
  const ciphertext = combined.slice(1 + 12);

  if (ciphertext.length === 0) {
    throw new Error("Payload missing ciphertext");
  }

  return { version, nonce, ciphertext };
}

export function validatePayloadStructure(encoded: string): boolean {
  try {
    decodePayload(encoded);
    return true;
  } catch {
    return false;
  }
}