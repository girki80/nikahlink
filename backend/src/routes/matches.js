import { Router } from 'express';
import prisma from '../lib/prisma.js';
import { requireAuth, requireProfile, requireSubscription } from '../middleware/auth.js';

const r = Router();

r.get('/', requireAuth, requireProfile, requireSubscription, async (req, res) => {
  try {
    const { ageMin, ageMax, sect, tribe, city, maritalStatus, page = 1, limit = 20 } = req.query;
    const where = { isApproved: true, gender: 'female' };
    if (ageMin || ageMax) { where.age = {}; if (ageMin) where.age.gte = +ageMin; if (ageMax) where.age.lte = +ageMax; }
    if (sect) where.sect = sect;
    if (tribe) where.tribe = { contains: tribe, mode: 'insensitive' };
    if (city) where.city = { contains: city, mode: 'insensitive' };
    if (maritalStatus) where.maritalStatus = maritalStatus;
    const skip = (page - 1) * limit;
    const [profiles, total] = await Promise.all([
      prisma.profile.findMany({ where, skip: +skip, take: +limit, orderBy: { approvedAt: 'desc' } }),
      prisma.profile.count({ where })
    ]);
    const safe = profiles.map(p => ({ ...p, waliName: null, waliPhone: null, waliEmail: null }));
    res.json({ profiles: safe, pagination: { total, page: +page, pages: Math.ceil(total / limit) } });
  } catch(e) { res.status(500).json({ error: e.message }); }
});

export default r;
