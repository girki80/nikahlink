// subscriptions.js
import { Router } from 'express';
import prisma from '../lib/prisma.js';
import { requireAuth, requireProfile } from '../middleware/auth.js';

const r = Router();

const PLANS = {
  basic:      { name:'Basic',      amount:2500,  days:30, interestsLimit:10,  canMessage:false },
  researcher: { name:'Researcher', amount:5000,  days:30, interestsLimit:30,  canMessage:true  },
  premium:    { name:'Premium',    amount:10000, days:30, interestsLimit:999, canMessage:true  },
};

r.get('/plans', (_, res) => res.json(PLANS));

r.get('/my', requireAuth, async (req, res) => {
  res.json(await prisma.subscription.findFirst({ where: { userId: req.user.id, status: 'active' }, orderBy: { createdAt: 'desc' } }));
});

r.post('/initialize', requireAuth, requireProfile, async (req, res) => {
  try {
    if (req.user.role !== 'brother') return res.status(403).json({ error: 'Only brothers subscribe' });
    const plan = PLANS[req.body.planKey];
    if (!plan) return res.status(400).json({ error: 'Invalid plan' });
    const resp = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: req.user.email, amount: plan.amount * 100, metadata: { userId: req.user.id, planKey: req.body.planKey } })
    });
    const data = await resp.json();
    if (!data.status) return res.status(400).json({ error: data.message });
    res.json({ authorizationUrl: data.data.authorization_url, reference: data.data.reference });
  } catch(e) { res.status(500).json({ error: e.message }); }
});

r.post('/verify', requireAuth, async (req, res) => {
  try {
    const resp = await fetch(`https://api.paystack.co/transaction/verify/${req.body.reference}`, { headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` } });
    const data = await resp.json();
    if (!data.status || data.data.status !== 'success') return res.status(400).json({ error: 'Payment not successful' });
    const plan = PLANS[data.data.metadata.planKey];
    const expiresAt = new Date(Date.now() + plan.days * 86400000);
    const sub = await prisma.subscription.create({ data: { userId: req.user.id, planName: plan.name, amount: plan.amount, paystackRef: req.body.reference, interestsLimit: plan.interestsLimit, canMessage: plan.canMessage, expiresAt } });
    await prisma.user.update({ where: { id: req.user.id }, data: { subscriptionStatus: 'active', subscriptionExpiresAt: expiresAt } });
    res.json(sub);
  } catch(e) { res.status(500).json({ error: e.message }); }
});

export default r;
