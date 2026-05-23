# Aida — Money Means take-home prototype

**Live:** https://aida-prototype-pi.vercel.app
**Pitch:** [PITCH.md](./PITCH.md)

Aida is Money Means' AI financial coach for Amara — the willing-but-stuck. This is a working prototype for the Product Owner/Engineer take-home (due 25 May 2026).

## What it does

Amara types her stuck moment ("I've got £3,200 sitting in my current account..."). Aida asks 2–3 quick diagnostic questions, triages through the Level 1 → 2 → 3 framework (debt → security → goals), and returns **one specific next move with one specific number** she can act on this week.

## Design principles

1. **One specific number that's hers** — not another article.
2. **Order matters** — Aida always triages debt → emergency fund → investing, regardless of the surface question.
3. **The numbers live in code, not the LLM** — `lib/calculate.ts` computes them; the LLM writes the narrative.
4. **Regulation-safe by construction** — Aida names categories, not products; every output carries the "information, not advice" line.
5. **Voice: warm not cheerful, direct not pushy, asks once not three times.**

## Stack

- Next.js 16 (App Router, Turbopack) + TypeScript + Tailwind v4
- Anthropic SDK — `claude-sonnet-4-6`
- Deployed on Vercel

## Run locally

```bash
echo "ANTHROPIC_API_KEY=sk-ant-..." > .env.local
npm install
npm run dev
# open http://localhost:3000
```

## See also

- [`PITCH.md`](./PITCH.md) — full pitch deck + Loom script + anticipated Q&A
- [`lib/system-prompt.ts`](./lib/system-prompt.ts) — Aida's voice, framework, and guardrails
- [`app/api/diagnose/route.ts`](./app/api/diagnose/route.ts) — the wiring
