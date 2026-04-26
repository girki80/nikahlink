import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import authRoutes         from './routes/auth.js';
import profileRoutes      from './routes/profiles.js';
import matchRoutes        from './routes/matches.js';
import interestRoutes     from './routes/interests.js';
import conversationRoutes from './routes/conversations.js';
import subscriptionRoutes from './routes/subscriptions.js';
import notificationRoutes from './routes/notifications.js';
import adminRoutes        from './routes/admin.js';
import webhookRoutes      from './routes/webhooks.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app  = express();
const PORT = process.env.PORT || 5000;

// Webhooks need raw body — before json middleware
app.use('/api/webhooks', webhookRoutes);

app.use(cors({ origin: process.env.CLIENT_URL || '*', credentials: true }));
app.use(express.json());

app.use('/api/auth',          authRoutes);
app.use('/api/profiles',      profileRoutes);
app.use('/api/matches',       matchRoutes);
app.use('/api/interests',     interestRoutes);
app.use('/api/conversations', conversationRoutes);
app.use('/api/subscriptions', subscriptionRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/admin',         adminRoutes);

app.get('/api/health', (_, res) => res.json({ status: 'ok', timestamp: new Date() }));

// Serve built React frontend
const dist = path.join(__dirname, '../../frontend/dist');
app.use(express.static(dist));
app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) return res.status(404).json({ error: 'Not found' });
  res.sendFile(path.join(dist, 'index.html'));
});

// Self-ping to keep Render free tier awake
if (process.env.SELF_URL) {
  setInterval(() => fetch(process.env.SELF_URL + '/api/health').catch(() => {}), 14 * 60 * 1000);
  console.log('Self-ping active →', process.env.SELF_URL);
}

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

app.listen(PORT, () => console.log(`NikahLink running on :${PORT}`));
