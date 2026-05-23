import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { AIDA_SYSTEM_PROMPT } from "@/lib/system-prompt";
import {
  computeNumbers,
  parseCashAmount,
  routeLevel,
  type DebtAnswer,
  type EmergencyFundAnswer,
  type IntentAnswer,
  type UserContext,
} from "@/lib/calculate";

export const runtime = "nodejs";
export const maxDuration = 30;

interface DiagnoseRequest {
  stuckMoment: string;
  debt: DebtAnswer;
  emergencyFund: EmergencyFundAnswer;
  intent: IntentAnswer;
}

interface AidaOutput {
  diagnosis: string;
  level: 1 | 2 | 3;
  next_move_title: string;
  next_move_specific: string;
  cost_of_inaction: string;
  how_to_do_it: string[];
  why_this_not_else: string;
  assumptions: string[];
  disclosure: string;
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY not configured on the server." },
      { status: 500 }
    );
  }

  let body: DiagnoseRequest;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.stuckMoment || typeof body.stuckMoment !== "string") {
    return NextResponse.json(
      { error: "stuckMoment is required." },
      { status: 400 }
    );
  }

  const ctx: UserContext = {
    stuckMoment: body.stuckMoment,
    cashAmount: parseCashAmount(body.stuckMoment),
    debt: body.debt ?? "skip",
    emergencyFund: body.emergencyFund ?? "skip",
    intent: body.intent ?? "skip",
  };

  const numbers = computeNumbers(ctx);
  const routedLevel = routeLevel(ctx);

  const userMessage = [
    `Stuck moment: ${ctx.stuckMoment}`,
    "",
    "Answers from the diagnostic flow:",
    `- Interest-bearing debt: ${labelDebt(ctx.debt)}`,
    `- Could cover a surprise bill from savings without panicking: ${labelEmergency(ctx.emergencyFund)}`,
    `- What she wants this money to do: ${labelIntent(ctx.intent)}`,
    "",
    "Numbers I've already computed (use these — don't invent new ones):",
    `- Cash sitting idle: £${numbers.cashAmount.toLocaleString("en-GB")}`,
    `- Recommended amount to move to easy-access savings: £${numbers.amountToMove.toLocaleString("en-GB")}`,
    `- Keep in current account for bills: £${numbers.keepInCurrent.toLocaleString("en-GB")}`,
    `- Six-week emergency fund target (assuming ~£${numbers.weeklyExpensesAssumption}/week essentials): £${numbers.emergencyFundTarget.toLocaleString("en-GB")}`,
    `- Opportunity cost on the £${numbers.amountToMove.toLocaleString("en-GB")} at ~4.5% vs ~0.1%: about £${numbers.opportunityCostPerYear}/year`,
    `- The framework Level she's currently blocked at: Level ${routedLevel}`,
    "",
    "Respond with the JSON object only.",
  ].join("\n");

  const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  try {
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1500,
      system: AIDA_SYSTEM_PROMPT,
      messages: [{ role: "user", content: userMessage }],
    });

    const textBlock = response.content.find((b) => b.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      return NextResponse.json(
        { error: "No text response from model." },
        { status: 502 }
      );
    }

    const raw = textBlock.text.trim();
    const jsonText = extractJson(raw);
    let parsed: AidaOutput;
    try {
      parsed = JSON.parse(jsonText) as AidaOutput;
    } catch (err) {
      return NextResponse.json(
        {
          error: "Model did not return valid JSON.",
          raw,
          parseError: err instanceof Error ? err.message : String(err),
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      output: parsed,
      computed: numbers,
      routedLevel,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: `Model call failed: ${message}` },
      { status: 502 }
    );
  }
}

// Strip markdown code fences if the model wrapped the JSON.
function extractJson(raw: string): string {
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  if (fenced) return fenced[1].trim();
  return raw;
}

function labelDebt(answer: DebtAnswer): string {
  switch (answer) {
    case "none":
      return "None — no interest-bearing debt right now.";
    case "some":
      return "Yes — she's paying interest on something (credit card, overdraft, etc).";
    case "skip":
    default:
      return "Skipped / not sure — assume she's clear of interest-bearing debt.";
  }
}

function labelEmergency(answer: EmergencyFundAnswer): string {
  switch (answer) {
    case "yes":
      return "Yes — she could cover a surprise bill from savings without panicking.";
    case "tight":
      return "Tight — she could cover it but it would hurt.";
    case "no":
      return "No — she doesn't have a buffer for a surprise bill.";
    case "skip":
    default:
      return "Skipped — assume the buffer is thin (safest default).";
  }
}

function labelIntent(answer: IntentAnswer): string {
  switch (answer) {
    case "not_sure":
      return "Not sure — she hasn't decided what this money is for.";
    case "save_for_something":
      return "Save for something specific (no timeline given).";
    case "just_grow":
      return "Just wants it to grow rather than sit.";
    case "skip":
      return "Skipped.";
    default:
      return answer; // free-text response
  }
}
