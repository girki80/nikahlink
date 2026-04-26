# NikahLink Deployment
GitHub Desktop → Neon → Render

## Step 1 — GitHub Desktop
1. Open GitHub Desktop
2. File → Add Local Repository → select the nikahlink folder
3. Says "not a repo" → click "create a repository" → name: nikahlink → Create
4. Click Publish repository → Publish Repository

## Step 2 — Neon (database)
1. neon.tech → New Project → name: nikahlink
2. Copy your Connection string from the dashboard

## Step 3 — Render
1. render.com → New → Web Service → connect nikahlink repo
2. Settings:
   - Root Directory:  backend
   - Build Command:   npm install && npx prisma generate && npx prisma migrate deploy && node prisma/seed.js && npm run build
   - Start Command:   npm start
   - Plan:            Free

3. Environment Variables (add all 6):
   - DATABASE_URL         → your Neon connection string
   - JWT_SECRET           → any long random string (50+ chars)
   - PAYSTACK_SECRET_KEY  → from dashboard.paystack.com Settings API Keys
   - CLIENT_URL           → https://nikahlink.onrender.com
   - SELF_URL             → https://nikahlink.onrender.com
   - NODE_VERSION         → 20

4. Click Create Web Service → wait 4 min → visit https://nikahlink.onrender.com

## Admin Login (created automatically by seed)
Email:    admin@nikahlink.com
Password: NikahLink@Admin2025

Change the password in prisma/seed.js before deploying if you want a custom one.

## Paystack Webhook
dashboard.paystack.com → Settings → Webhooks:
https://nikahlink.onrender.com/api/webhooks/paystack

## Future code changes
GitHub Desktop → commit → Push origin → Render auto-redeploys
