import { sign, verify, SignOptions } from 'jsonwebtoken';

export function signJwt(payload: object, expiresIn: SignOptions['expiresIn'] = '7d'): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not set');
  }
  return sign(payload, secret, { expiresIn });
}

export function verifyJwt<T>(token: string): T | null {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not set');
  }
  try {
    return verify(token, secret) as unknown as T;
  } catch {
    return null;
  }
}
