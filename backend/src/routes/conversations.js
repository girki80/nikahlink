import { Router } from 'express';
import prisma from '../lib/prisma.js';
import { requireAuth } from '../middleware/auth.js';

const r = Router();

r.get('/', requireAuth, async (req, res) => {
  try {
    const where = req.user.role === 'brother' ? { brotherId: req.user.id } : { sisterId: req.user.id };
    const convos = await prisma.conversation.findMany({
      where: { ...where, isArchived: false },
      include: {
        brother: { include: { profile: true } },
        sister:  { include: { profile: true } },
        messages: { orderBy: { sentAt: 'desc' }, take: 1 }
      },
      orderBy: { lastMessageAt: 'desc' }
    });
    res.json(convos);
  } catch(e) { res.status(500).json({ error: e.message }); }
});

r.get('/:id/messages', requireAuth, async (req, res) => {
  try {
    const convo = await prisma.conversation.findFirst({
      where: { id: req.params.id, OR: [{ brotherId: req.user.id }, { sisterId: req.user.id }] }
    });
    if (!convo) return res.status(404).json({ error: 'Conversation not found' });
    const messages = await prisma.message.findMany({
      where: { conversationId: convo.id },
      include: { sender: { select: { id: true } } },
      orderBy: { sentAt: 'asc' }
    });
    res.json(messages);
  } catch(e) { res.status(500).json({ error: e.message }); }
});

r.post('/:id/messages', requireAuth, async (req, res) => {
  try {
    const convo = await prisma.conversation.findFirst({
      where: { id: req.params.id, OR: [{ brotherId: req.user.id }, { sisterId: req.user.id }] }
    });
    if (!convo) return res.status(404).json({ error: 'Conversation not found' });
    if (convo.isBlocked) return res.status(403).json({ error: 'Conversation is blocked' });
    const { content } = req.body;
    if (!content?.trim()) return res.status(400).json({ error: 'Message cannot be empty' });
    const msg = await prisma.message.create({ data: { conversationId: convo.id, senderId: req.user.id, content } });
    await prisma.conversation.update({ where: { id: convo.id }, data: { lastMessageAt: new Date() } });
    res.status(201).json(msg);
  } catch(e) { res.status(500).json({ error: e.message }); }
});

export default r;
