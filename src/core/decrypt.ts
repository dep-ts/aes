import { base64ToBytes, textDecoder, deriveAESKey } from '@/utils.ts';

/**
 * Decrypts a Base64-encoded payload containing an initialization vector (IV) and ciphertext using AES-GCM.
 * @param cipherText The Base64-encoded string containing the combined IV and encrypted data.
 * @param secretKey The secret password used to derive the AES decryption key.
 * @throws {Error} Throws if the underlying Web Crypto API fails during key derivation or decryption (e.g., incorrect key or tampered payload).
 * @returns A promise that resolves to the decrypted plaintext string.
 * @example
 * const plainText = await decrypt('+vq7dCWJKmBKQN1Z50dzLyDjd5tpwCinAQKt/Mjfvj48g/EKjFZSQX6/2q1V', 'dycxov-dYsxir-gykmi7');
 */
export async function decrypt(
  cipherText: string,
  secretKey: string,
): Promise<string> {
  const payload = base64ToBytes(cipherText);
  const iv = payload.slice(0, 12);
  const encryptedBytes = payload.slice(12);
  const aesKey = await deriveAESKey('decrypt', secretKey);

  const decryptedBuffer = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: iv },
    aesKey,
    encryptedBytes,
  );

  return textDecoder.decode(decryptedBuffer);
}
