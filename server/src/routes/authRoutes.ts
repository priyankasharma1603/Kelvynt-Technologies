import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { adminLoginSchema } from '@/lib/validation/schemas';
import { env } from '../config/env';
import {
  ADMIN_COOKIE_NAME,
  type AuthenticatedRequest,
  requireAdminAuth,
  signAdminToken,
} from '../middleware/authMiddleware';
import { authRateLimiter } from '../middleware/rateLimiters';
import { AdminUserModel } from '../models/AdminModels';
import { recordActivityLog } from '../services/auditService';

const router = Router();

router.post('/login', authRateLimiter, async (req, res, next) => {
  try {
    const parsed = adminLoginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Please enter a valid email and password.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const user = await AdminUserModel.findOne({ email: parsed.data.email.toLowerCase() });
    if (!user || !user.active) {
      res.status(401).json({ error: 'Invalid credentials or inactive account.' });
      return;
    }

    const validPassword = await bcrypt.compare(parsed.data.password, user.passwordHash);
    if (!validPassword) {
      res.status(401).json({ error: 'Invalid credentials or inactive account.' });
      return;
    }

    user.lastLoginAt = new Date();
    await user.save();

    const adminPayload = {
      id: String(user._id),
      email: user.email,
      name: user.name,
      role: user.role,
    };
    const token = signAdminToken(adminPayload);

    res.cookie(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: env.cookieSecure,
      maxAge: 8 * 60 * 60 * 1000,
      path: '/',
    });

    await recordActivityLog({
      actorId: adminPayload.id,
      actorEmail: adminPayload.email,
      actorRole: adminPayload.role,
      action: 'ADMIN_LOGIN',
      targetType: 'AdminUser',
      targetId: adminPayload.id,
      summary: `${adminPayload.email} signed in (${adminPayload.role})`,
      ipAddress: req.ip,
    });

    res.json({
      user: adminPayload,
    });
  } catch (err) {
    next(err);
  }
});

router.post('/logout', requireAdminAuth, async (req: AuthenticatedRequest, res) => {
  if (req.admin) {
    await recordActivityLog({
      actorId: req.admin.id,
      actorEmail: req.admin.email,
      actorRole: req.admin.role,
      action: 'ADMIN_LOGOUT',
      targetType: 'AdminUser',
      targetId: req.admin.id,
      summary: `${req.admin.email} signed out`,
      ipAddress: req.ip,
    });
  }
  res.clearCookie(ADMIN_COOKIE_NAME, { path: '/' });
  res.json({ success: true });
});

router.get('/me', requireAdminAuth, (req: AuthenticatedRequest, res) => {
  res.json({ user: req.admin });
});

export default router;
