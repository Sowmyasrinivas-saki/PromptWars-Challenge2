# VoteSmart India 🗳️

**AI-Powered Indian Election Companion**

Your intelligent guide to understanding Indian elections — voter registration, eligibility, election day procedures, EVM voting, and results.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 🏗️ Build for Production

```bash
npm run build
```

The `/dist` folder is ready to deploy.

## ☁️ Deploy to Netlify

1. Push this project to GitHub
2. Connect your repo to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy!

Or drag and drop the `/dist` folder to [netlify.com/drop](https://app.netlify.com/drop).

## 🔌 API

Uses **OpenRouter** with the `google/gemma-3-27b-it:free` model. No billing required. Key is hardcoded in `src/lib/api.ts`.

## 🎨 Features

- 🇮🇳 Indian tricolor premium UI (saffron/white/green + Ashoka blue)
- 💬 AI chat powered by Gemma 3 27B via OpenRouter
- 📊 Smart response formatter (StepCards, BulletLists, FollowUpBoxes)
- 📱 Fully mobile responsive with slide-in sidebar
- 📋 Copy-to-clipboard with toast notifications
- 🔄 Clear chat with suggestion cards empty state
- ⌨️ Auto-growing textarea with character counter
- ✨ Smooth fade-up animations

## 📁 Stack

- React 18 + TypeScript
- Tailwind CSS
- Vite
- Sonner (toasts)
- Lucide React (icons)

## 📜 ECI Resources Referenced

- voters.eci.gov.in
- NVSP Portal
- Voter Helpline App
- 1950 Helpline
- Form 6, 6A, 8

---

*Made for Indian citizens · Powered by Election Commission of India data*
