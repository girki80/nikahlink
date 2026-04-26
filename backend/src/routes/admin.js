import { Router } from 'express';
import prisma from '../lib/prisma.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const r = Router();
r.use(requireAuth, requireAdmin);

r.get('/stats', async (_, res) => {
  const [users, profiles, subs, interests, pending] = await Promise.all([
    prisma.user.count(),
    prisma.profile.count(),
    prisma.subscription.count({ where: { status: 'active' } }),
    prisma.interest.count(),
    prisma.profile.count({ where: { approvalStatus: 'pending' } }),
  ]);
  res.json({ users, profiles, activeSubscriptions: subs, interests, pendingProfiles: pending });
});

// Pending profiles
r.get('/profiles/pending', async (_, res) => {
  res.json(await prisma.profile.findMany({ where: { approvalStatus: 'pending' }, include: { user: { select: { email: true, role: true } } }, orderBy: { updatedAt: 'asc' } }));
});

// All profiles
r.get('/profiles', async (req, res) => {
  const { status } = req.query;
  const where = status ? { approvalStatus: status } : {};
  res.json(await prisma.profile.findMany({ where, include: { user: { select: { email: true, role: true } } }, orderBy: { updatedAt: 'desc' } }));
});

// Approve
r.patch('/profiles/:id/approve', async (req, res) => {
  try {
    const profile = await prisma.profile.update({ where: { id: req.params.id }, data: { approvalStatus: 'approved', isApproved: true, approvedAt: new Date() } });
    await prisma.notification.create({ data: { userId: profile.userId, type: 'profile_approved', title: 'Profile Approved!', body: 'Your profile is now live on NikahLink. Alhamdulillah!' } });
    res.json(profile);
  } catch(e) { res.status(500).json({ error: e.message }); }
});

// Reject
r.patch('/profiles/:id/reject', async (req, res) => {
  try {
    const { reason } = req.body;
    const profile = await prisma.profile.update({ where: { id: req.params.id }, data: { approvalStatus: 'rejected', isApproved: false, rejectionReason: reason } });
    await prisma.notification.create({ data: { userId: profile.userId, type: 'profile_rejected', title: 'Profile Update Needed', body: reason || 'Your profile needs changes before approval.' } });
    res.json(profile);
  } catch(e) { res.status(500).json({ error: e.message }); }
});

// Edit profile
r.patch('/profiles/:id', async (req, res) => {
  try {
    res.json(await prisma.profile.update({ where: { id: req.params.id }, data: req.body }));
  } catch(e) { res.status(500).json({ error: e.message }); }
});

// All users
r.get('/users', async (req, res) => {
  const { role, suspended } = req.query;
  const where = {};
  if (role) where.role = role;
  if (suspended !== undefined) where.isSuspended = suspended === 'true';
  const users = await prisma.user.findMany({ where, include: { profile: { select: { displayName: true, approvalStatus: true } } }, orderBy: { createdAt: 'desc' } });
  res.json(users.map(({ passwordHash, ...u }) => u));
});

// Suspend
r.patch('/users/:id/suspend', async (req, res) => {
  const user = await prisma.user.update({ where: { id: req.params.id }, data: { isSuspended: true, suspensionReason: req.body.reason } });
  res.json({ message: 'Suspended', userId: user.id });
});

// Unsuspend
r.patch('/users/:id/unsuspend', async (req, res) => {
  await prisma.user.update({ where: { id: req.params.id }, data: { isSuspended: false, suspensionReason: null } });
  res.json({ message: 'Unsuspended' });
});

export default r;
