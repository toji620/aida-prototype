# Aida — Pitch

**Prototype:** https://aida-prototype-pi.vercel.app
**Repo:** this folder
**Author:** Abdullah Khanzada (`abdullahsk4u1@gmail.com`)
**Task:** Money Means · Product Owner/Engineer take-home

---

## The 15-minute walkthrough (8 slides)

Use this as your speaker outline. Either present these as plain markdown, paste them into Pitch / Slides, or read them over a Loom of the live prototype.

---

### Slide 1 — The Amara moment

> "I've got £3,200 sitting in my current account. I know it's stupid, but I don't know what to do with it. Every time I try to look it up I get five contradictory answers and close the tab."

This is not a knowledge problem. Amara reads MoneySavingExpert. She follows finance creators. She knows ISAs exist. The problem is **decision paralysis**, not information scarcity. The product job is to compress five contradictory answers into one specific action she can take this week.

**Talking point:** I treated this as a coaching problem, not a content problem.

---

### Slide 2 — The number that decides everything

> **14%** act on generic guidance · **76%** act on personalised guidance

Persona deck adds: **77% of Amaras would act if someone would just tell them what to do.**

That 5x gap is the entire product hypothesis. Everything I built is in service of moving Amara from "more articles" to "one specific number that's hers." If the prototype doesn't deliver that, nothing else matters.

**Talking point:** I anchored every scope decision on this stat. If a feature didn't increase the probability of *one specific personalised number landing*, I cut it.

---

### Slide 3 — Why a card flow, not a chat

I considered open chat (most natural for an "AI adviser"). Cut it. Three reasons:

1. **The persona deck says she wants to be told, not sold.** Free-text chat asks more questions; cards ask once and move on.
2. **Chat invites more contradictory answers.** Cards constrain the surface and force Aida to commit to one move.
3. **Demo legibility.** In a 15-min review, a card flow shows the framework. Chat shows whatever the LLM happened to say that minute.

I kept free-text where it actually helps — the opening "what's on your mind" — and gated everything else.

**Talking point:** This is the friction trade-off I'd want to test (see slide 7).

---

### Slide 4 — How Aida triages (the framework)

The brief gave me the framework. I made it the architecture:

```
Level 1 — Spending & debt        (any interest-bearing debt? → handle this first)
Level 2 — Security               (emergency fund, insurance gaps)
Level 3 — Goals & long-term      (investing, pensions, property)
```

Aida always triages in this order, regardless of the surface question. The £3,200 scenario looks like a Level 3 question ("where should I put it?"). When emergency fund is thin, the next move is Level 2 — the deposit, not the investment.

The most important architectural decision: **routing happens in deterministic code, not in the LLM.** The LLM writes the narrative; my code decides which Level she's blocked at and computes the £ numbers. That's the regulation-safety layer and the hallucination-safety layer in the same move.

**File reference:** `lib/calculate.ts` (the maths), `lib/system-prompt.ts` (the voice + framework), `app/api/diagnose/route.ts` (the wiring).

---

### Slide 5 — Live demo (run all three scenarios)

Run these from the live prototype.

**Scenario A — the brief verbatim** (£3,200, no debt, tight emergency fund, not sure)
- Routes to **Level 2**
- Specific number: **£1,920** to easy-access at ~4.5%
- Opportunity cost: **~£84/year** in lost interest
- Three actionable how-to steps + transparent reasoning + regulation disclosure

**Scenario B — the brief with debt** ("should I open an ISA?" + has debt)
- Routes to **Level 1** despite the ISA question
- Aida ignores the surface question and says "pay down the debt first"
- Quote from the actual output: *"Putting money into an ISA while carrying a high-interest balance is mathematically backwards."*
- This is the brief's core "order matters" requirement, working

**Scenario C — graceful degradation** (all three diagnostic questions skipped)
- Aida states her assumptions out loud
- Defaults to Level 2 (safest universal next step)
- Still gives a specific number, doesn't dodge

**Talking point:** The demo is the proof. Three different inputs, three different routes, the same voice.

---

### Slide 6 — Scope cuts (what I deliberately didn't build)

**Not in V1:**
- **Open Banking connection.** ~40–60% drop-off rate is normal. V1 sidesteps with a single self-reported number. When OB lands, the self-report flow stays as the express lane.
- **Persistent sessions / accounts.** Adds onboarding friction; this is the persona's exact drop-off point.
- **Multi-turn explanation ("explain ISAs more").** Adds value but recreates the "five contradictory answers" problem.

**Never building:**
- **Product-specific recommendations** ("open a Chase saver"). Regulatory line — Aida names categories, not products.
- **Gamification / scores / streaks.** Research says Amara wants competence, not points. Different need.
- **Comparison tables.** Recreates the exact problem we're solving.

**Talking point:** The cuts are louder than the features. I think this is where I add the most value as a PM.

---

### Slide 7 — The one thing I'd test with a real Amara before scaling

**Test: do users actually do the thing within 7 days?**

Five to eight moderated sessions with real Amaras. Three questions I want to answer:

1. Do they **believe** the number, or does it feel made-up?
2. Do they **do it** in the next 7 days? (Self-reported then check-in.)
3. If not — what stopped them? Trust, time, the action itself, or something we didn't model?

What it tells me: whether the 14% → 76% acting rate is real for this format, or whether personalisation + actionability still need a third ingredient (social proof, accountability, in-product guidance through *doing* the action). If <40% act, the product hypothesis is wrong and we rebuild around the missing ingredient, not around more features.

**Talking point:** This is the cheapest possible learning step. If it works, we know V2 should harden the same loop. If it doesn't, V1 was the wrong primitive.

---

### Slide 8 — How I'd measure success

**For Amara (does it actually help?):**
- Completion rate (landing → next-move card)
- Intent-to-act thumb (target: >60% yes)
- 7-day return (proxy for trust)
- Confidence delta (1-question survey, pre/post)

**For Money Means (does it work as a business?):**
- Cost per completed session (LLM cost ÷ completions). Target: <£0.10 to make Amara's price point work.
- The advice-gap proof point: % of users with portfolios <£40k who reach a personalised next step. This is the metric that says we're serving the people the industry locked out.
- Conversion to Pro tier (per aida.finance pricing).

**The one I'd be most accountable to:** intent-to-act × 7-day return. Both have to be true for the product hypothesis to hold.

---

### Honest reflection — what I'd do differently with more time

- **The diagnostic flow is 3 questions hardcoded.** Real version: the system prompt picks which questions to ask based on the opening text. Skipped because it adds complexity without changing the demo.
- **The numbers calculator is deliberately simplistic.** I parsed a £ amount and assumed £320/week essential expenses. A real version pulls a sensible bracket from postcode/income (after onboarding) or asks for the number when needed.
- **I'd want a "back" button on the question cards.** I cut it for time; one user thumb-fumble loses the flow.
- **The voice could be tighter.** It's 90% there. I'd do another pass with a real copywriter — Aida occasionally over-explains.
- **No analytics wired up.** For a real V1 I'd want PostHog / Vercel Analytics in before launch so the success metrics on slide 8 are measurable from day one.

---

## Loom script (3 minutes) — alternative to live demo

> **00:00** "Hi, this is Abdullah. I built Aida for the Money Means take-home. Two minutes on what's on the screen, then I'll show you the three scenarios."
>
> **00:15** Landing — "Amara opens the app and types her stuck moment. I prefilled the £3,200 from the brief. Hit 'Let's look at it'."
>
> **00:40** Q1 — "Aida asks once, not three times. Quick check on debt — this is Level 1 of the framework. 'No, I'm clear on that.'"
>
> **01:00** Q2 — "Emergency fund check. The boiler question is intentional — it's concrete, not jargon. 'Tight, but I'd manage.'"
>
> **01:20** Q3 — "And what's the money for. She picks 'Honestly, not sure' — Aida handles that gracefully."
>
> **01:40** Result — "Here's the payoff. One sentence diagnosis. The Level chip tells her which layer of the framework is blocked. The specific move: £1,920 to easy-access at 4.5%. Cost of inaction in pounds. Three actionable how-to bullets. The 'why this, not else' expandable — that's the regulation transparency. And the disclosure footer."
>
> **02:30** "Now watch what happens when she has debt instead." (Reset, run scenario B.) "Same input format, but she answers 'yes I have debt' — Aida routes to Level 1. ISA question disappears. Debt clearance is the next move."
>
> **02:55** "That's the demo. Pitch deck has the rest."

---

## Anticipated Q&A

**"How is this different from ChatGPT giving the same answer?"**
ChatGPT will give five contradictory answers depending on how you phrase it. Aida triages through a fixed framework, computes the number in code (not in the LLM), and stops at one move. The LLM writes the narrative; the maths is deterministic.

**"Aren't you regulating-by-implication when you name an account category?"**
This is the line I'd want a finance SME to draw with me. My read of the brief: "she can educate, frame, model, and prompt. She cannot tell Amara to buy a specific product." Naming a *category* ("easy-access savings account paying ~4.5%") and explaining what to compare on is framing/modelling. Naming a specific bank is a recommendation. I've drawn the line at the second one. Happy to be wrong.

**"What if the user's reality doesn't match your £320/week assumption?"**
Aida states the assumption out loud in the "What I'm assuming" panel and tells the user how the number changes if their numbers differ. Better than asking for monthly expenses upfront and adding two more questions to the flow.

**"Why Anthropic and not OpenAI?"**
Voice control. Claude follows complex multi-rule system prompts more reliably than GPT-4 in my testing. The Aida voice has ~12 rules (no emojis, no jargon, no over-celebration, etc.) and Claude held them across all three scenarios without me babysitting the output.

**"How would you scale this past Amara?"**
Personas 2–7 in the deck are the roadmap. The framework (Level 1→2→3) is universal; the *defaults* and *opportunity-cost calculations* change per persona. Same architecture, different parameters.

**"Cost per session?"**
At Sonnet 4.6 pricing, each diagnostic call is roughly £0.005–0.01. Well under the £0.10 target. If we add memory and multi-turn, that goes up — that's where the unit economics conversation starts.

**"What about hallucinated numbers?"**
The numbers don't come from the LLM. They're computed in `lib/calculate.ts` from the user's inputs and a small set of macro constants (rates, weekly expense assumption). The LLM gets those numbers in its prompt and references them in narrative. It can't invent a different number because it's looking at the one I gave it.

---

## File map

```
aida-prototype/
├── app/
│   ├── api/diagnose/route.ts    ← Anthropic call, response shaping
│   ├── globals.css              ← Money Means palette tokens
│   ├── layout.tsx               ← Inter + cream bg
│   └── page.tsx                 ← State machine: landing → Q1 → Q2 → Q3 → result
├── components/
│   ├── Header.tsx               ← The "A" logo from the persona deck
│   ├── QuestionCard.tsx         ← Reusable question card with skip
│   └── NextMoveCard.tsx         ← The result card (the whole product, really)
├── lib/
│   ├── calculate.ts             ← The deterministic numbers
│   └── system-prompt.ts         ← Aida's voice, framework, guardrails
└── PITCH.md                     ← this file
```
