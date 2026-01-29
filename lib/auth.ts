import jwt from 'jsonwebtoken';

function getSecret(): string {
  const JWT_SECRET = process.env.JWT_SECRET;
  if (!JWT_SECRET || JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must be set and at least 32 characters');
  }
  return JWT_SECRET;
}

export type JWTPayload = { sub: string; email: string };

export function signToken(payload: JWTPayload): string {
  return jwt.sign(
    { ...payload },
    getSecret(),
    { expiresIn: '7d' }
  );
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    const decoded = jwt.verify(token, getSecret()) as { sub?: string; email?: string };
    const sub = decoded.sub;
    const email = decoded.email;
    if (!sub || !email) return null;
    return { sub, email };
  } catch {
    return null;
  }
}

export function getBearerToken(authHeader: string | null): string | null {
  if (!authHeader?.startsWith('Bearer ')) return null;
  return authHeader.slice(7);
}
