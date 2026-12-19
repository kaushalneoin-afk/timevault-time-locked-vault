/**
 * Sanitized client-side cryptographic envelope schema for TimeVault.
 * Plaintext media and 256-bit AES keys remain strictly inside the browser.
 */
export interface VaultAAD {
  version: 'tv-aesgcm-v1';
  itemId: string;
  mimeType: string;
  unlockRound: number;
  unlockAtIso: string;
}

export interface SealedVaultEnvelope {
  aad: VaultAAD;
  ivBase64: string;          // 96-bit AES-GCM nonce
  ciphertextBase64: string;  // AES-256-GCM ciphertext + 128-bit auth tag
  tlockCapsuleArmored: string; // Boneh-Franklin IBE encrypted 256-bit DEK
  payloadSha256Hex: string;  // Integrity commitment across primary & backup KV stores
}

export function buildCanonicalAAD(aad: VaultAAD): Uint8Array {
  const canonical = JSON.stringify({
    version: aad.version,
    itemId: aad.itemId,
    mimeType: aad.mimeType,
    unlockRound: aad.unlockRound,
    unlockAtIso: aad.unlockAtIso,
  });
  return new TextEncoder().encode(canonical);
}
