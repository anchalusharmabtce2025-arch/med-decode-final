# 🏥 MedBuddy v2.0 — Deployment Guide

## 📁 Project Structure
```
medbuddy-deploy/
├── frontend/          ← Deploy to VERCEL
│   ├── src/
│   │   ├── main.jsx
│   │   └── MedBuddy.jsx   ← Main React app
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   ├── vercel.json
│   └── .env.example       ← Copy to .env.local
│
└── backend/           ← Deploy to RENDER
    ├── server.js          ← Express API server
    ├── package.json
    ├── render.yaml        ← Render config
    └── .env.example       ← Set in Render dashboard
```

---

## 🚀 Step 1 — Deploy Backend to Render

1. Push the `backend/` folder to a GitHub repo
2. Go to https://render.com → **New Web Service**
3. Connect your GitHub repo
4. Set these settings:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Node version:** 18+
5. Add Environment Variables in Render dashboard:
   ```
   OPENROUTER_API_KEY = sk-or-YOUR_KEY_HERE
   FRONTEND_URL       = https://your-app.vercel.app  (fill after step 2)
   ```
6. Enable **Persistent Disk** (1GB, mount at `/opt/render/project/src/data`)
7. Deploy → copy your Render URL (e.g. `https://medbuddy-backend.onrender.com`)

---

## 🚀 Step 2 — Deploy Frontend to Vercel

1. Push the `frontend/` folder to a GitHub repo
2. Go to https://vercel.com → **New Project** → Import repo
3. Framework: **Vite**
4. Add Environment Variables in Vercel dashboard:
   ```
   VITE_API_URL            = https://your-backend.onrender.com
   VITE_ANTHROPIC_API_KEY  = sk-ant-YOUR_ANTHROPIC_KEY_HERE
   ```
5. Deploy → copy your Vercel URL
6. Go back to Render → update `FRONTEND_URL` with your Vercel URL

---

## 🔑 Where to Get API Keys

| Key | Where to get |
|-----|-------------|
| `OPENROUTER_API_KEY` | https://openrouter.ai/keys (free tier available) |
| `VITE_ANTHROPIC_API_KEY` | https://console.anthropic.com/settings/keys |

---

## 🛠 Local Development

### Backend
```bash
cd backend
cp .env.example .env      # fill in your keys
npm install
npm run dev               # runs on http://localhost:3000
```

### Frontend
```bash
cd frontend
cp .env.example .env.local  # fill in keys + set VITE_API_URL=http://localhost:3000
npm install
npm run dev               # runs on http://localhost:5173
```

---

## ✅ Features in v2.0
- 🔐 Login / Signup
- 🌍 EN / हि / ગુ language toggle
- 🌙 Dark / Light mode
- 🏠 Landing hero page
- 🚨 Emergency family alert
- 💰 Monthly expense tracker
- 📅 Refill calendar (auto from AI)
- 🎙️ Audio session analysis
- 📷 Medicine photo recognition
- 📊 Animated progress bar
- 📱 Mobile responsive
