const VALID_CHARS =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIZKLMNOPQRSTUVWXYZ1234567890";
const CHARS_LENGTH = VALID_CHARS.length;

export function generateShortCode(len: number = 6): string {
  const bytes: Uint8Array = new Uint8Array(len);
  crypto.getRandomValues(bytes);

  let result = "";

  for (const byte of bytes) {
    result += VALID_CHARS[byte % CHARS_LENGTH];
  }

  return result;
}
