# Dear Future Me — M2 Cryptography Design

## Overview

The M2 cryptography module provides provider-independent browser cryptography using the Web Crypto API. All operations run entirely in the browser. Nothing in this module sends data to a server, stores keys in localStorage, or hardcodes secrets.

## Architecture

```
Master Secret S (32 bytes, random)
    │
    ├── HKDF-SHA-256 (info: "dear-future-me/lookup-credential")
    │       └── Lookup Credential (32 bytes, base64url-encoded)
    │
    ├── HKDF-SHA-256 (info: "dear-future-me/encryption-key")
    │       └── Encryption Key Material (32 bytes) → AES-256-GCM CryptoKey
    │
    └── HKDF-SHA-256 (info: "dear-future-me/deletion-credential")
            └── Deletion Credential (32 bytes, base64url-encoded)
```

## Key Derivation

1. **Master Secret S**: Generated with `crypto.getRandomValues()` — 256 bits of randomness.
2. **HKDF-SHA-256**: RFC 5869 key derivation using `crypto.subtle.sign` with HMAC-SHA-256.
   - Extract: `PRK = HMAC-SHA-256(salt, IKM)`
   - Expand: `OKM = HMAC-SHA-256(PRK, info || 0x01) || ...`
3. **Independent Credentials**: Each credential uses a distinct HKDF `info` string so knowledge of one does not reveal another.

## Encryption

- **Algorithm**: AES-256-GCM with a unique 96-bit (12-byte) random nonce per encryption.
- **Nonce**: Generated with `crypto.getRandomValues()` — never reused with the same key.
- **Authentication**: GCM provides both confidentiality and authenticity via an appended 16-byte authentication tag.
- **Payload format**: `base64url(version(1) || nonce(12) || ciphertext)`

## Security Constraints

- Never send plaintext letters to a server.
- Never send the master secret or encryption key to a server.
- Never store encryption keys in localStorage.
- Never hardcode cryptographic secrets.
- Never fall back to insecure encryption.
- Do not invent custom cryptographic algorithms.
- Does not claim independently verified end-to-end encryption (security review in M7).

## Known Limitations

- The private-link secret is designed to travel in the URL fragment, not URL query parameters.
- Private-link routing is not implemented in M2 (deferred to M5).
- Independent security review happens in milestone M7.
