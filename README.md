# J.A.R.V.I.S. — Marvel Intelligence System

> *"Good day. All systems nominal."*

A purpose-built MCU chatbot styled as Tony Stark's **J.A.R.V.I.S.** AI — built for the Thinkly Labs Software Engineering assessment.

🔴 **[Live Demo →](https://your-vercel-url.vercel.app)**

---

## What I Built

A chatbot that knows everything about the Marvel Cinematic Universe — characters, storylines, Infinity Stones, the Multiverse Saga, film timelines, and more. The entire UI is themed as a **Stark Industries HUD interface**, giving it a purpose-built feel rather than a generic chat wrapper.

### Why Marvel?

I'm a genuine MCU fan. Picking a topic I care about meant I could evaluate the AI's responses critically, write a rich system prompt, and design an experience that feels cohesive — not just slapped together.

---

## Features

- **JARVIS persona** — Llama 3.3 70B prompted to respond as Tony Stark's AI with dry wit and MCU expertise
- **Iron Man HUD aesthetic** — Orbitron font, arc reactor animation, scanline overlay, corner brackets
- **Suggested questions** — 10 curated MCU queries for the empty state
- **Loading / Error / Empty states** — All three handled with themed UI
- **Markdown-lite rendering** — Bold, italic, inline code parsed from AI responses
- **Responsive** — Works on mobile and desktop
- **Keyboard UX** — Enter to send, Shift+Enter for newline

---

## Tech Stack

- **React + Vite**
- **CSS Modules**
- **Groq API** (llama-3.3-70b-versatile) — Free, fast, no quota issues
- **Google Fonts** — Orbitron + Rajdhani
- **Vercel**

---

## Running Locally

```bash
git clone https://github.com/yourusername/jarvis-marvel-bot
cd jarvis-marvel-bot
npm install
echo "VITE_GROQ_API_KEY=gsk_your_key_here" > .env
npm run dev
```

## Getting a Free Groq API Key

1. Go to [console.groq.com](https://console.groq.com)
2. Sign up with Google
3. Sidebar → **API Keys** → **Create API Key**
4. Copy and paste into your `.env` file

## Deploying to Vercel

Set `VITE_GROQ_API_KEY` in Vercel Environment Variables, then:

```bash
vercel
```

---

*Built by Sumit Gupta for Thinkly Labs SWE Assessment*