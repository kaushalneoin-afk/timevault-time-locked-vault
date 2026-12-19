# TimeVault — Zero-Custody Time-Locked Image Vault

Zero-custody cryptographic time-capsule platform built on **React, TypeScript, Hono, Cloudflare Workers, D1, KV, Web Crypto (`AES-256-GCM`), and League of Entropy (`drand quicknet` + `tlock-js` Boneh-Franklin IBE)**.

- **Portfolio & Architecture Subpage:** [kaushalpandey.co.in/projects/timevault](https://kaushalpandey.co.in/projects/timevault/)
- **Live Application:** [kaushalpandey.co.in/timevault](https://kaushalpandey.co.in/timevault)

---

## Cryptographic Flow

```mermaid
sequenceDiagram
  participant B as Browser (Client-Side)
  participant W as Cloudflare Worker (Hono)
  participant KV as Dual Vault KV (Primary + Backup)
  participant D as drand quicknet Beacon

  B->>B: Generate fresh 256-bit DEK & 96-bit IV
  B->>B: Encrypt image via AES-256-GCM + canonical AAD
  B->>B: Seal DEK with tlock-js Boneh-Franklin IBE (target round)
  B->>W: Upload ciphertext + sealed tlock capsule + SHA-256 proof
  W->>KV: Store encrypted payload in VAULT_KV & VAULT_BACKUP_KV
  Note over W,D: Scheduled Cron verifies round UTC arrival & BLS12-381 signature
  D-->>B: Public round randomness releases after unlock timestamp
  B->>B: Unseal DEK locally & decrypt image via AES-256-GCM
```

## Security Properties

- **Zero Server Custody:** Plaintext images and 256-bit encryption keys never leave the client browser; the backend stores only ciphertext, nonces, AAD metadata, and `tlock` IBE capsules.
- **Verifiable Time-Lock (`drand quicknet`):** Unlock timestamps bind to 3-second BLS12-381 threshold rounds so neither operators nor storage providers can decrypt early.
- **Defense in Depth:** Dual client/server PBKDF2 password hashing + HMAC verification, strict CSRF & `HttpOnly` cookie session model, sliding-window rate limits, and automated 5-minute dual-KV SHA-256 integrity healing.

## Repository Contents

- [`src/crypto-envelope.ts`](./src/crypto-envelope.ts) — TypeScript reference specification for canonical AAD & sealed vault envelope structure.
- [`docs/CRYPTOGRAPHY_DESIGN.md`](./docs/CRYPTOGRAPHY_DESIGN.md) — Key hierarchy, `drand` round calculation, and backup integrity verification protocol.

## License

MIT License — Sanitized public showcase (Cloudflare namespace/database IDs and service keys omitted).
