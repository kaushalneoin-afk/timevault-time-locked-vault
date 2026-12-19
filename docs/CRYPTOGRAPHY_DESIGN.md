# TimeVault — Cryptography & Integrity Protocol

## 1. Encryption Lifecycle
- A fresh 256-bit AES-GCM Data Encryption Key (DEK) and 96-bit random IV are generated inside Web Crypto (`crypto.subtle`) on the client.
- Canonical AAD binds `version`, `itemId`, `mimeType`, and target `unlockRound` to the ciphertext tag so metadata tampering fails decryption.
- The DEK is encrypted into a `tlock-js` Boneh-Franklin IBE capsule tied to `drand quicknet` round `R = floor((unlockEpochSec - genesisTimeSec) / 3) + 1`.

## 2. Dual-Store Integrity Healing
- Ciphertext blobs replicate to `VAULT_KV` and `VAULT_BACKUP_KV`.
- Scheduled audits recompute SHA-256 digests against stored `payloadSha256Hex` proofs and automatically repair diverged replicas.
