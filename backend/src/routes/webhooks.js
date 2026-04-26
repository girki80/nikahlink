import { Router } from 'express';
import express from 'express';
import crypto from 'crypto';
import prisma from '../lib/prisma.js';

const r = Router();

r.post('/paystack', express.raw({ type: 'application/json' }), async (req, res) => {
  try {
    const hash = crypto.createHmac('sha512', process.env.PAYSTACK_SECRET_KEY || '').update(req.body).digest('hex');
    if (hash !== req.headers['x-paystack-signature']) return res.status(401).send('Invalid signature');
    const event = JSON.parse(req.body);
    if (event.event === 'charge.success') {
      const { userId } = event.data.metadata || {};
      if (userId) await prisma.user.update({ where: { id: userId }, data: { subscriptionStatus: 'active' } }).catch(() => {});
    }
    res.sendStatus(200);
  } catch { res.sendStatus(500); }
});

export default r;
