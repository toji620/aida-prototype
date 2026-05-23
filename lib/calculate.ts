// Deterministic helpers. The LLM writes narrative; this writes numbers.

const ASSUMED_WEEKLY_EXPENSES = 320; // ~£1,400/month — middle of Amara's £25–45k bracket
const EMERGENCY_FUND_WEEKS = 6;
const CURRENT_ACCOUNT_RATE = 0.001; // 0.1%
const EASY_ACCESS_TARGET_RATE = 0.045; // ~4.5% — accurate for UK as of 2026

export type DebtAnswer = "none" | "some" | "skip";
export type EmergencyFundAnswer = "yes" | "tight" | "no" | "skip";
export type IntentAnswer = "not_sure" | "save_for_something" | "just_grow" | "skip" | string;

export interface UserContext {
  stuckMoment: string;
  cashAmount: number; // parsed from stuck moment, or default
  debt: DebtAnswer;
  emergencyFund: EmergencyFundAnswer;
  intent: IntentAnswer;
}

export function parseCashAmount(stuckMoment: string): number {
  // Look for £X,XXX or £X patterns. Default to £3,200 (the brief scenario).
  const match = stuckMoment.match(/£\s*([\d,]+(?:\.\d{1,2})?)/);
  if (match) {
    const cleaned = match[1].replace(/,/g, "");
    const value = parseFloat(cleaned);
    if (!Number.isNaN(value) && value > 0) return value;
  }
  return 3200;
}

export function emergencyFundTarget(): number {
  return ASSUMED_WEEKLY_EXPENSES * EMERGENCY_FUND_WEEKS;
}

export function opportunityCostPerYear(amount: number): number {
  return Math.round(amount * (EASY_ACCESS_TARGET_RATE - CURRENT_ACCOUNT_RATE));
}

// Decide which Level is the next move, given user answers.
export function routeLevel(ctx: UserContext): 1 | 2 | 3 {
  if (ctx.debt === "some") return 1;
  if (ctx.emergencyFund === "no" || ctx.emergencyFund === "tight") return 2;
  // If she skipped emergency fund, default to Level 2 (safest assumption).
  if (ctx.emergencyFund === "skip") return 2;
  return 3;
}

// Numbers the LLM should reference. Computed in code so they can't be hallucinated.
export function computeNumbers(ctx: UserContext) {
  const fundTarget = emergencyFundTarget();
  const amountToMove =
    ctx.emergencyFund === "yes"
      ? Math.round(ctx.cashAmount * 0.8) // foundations sorted — move most of it to work
      : Math.min(fundTarget, ctx.cashAmount); // build the fund first

  return {
    cashAmount: ctx.cashAmount,
    amountToMove,
    keepInCurrent: Math.max(0, ctx.cashAmount - amountToMove),
    emergencyFundTarget: fundTarget,
    opportunityCostPerYear: opportunityCostPerYear(amountToMove),
    weeklyExpensesAssumption: ASSUMED_WEEKLY_EXPENSES,
    easyAccessRate: EASY_ACCESS_TARGET_RATE,
    currentAccountRate: CURRENT_ACCOUNT_RATE,
  };
}

export type ComputedNumbers = ReturnType<typeof computeNumbers>;
