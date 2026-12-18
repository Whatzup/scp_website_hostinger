import crypto from 'crypto';
import type { Request, Response, NextFunction } from 'express';

export interface AuthRequest extends Request {
  user?: {
    uid: string;
    email: string;
    name?: string;
    role: 'admin';
  };
}

interface JwtHeader {
  alg?: unknown;
  typ?: unknown;
}

interface JwtPayload {
  uid?: unknown;
  sub?: unknown;
  email?: unknown;
  name?: unknown;
  exp?: unknown;
  nbf?: unknown;
}

function getSigningSecret(): string {
  return (process.env.JWT_SECRET || process.env.AUTH_SECRET || '').trim();
}

function getAdminEmails(): string[] {
  return (process.env.ADMIN_EMAILS || '')
    .split(',')
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);
}

function decodeBase64UrlJson<T>(segment: string): T | null {
  if (!segment || !/^[A-Za-z0-9_-]+$/.test(segment)) {
    return null;
  }
  try {
    const json = Buffer.from(segment, 'base64url').toString('utf8');
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }
    return parsed as T;
  } catch {
    return null;
  }
}

export function verifyHs256Jwt(token: string, secret: string): JwtPayload | null {
  if (!token || !secret) {
    return null;
  }

  const parts = token.split('.');
  if (parts.length !== 3) {
    return null;
  }

  const [headerB64, payloadB64, signatureB64] = parts;
  if (!headerB64 || !payloadB64 || !signatureB64 || !/^[A-Za-z0-9_-]+$/.test(signatureB64)) {
    return null;
  }

  const header = decodeBase64UrlJson<JwtHeader>(headerB64);
  if (!header || header.alg !== 'HS256') {
    return null;
  }

  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(`${headerB64}.${payloadB64}`)
    .digest();

  let providedSignature: Buffer;
  try {
    providedSignature = Buffer.from(signatureB64, 'base64url');
  } catch {
    return null;
  }

  if (
    expectedSignature.length === 0 ||
    providedSignature.length !== expectedSignature.length ||
    !crypto.timingSafeEqual(expectedSignature, providedSignature)
  ) {
    return null;
  }

  const payload = decodeBase64UrlJson<JwtPayload>(payloadB64);
  if (!payload) {
    return null;
  }

  const nowSeconds = Math.floor(Date.now() / 1000);
  if (typeof payload.exp !== 'number' || !Number.isFinite(payload.exp) || nowSeconds >= payload.exp) {
    return null;
  }

  if (typeof payload.nbf === 'number' && Number.isFinite(payload.nbf) && nowSeconds < payload.nbf) {
    return null;
  }

  return payload;
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (typeof authHeader !== 'string') {
    return res.status(401).json({ error: 'Unauthorized: missing Authorization header.' });
  }

  const match = authHeader.match(/^Bearer\s+(\S+)$/i);
  if (!match) {
    return res.status(401).json({ error: 'Unauthorized: expected Authorization: Bearer <token>.' });
  }

  const secret = getSigningSecret();
  if (!secret) {
    return res.status(401).json({ error: 'Unauthorized: server authentication secret is not configured.' });
  }

  const payload = verifyHs256Jwt(match[1], secret);
  if (!payload) {
    return res.status(401).json({ error: 'Unauthorized: invalid or expired bearer token.' });
  }

  const uid =
    typeof payload.uid === 'string' && payload.uid.trim()
      ? payload.uid.trim()
      : typeof payload.sub === 'string' && payload.sub.trim()
      ? payload.sub.trim()
      : '';
  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  const name = typeof payload.name === 'string' && payload.name.trim() ? payload.name.trim() : undefined;

  if (!uid || !email) {
    return res.status(401).json({ error: 'Unauthorized: token payload missing required identity claims.' });
  }

  const adminEmails = getAdminEmails();
  if (adminEmails.length === 0 || !adminEmails.includes(email)) {
    return res.status(403).json({ error: 'Forbidden: account is not authorized for administrative access.' });
  }

  req.user = {
    uid,
    email,
    name,
    role: 'admin',
  };

  next();
};

