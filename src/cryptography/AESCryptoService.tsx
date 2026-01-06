import CryptoJS from 'crypto-js';

// NOTE: This variable is hardcoded for demonstration purpose only. 
// In Real-Life App, the variable should be derived from the Backend API Server.
const SECRET_KEY = 'CTZUIqUHPfny75GwQecHMgcMnRPz58hy';

export function encryptAES256(plainText: string): string {
  const cipherText = CryptoJS.AES.encrypt(
    plainText,
    CryptoJS.enc.Utf8.parse(SECRET_KEY),
    {
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
      iv: CryptoJS.enc.Utf8.parse(SECRET_KEY.substring(0, 16)),
    }
  ).toString();

  return cipherText;
}

export function decryptAES256(cipherText: string): string {
  const bytes = CryptoJS.AES.decrypt(
    cipherText,
    CryptoJS.enc.Utf8.parse(SECRET_KEY),
    {
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
      iv: CryptoJS.enc.Utf8.parse(SECRET_KEY.substring(0, 16)),
    }
  );

  return bytes.toString(CryptoJS.enc.Utf8);
}