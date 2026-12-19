import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCanonicalAAD, type VaultAAD } from '../src/crypto-envelope.ts';

test('AES-256-GCM envelope round-trips with bound canonical AAD and rejects tampered unlock timestamp', async () => {
  const aad: VaultAAD = {
    version: 'tv-aesgcm-v1',
    itemId: 'vault-item-001',
    mimeType: 'text/plain',
    unlockRound: 15000000,
    unlockAtIso: '2027-01-01T00:00:00.000Z',
  };

  const key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plaintext = new TextEncoder().encode('Locked memory payload');
  const aadBytes = buildCanonicalAAD(aad);

  const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: aadBytes }, key, plaintext);
  const decrypted = await crypto.subtle.decrypt({ name: 'AES-GCM', iv, additionalData: aadBytes }, key, ciphertext);
  assert.equal(new TextDecoder().decode(decrypted), 'Locked memory payload');

  const tamperedAAD = buildCanonicalAAD({ ...aad, unlockRound: 1 });
  await assert.rejects(
    crypto.subtle.decrypt({ name: 'AES-GCM', iv, additionalData: tamperedAAD }, key, ciphertext),
  );
});
