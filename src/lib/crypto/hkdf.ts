/**
 * HKDF-SHA-256 key derivation using the Web Crypto API.
 *
 * Implements RFC 5869:
 *   extract: PRK = HMAC-HASH(salt, IKM)
 *   expand:  OKM = HMAC-HASH(PRK, info || 0x01) || ...
 *
 * All operations are browser-native (crypto.subtle). No custom algorithms.
 */

interface HkdfParams {
  ikm: Uint8Array;
  salt: Uint8Array;
  info: string;
  length: number;
}

export async function hkdfSha256({
  ikm,
  salt,
  info,
  length,
}: HkdfParams): Promise<Uint8Array> {
  if (length <= 0) {
    throw new Error("HKDF output length must be positive");
  }

  // Import IKM as an HMAC key.
  const key = await crypto.subtle.importKey(
    "raw",
    ikm as unknown as ArrayBuffer,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  // --- Extract ---
  const prk = await crypto.subtle.sign(
    { name: "HMAC", hash: "SHA-256" },
    key,
    salt.length === 0 ? new Uint8Array(0) : (salt as unknown as ArrayBuffer),
  );

  // --- Expand ---
  const prkKey = await crypto.subtle.importKey(
    "raw",
    new Uint8Array(prk) as unknown as ArrayBuffer,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  const infoBytes = new TextEncoder().encode(info);
  const outputBlocks: Array<Uint8Array> = [];
  let previousT: Uint8Array | null = null;
  let counter = 1;

  while (outputBlocks.reduce((sum, b) => sum + b.length, 0) < length) {
    const inputParts: Array<Uint8Array> = [];
    if (previousT) {
      inputParts.push(previousT);
    }
    inputParts.push(infoBytes);
    inputParts.push(new Uint8Array([counter]));

    const total = inputParts.reduce((sum, p) => sum + p.length, 0);
    const combined = new Uint8Array(total);
    let offset = 0;
    for (const part of inputParts) {
      combined.set(part, offset);
      offset += part.length;
    }

    const t = await crypto.subtle.sign(
      { name: "HMAC", hash: "SHA-256" },
      prkKey,
      combined as unknown as ArrayBuffer,
    );

    previousT = new Uint8Array(t);
    outputBlocks.push(previousT);
    counter += 1;
  }

  const okm = new Uint8Array(length);
  let written = 0;
  for (const block of outputBlocks) {
    const take = Math.min(block.length, length - written);
    okm.set(block.slice(0, take), written);
    written += take;
  }

  return okm;
}