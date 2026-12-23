/**
 * Base64url encoding and decoding (RFC 4648 §5).
 *
 * URL-safe base64 without padding. Used for credentials and encrypted payloads
 * that may travel in URL fragments or be stored server-side.
 */


/**
 * Encode a Uint8Array to a base64url string (no padding).
 */
export function base64urlEncode(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 = btoa(binary);
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/**
 * Decode a base64url string back to a Uint8Array.
 * Throws on invalid input.
 */
export function base64urlDecode(input: string): Uint8Array {
  // Restore standard base64 characters and padding.
  let base64 = input.replace(/-/g, "+").replace(/_/g, "/");

  // Pad to a multiple of 4.
  const pad = base64.length % 4;
  if (pad) {
    base64 += "=".repeat(4 - pad);
  }

  let binary: string;
  try {
    binary = atob(base64);
  } catch {
    throw new Error("Invalid base64url input");
  }

  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}