import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { AdminUserModel } from '../models/AdminModels';
import type { UserRole } from '@/types';

export const ADMIN_COOKIE_NAME = 'kelvynt_admin_session';

export interface AuthenticatedAdmin {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface AuthenticatedRequest extends Request {
  admin?: AuthenticatedAdmin;
}

function resolveJwtSecret(): string {
  const secret = process.env.JWT_SECRET || env.jwtSecret;
  if (!secret || (env.nodeEnv === 'production' && secret.length < 32)) {
    throw new Error('JWT_SECRET must be set to at least 32 characters in production.');
  }
  return secret;
}

export function signAdminToken(admin: AuthenticatedAdmin): string {
  return jwt.sign(
    {
      sub: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role,
    },
    resolveJwtSecret(),
    { expiresIn: '8h' }
  );
}

export async function requireAdminAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const cookieToken = req.cookies?.[ADMIN_COOKIE_NAME] as string | undefined;
    const authHeader = req.headers.authorization;
    const bearerToken =
      authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : undefined;

    const token = cookieToken || bearerToken;
    if (!token) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    const decoded = jwt.verify(token, resolveJwtSecret()) as {
      sub: string;
      email: string;
      name: string;
      role: UserRole;
    };

    const user = await AdminUserModel.findById(decoded.sub).lean();
    if (!user || !user.active) {
      res.status(401).json({ error: 'Session is invalid or account is deactivated.' });
      return;
    }

    req.admin = {
      id: String(user._id),
      email: user.email,
      name: user.name,
      role: user.role,
    };

    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired authentication session.' });
  }
}

export function requireRole(...allowedRoles: UserRole[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.admin) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    if (!allowedRoles.includes(req.admin.role)) {
      res.status(403).json({
        error: `Access denied. Required role: ${allowedRoles.join(' or ')}.`,
      });
      return;
    }
    next();
  };
}
