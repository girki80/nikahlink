// ─── auth.js ──────────────────────────────────────────────────────────────────
import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
const sign = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
const safe = ({ passwordHash, ...u }) => u;

router.post('/register', async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!['brother','sister'].includes(role)) return res.status(400).json({ error: 'Role must be brother or sister' });
    if (await prisma.user.findUnique({ where: { email } })) return res.status(409).json({ error: 'Email already registered' });
    const user = await prisma.user.create({ data: { email, passwordHash: await bcrypt.hash(password, 12), role } });
    res.status(201).json({ token: sign(user.id), user: safe(user) });
  } catch(e) { res.status(500).json({ error: e.message }); }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) return res.status(401).json({ error: 'Invalid email or password' });
    if (user.isSuspended) return res.status(403).json({ error: 'Account suspended: ' + user.suspensionReason });
    await prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
    res.json({ token: sign(user.id), user: safe(user) });
  } catch(e) { res.status(500).json({ error: e.message }); }
});

router.get('/me', requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user.id }, include: { profile: true } });
  res.json(safe(user));
});

export default router;
