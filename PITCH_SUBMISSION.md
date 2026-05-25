# Aida prototype: pitch

Abdullah Khanzada
abdullahsk4u1@gmail.com

Prototype: https://aida-prototype-pi.vercel.app

---

## What I built, in two sentences

Amara types her stuck moment, Aida asks three quick diagnostic questions tied to the spending, security, goals framework from the brief, and returns one specific next move with one specific number she can act on this week. The whole experience is built around the brief's central finding: 14% of people act on generic guidance, 76% act on personalised guidance, and Amara doesn't need another article, she needs one specific number that's hers.

## The problem as I understood it

The phrase that locked it for me was "one specific number that's hers." That told me Amara isn't knowledge-blocked. She reads MoneySavingExpert, she follows finance creators, she knows ISAs exist. She's decision-blocked. The persona deck confirms it: 64% of Amaras believe they've missed financial opportunities, 35% blame lack of knowledge, 29% cite low confidence, and 77% say they would act if someone would just tell them what to do.

That last stat is the one I designed for. The 5x gap between 14% and 76% is the entire product opportunity. So the product job isn't "more information." It's compressing five contradictory answers into one specific action she can take in the next week, in a voice that doesn't make her feel stupid.

Three things from the persona deck shaped almost every decision I made:

- **"The willing but stuck."** Amara is motivated. She doesn't need persuading; she needs unblocking.
- **"Competence first. One small win beats a comprehensive plan."** This is a behavioural unlock, not a content one. The product should feel small and doable, not big and aspirational.
- **"She wants to be told, not sold."** The voice is everything. Aida shouldn't sell, suggest, or hedge. She should diagnose, prescribe, and explain.

## My approach from problem to solution

I worked backwards from the final card on the screen. If Amara only takes one thing away, what is it? One sentence diagnosing her situation, one specific number with one specific action, and one short explanation of why this and not something else. Everything before that card exists to compute that screen.

From there I asked: what is the absolute minimum I need to know to produce a result that's actually hers? Three things, because the brief's framework has three levels (debt, security, goals), and the right next move depends on which level she's blocked at. So Aida asks one question per level. Three cards, each skippable, because the persona deck is full of "I'm not sure" as an answer.

I picked a card flow over an open chat very deliberately. ChatGPT-style chat is what Amara has already tried and bounced off. Free-text invites more contradictory answers and more friction. Cards constrain the surface, force one decision per screen, and respect the brief's rule that Aida asks once, not three times.

The voice register came from the persona deck and from aida.finance. Warm, not cheerful. Direct, not pushy. Asks once, not three times. No financial jargon unless she's explaining it. No exclamation marks. No "Great question!" No emojis. I codified about a dozen of these rules and pressure-tested the output against each one across multiple scenarios.

The regulatory line came straight from the brief: Aida can educate, frame, model, and prompt. She cannot tell Amara to buy a specific product. I translated that into a hard rule: Aida names categories ("an easy-access savings account paying around 4.5%") and explains what to compare on, but she does not name banks. Every output also carries an "information, not regulated advice" line as a constant, because Amara should always be able to see what kind of help she's getting.

## What I'd build first, what I'd build later, and what I chose not to build

**Built in V1:** the diagnostic loop end to end. The landing screen with the free-text stuck moment, the three diagnostic questions, and the result card with diagnosis, the specific number, cost of inaction in pounds, three actionable how-to bullets, an expandable "why this, not something else" section, stated assumptions, and the regulation disclosure. Mobile-first, because Amara is mobile-first.

**Pushed to V2:**

- **Persistent sessions and accounts.** Aida remembering you adds value, but it adds an onboarding step, and onboarding is the exact friction point Amaras drop out of.
- **Open Banking.** Connecting the bank gets you better data, but typical drop-off on bank-connect flows is 40 to 60%. Forcing it in V1 would lose the Amaras who are most stuck. My rule for when it lands: the self-report flow stays as the express lane forever. Open Banking is how we make the second visit faster, not the first.
- **Multi-turn deep dives** ("explain ISAs more"). Adds value, but it reintroduces the "five contradictory answers" problem the product is trying to solve. I'd rather Aida stay sharp at one question well done.

**Chose not to build, and I don't think we ever should:**

- **Specific product recommendations.** That's the regulatory line and the brand integrity line. Naming a bank is what every finfluencer does, and Amara doesn't trust them.
- **Gamification, streaks, scores.** The persona deck is explicit that Amara wants competence, not points. Streaks reward returning, not deciding. Different psychology, wrong intervention.
- **Comparison tables.** They are the exact thing Amara hates. Recreating them inside the product would be a self-own.

The "never" list is the strongest signal of what I actually took from the brief. Most prototypes ship with comparison tables.

## Inputs, output, smallest useful version

**Inputs.** One free-text stuck moment, plus three button answers, each of which can be skipped:

1. Any debt you're paying interest on right now?
2. Could you cover a surprise bill from savings without panicking?
3. What were you hoping this money could do?

**Output Amara walks away with.** A single card with seven elements:

1. A one-sentence diagnosis ("Your foundations are mostly in place; your safety net is the gap").
2. The specific number with action ("Move £1,920 of your £3,200 into an easy-access savings account paying around 4.5%").
3. Cost of inaction in pounds per year ("Sitting at 0.1% vs 4.5% on £1,920 is about £84 a year you're leaving on the table"). This came directly from the persona deck's "What she wishes for" list: "the cost of doing nothing, in pounds."
4. Three actionable how-to bullets: where to look, what to compare on, roughly how long it will take.
5. An expandable "Why this, not something else" section. This is the trust mechanic. Amara has been burned by finfluencers; showing the reasoning, not just the answer, is what separates a coach from a salesperson.
6. A "What I'm assuming" panel that names every assumption Aida made when info was missing. This is also a trust mechanic: it makes the product legible instead of magical.
7. A regulation disclosure footer.

**Smallest useful version.** What's deployed. If I had to cut one section it would be the cost of inaction, because Amara could derive it herself with the rate. Everything else is load-bearing. Cutting the assumptions panel breaks the graceful-degradation behaviour. Cutting the "why this, not something else" section costs trust on first contact. Cutting the disclosure costs the regulatory position.

## Friction points I expected and how I handled them

**Cold start: she stares at the textarea and doesn't know what to type.** Mitigated with a prefilled example and a "use this example" link.

**The third question is at the limit.** Three questions is already at the edge of the brief's "ask once, not three times." A fourth tips it. So Aida triages with whatever inputs she has, even if some are skipped, and states her assumptions out loud rather than asking for more.

**The skip-everything branch.** If Amara skips every question, the failure mode is the product giving a generic, useless answer or refusing to answer at all. I tested this. Aida defaults to the safest assumption (a thin emergency fund, no debt), says so explicitly, and still gives a specific number. She tells Amara how the answer changes if her reality differs. Skip should never equal dead-end.

**Trust on first contact.** Two mitigations. The "Why this, not something else" expandable shows the reasoning, not just the answer, for users who don't trust an AI on first try. The regulation disclosure makes the safety position legible: Aida tells you what she can and cannot do, instead of pretending the question doesn't exist. Both lean into honesty rather than away from it, because Amara has already been over-promised to.

**Open Banking, in V2.** When it goes in, the self-report flow stays as the express lane forever. Open Banking is how we make the second visit faster, not the first. Making Amara connect a bank to get her first answer would lose us the Amaras who are most stuck.

## How I'd measure whether this is working

**For Amara (does it actually help her?):**

- **Completion rate**: the percentage of users who reach the next-move card from the landing screen. If this is low, the product is asking too much.
- **Intent-to-act**: a thumbs up or down on the card with the question "would you do this?". Target above 60% yes.
- **7-day return**: a proxy for whether the answer felt trustworthy enough to come back to.
- **Confidence delta**: a one-question survey before and after the flow, measuring whether the product moves the brief's "competence first" claim.

**For Money Means (does it work as a business?):**

Two metrics matter most, and they're paired. One says we're succeeding at the mission. One says the business can afford to.

**Cost-to-serve per completed session.** The brief opens with the average UK adviser breaking even at a £180,000 portfolio, while the Amaras Money Means serves sit on £2-40k. That gap is the whole company. It only closes if Aida's cost-to-serve is roughly two orders of magnitude below the human benchmark. I'd track this as cost per *completed* session rather than per call, because an incomplete session costs the same and produces no value: activation and unit economics turn out to be the same problem viewed two ways.

**The advice-gap proof point.** Percentage of users with portfolios under £40k who reach a personalised next step. This is the metric that proves Money Means is serving the people the industry has structurally locked out. It is the advice gap closing, measured in a single number, and it's the one I'd put on the wall.

Below those: conversion to the Pro tier, per the aida.finance pricing model.

If I had to be accountable to one composite metric, it would be intent-to-act multiplied by 7-day return. Both have to be true. One without the other means we're either entertaining or unmemorable, and neither is what Amara needs.

## The one thing I'd want to test with a real Amara before scaling

I'd test the "one specific number" claim itself, with five to eight moderated sessions with real Amaras, before we scale anything.

Three questions I want answered:

1. Do they believe the number, or does it feel made up?
2. Do they actually do the thing within seven days? (Self-reported, then a check-in.)
3. If they don't, what stopped them: the number, the trust, the action itself, or something we didn't model?

What it tells me: whether the 14% to 76% acting rate the brief cites is real for this product format, or whether personalisation plus actionability still needs a third ingredient I haven't built. Possible candidates: social proof, an accountability nudge, or an in-product walkthrough of doing the action itself.

If fewer than 40% act within seven days, the product hypothesis is wrong, and V2 should rebuild around the missing ingredient rather than add more features. This is the cheapest learning step I can imagine, and it gates everything that comes after. The worst version of this product is one that performs well in a demo but doesn't shift behaviour in real life.

## Honest reflection: what I'd do differently and what I'm unsure about

A few things I'd revisit with more time:

**The diagnostic flow is three hardcoded questions in the same order every time.** A better version would adapt based on Amara's opening text. If she opens with "I'm £8,000 in credit card debt", the emergency fund question is wasted; Aida should jump to debt clearance. I cut this for time, but it's a clear V1.1 improvement.

**The expense assumption is hardcoded.** I assumed £320 a week in essentials, the middle of Amara's bracket. A real version asks Amara to confirm before computing the move, or pulls a bracket from postcode and income once onboarding lands. The assumption is fine for a demo but wouldn't survive a real user whose expenses are double or half.

**No "back" button on the question cards.** Small UX cost, would be a fifteen-minute fix.

**The voice is 90% there, not 100%.** It holds the rules well across the three scenarios I tested: no exclamation marks, no over-reassurance, no jargon without explanation. But Aida occasionally over-explains in the "Why this, not something else" section. I'd do another pass with a copywriter, and I'd want to A/B test whether tightening that section helps or hurts trust.

**One thing I'm genuinely uncertain about: the regulatory line I drew.** My read of the brief is that naming a category ("easy-access savings account paying around 4.5%") and explaining what to compare on counts as framing and modelling, not recommendation. Naming a specific bank would cross the line. I'm reasonably confident in that, but a finance SME might pull the line tighter, and I'd want to draw it with someone qualified before any real launch.

**What I'd want to learn from the workshop.** Whether the framing of the diagnostic questions is right for the SMEs you'd ask Aida to defend. The boiler-died question for emergency fund is intentional (concrete, not jargon), but I'd want to know whether it's the right concrete example or whether something else would land more reliably across age and life-stage.

**What surprised me about working through this brief.** I came in expecting most of the time to go on the build. It didn't. The hard work was reading the persona deck closely, internalising the framework, and getting the voice right. Once those three were clear, everything else followed. That's a useful thing to know about myself going into a product role.
