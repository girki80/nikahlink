// profiles.js
import { Router } from 'express';
import prisma from '../lib/prisma.js';
import { requireAuth, requireSubscription } from '../middleware/auth.js';

const r = Router();

r.get('/me', requireAuth, async (req, res) => {
  res.json(await prisma.profile.findUnique({ where: { userId: req.user.id } }));
});

r.post('/', requireAuth, async (req, res) => {
  try {
    if (await prisma.profile.findUnique({ where: { userId: req.user.id } }))
      return res.status(409).json({ error: 'Profile exists' });
    const profile = await prisma.profile.create({ data: { userId: req.user.id, ...req.body } });
    await prisma.user.update({ where: { id: req.user.id }, data: { profileComplete: true } });
    res.status(201).json(profile);
  } catch(e) { res.status(500).json({ error: e.message }); }
});

r.patch('/me', requireAuth, async (req, res) => {
  try {
    res.json(await prisma.profile.update({ where: { userId: req.user.id }, data: req.body }));
  } catch(e) { res.status(500).json({ error: e.message }); }
});

r.get('/:id', requireAuth, requireSubscription, async (req, res) => {
  const profile = await prisma.profile.findFirst({ where: { id: req.params.id, isApproved: true } });
  if (!profile) return res.status(404).json({ error: 'Not found' });
  // Hide wali unless interest accepted
  const accepted = await prisma.interest.findFirst({ where: { senderId: req.user.id, receiverId: profile.userId, status: 'accepted' } });
  if (!accepted) { profile.waliName = null; profile.waliPhone = null; profile.waliEmail = null; }
  res.json(profile);
});

export default r;
