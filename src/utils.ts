export const textEncoder = new TextEncoder();
export const textDecoder = new TextDecoder();

export function bytesToBase64(buffer: Uint8Array): string {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)));
}

export function base64ToBytes(base64: string): Uint8Array {
  return Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
}

export async function deriveAESKey(
  mode: 'encrypt' | 'decrypt',
  secretKey: string,
): Promise<CryptoKey> {
  const rawKeyBytes = await crypto.subtle.digest(
    'SHA-256',
    textEncoder.encode(secretKey),
  );

  return crypto.subtle.importKey('raw', rawKeyBytes, 'AES-GCM', false, [mode]);
}
