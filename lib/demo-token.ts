import { SignJWT, jwtVerify, errors as joseErrors } from 'jose'
import type { Product } from '@/lib/product-catalog'

const EXPIRATION = '7d'

export type DemoTokenPayload = {
  email: string
  producto: Product
}

function getSecretKey() {
  const secret = process.env.DEMO_LINK_SECRET
  if (!secret) {
    throw new Error('DEMO_LINK_SECRET no está configurado.')
  }
  return new TextEncoder().encode(secret)
}

export async function signDemoToken(payload: DemoTokenPayload): Promise<string> {
  return new SignJWT({ email: payload.email, producto: payload.producto })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(EXPIRATION)
    .sign(getSecretKey())
}

export type VerifyDemoTokenResult =
  | { ok: true; payload: DemoTokenPayload }
  | { ok: false; reason: 'expired' | 'invalid' }

export async function verifyDemoToken(token: string): Promise<VerifyDemoTokenResult> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey())
    if (typeof payload.email !== 'string' || typeof payload.producto !== 'string') {
      return { ok: false, reason: 'invalid' }
    }
    return {
      ok: true,
      payload: { email: payload.email, producto: payload.producto as Product },
    }
  } catch (err) {
    if (err instanceof joseErrors.JWTExpired) {
      return { ok: false, reason: 'expired' }
    }
    return { ok: false, reason: 'invalid' }
  }
}
