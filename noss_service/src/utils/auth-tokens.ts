import { FastifyReply } from 'fastify';
import jwt from 'jsonwebtoken';
import { isProd } from '../server';

type JWTPayload = {
  id: number;
};

export function signTokens(payload: JWTPayload): [string, string] {
  return [
    jwt.sign(payload, process.env.JWT_SECRET ?? '', { expiresIn: '1h' }), // access
    jwt.sign(payload, process.env.JWT_SECRET ?? '', { expiresIn: '48h' }), // refresh
  ];
}

export function verifyToken(token: string): JWTPayload {
  return jwt.verify(token, process.env.JWT_SECRET ?? '') as JWTPayload;
}

export function setRefreshTokenCookie(rep: FastifyReply, jwt: string) {
  rep.setCookie('refreshToken', jwt, {
    httpOnly: true,
    signed: true,
    secure: isProd,
    sameSite:  isProd ? 'none' : 'lax',
    // secure: false,
    // sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 2,
  });
}
