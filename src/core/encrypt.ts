import { bytesToBase64, textEncoder, deriveAESKey } from '@/utils.ts';

/**
 * Encrypts a plaintext string using AES-GCM and returns a Base64-encoded payload containing the initialization vector (IV) and the ciphertext.
 * @param plainText The string to be encrypted.
 * @param secretKey The secret password used to derive the AES encryption key.
 * @throws {Error} Throws if the underlying Web Crypto API fails during key derivation or encryption.
 * @returns A promise that resolves to a Base64-encoded string representing the combined IV and encrypted data.
 * @example
 * const cipherText = await encrypt('MI4KP4050TD065782', 'dycxov-dYsxir-gykmi7');
 */
export async function encrypt(
  plainText: string,
  secretKey: string,
): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const aesKey = await deriveAESKey('encrypt', secretKey);

  const encryptedBuffer = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: iv },
    aesKey,
    textEncoder.encode(plainText),
  );

  const payload = new Uint8Array(iv.length + encryptedBuffer.byteLength);
  payload.set(iv);
  payload.set(new Uint8Array(encryptedBuffer), iv.length);

  return bytesToBase64(payload);
}
