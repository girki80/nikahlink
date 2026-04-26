import { Router } from 'express';
import prisma from '../lib/prisma.js';
import { requireAuth, requireProfile, requireSubscription } from '../middleware/auth.js';

const r = Router();

r.post('/', requireAuth, requireProfile, requireSubscription, async (req, res) => {
  try {
    if (req.user.role !== 'brother') return res.status(403).json({ error: 'Only brothers can send interests' });
    const { receiverId, message } = req.body;
    const existing = await prisma.interest.findFirst({ where: { senderId: req.user.id, receiverId, status: { in: ['pending','accepted'] } } });
    if (existing) return res.status(409).json({ error: 'Interest already sent' });
    const interest = await prisma.interest.create({ data: { senderId: req.user.id, receiverId, message } });
    await prisma.notification.create({ data: { userId: receiverId, type: 'interest_received', title: 'New Interest', body: 'Someone has expressed interest in your profile.' } });
    res.status(201).json(interest);
  } catch(e) { res.status(500).json({ error: e.message }); }
});

r.get('/', requireAuth, async (req, res) => {
  const { type = 'received' } = req.query;
  const where = type === 'sent' ? { senderId: req.user.id } : { receiverId: req.user.id };
  const interests = await prisma.interest.findMany({ where, include: { sender: { include: { profile: true } }, receiver: { include: { profile: true } } }, orderBy: { sentAt: 'desc' } });
  res.json(interests);
});

r.patch('/:id', requireAuth, async (req, res) => {
  try {
    if (req.user.role !== 'sister') return res.status(403).json({ error: 'Only sisters can respond' });
    const { status } = req.body;
    const interest = await prisma.interest.findFirst({ where: { id: req.params.id, receiverId: req.user.id, status: 'pending' } });
    if (!interest) return res.status(404).json({ error: 'Not found' });
    const updated = await prisma.interest.update({ where: { id: interest.id }, data: { status, respondedAt: new Date() } });
    await prisma.notification.create({ data: { userId: interest.senderId, type: status === 'accepted' ? 'interest_accepted' : 'interest_declined', title: status === 'accepted' ? 'Interest Accepted!' : 'Interest Update', body: status === 'accepted' ? 'Your interest was accepted. Wali contact is now available.' : 'Your interest was not accepted.' } });
    // Create conversation when accepted
    if (status === 'accepted') {
      await prisma.conversation.create({
        data: { interestId: interest.id, brotherId: interest.senderId, sisterId: interest.receiverId }
      }).catch(() => {}); // ignore if already exists
    }
    res.json(updated);
  } catch(e) { res.status(500).json({ error: e.message }); }
});

export default r;
