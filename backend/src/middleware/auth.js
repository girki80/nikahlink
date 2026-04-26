import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma.js';

export const requireAuth = async (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) return res.status(401).json({ error: 'Not authenticated' });
  try {
    const { id } = jwt.verify(auth.slice(7), process.env.JWT_SECRET);
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user || user.isSuspended) return res.status(401).json({ error: 'Account not accessible' });
    req.user = user;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};

export const requireProfile = (req, res, next) => {
  if (!req.user.profileComplete) {
    return res.status(403).json({ error: 'Complete your profile first', redirect: '/profile/build' });
  }
  next();
};

export const requireSubscription = (req, res, next) => {
  if (req.user.role === 'sister' || req.user.role === 'admin') return next();
  const active = req.user.subscriptionStatus === 'active';
  const notExpired = !req.user.subscriptionExpiresAt || new Date() < req.user.subscriptionExpiresAt;
  if (!active || !notExpired) {
    return res.status(402).json({ error: 'Subscription required', redirect: '/subscribe' });
  }
  next();
};

export const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
  next();
};
