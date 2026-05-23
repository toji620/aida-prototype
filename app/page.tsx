"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { QuestionCard } from "@/components/QuestionCard";
import { NextMoveCard, type AidaOutput } from "@/components/NextMoveCard";
import type {
  DebtAnswer,
  EmergencyFundAnswer,
  IntentAnswer,
} from "@/lib/calculate";

type Stage = "landing" | "q1" | "q2" | "q3" | "loading" | "result" | "error";

interface Answers {
  stuckMoment: string;
  debt?: DebtAnswer;
  emergencyFund?: EmergencyFundAnswer;
  intent?: IntentAnswer;
}

const PLACEHOLDER = "I've got £3,200 sitting in my current account. I know it's stupid, but I don't know what to do with it.";

export default function Home() {
  const [stage, setStage] = useState<Stage>("landing");
  const [answers, setAnswers] = useState<Answers>({ stuckMoment: "" });
  const [output, setOutput] = useState<AidaOutput | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const beginFlow = () => {
    if (!answers.stuckMoment.trim()) return;
    setStage("q1");
  };

  const handleQ1 = (value: DebtAnswer) => {
    setAnswers((a) => ({ ...a, debt: value }));
    setStage("q2");
  };

  const handleQ2 = (value: EmergencyFundAnswer) => {
    setAnswers((a) => ({ ...a, emergencyFund: value }));
    setStage("q3");
  };

  const handleQ3 = async (value: IntentAnswer) => {
    const finalAnswers = { ...answers, intent: value };
    setAnswers(finalAnswers);
    setStage("loading");

    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stuckMoment: finalAnswers.stuckMoment,
          debt: finalAnswers.debt ?? "skip",
          emergencyFund: finalAnswers.emergencyFund ?? "skip",
          intent: value,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Something went wrong on our side.");
        setStage("error");
        return;
      }

      setOutput(data.output as AidaOutput);
      setStage("result");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Network error.");
      setStage("error");
    }
  };

  const reset = () => {
    setAnswers({ stuckMoment: "" });
    setOutput(null);
    setErrorMsg("");
    setStage("landing");
  };

  return (
    <main className="min-h-screen flex flex-col items-center px-5 py-10 sm:py-16">
      <div className="w-full max-w-xl">
        <Header />

        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-[0_2px_24px_-8px_rgba(44,1,77,0.08)] border border-purple/5">
          {stage === "landing" && (
            <div className="animate-fade-up">
              <h1 className="font-serif text-3xl sm:text-[34px] text-purple leading-tight mb-4">
                What's on your mind?
              </h1>
              <p className="text-purple-soft text-[15px] leading-relaxed mb-6">
                Tell me what's stuck. I'll ask two or three quick things and give
                you one specific next step you can take this week.
              </p>

              <textarea
                value={answers.stuckMoment}
                onChange={(e) =>
                  setAnswers((a) => ({ ...a, stuckMoment: e.target.value }))
                }
                placeholder={PLACEHOLDER}
                rows={5}
                className="w-full rounded-2xl border border-purple/15 bg-cream/50 px-5 py-4 text-purple placeholder:text-purple-soft/60 focus:outline-none focus:border-coral focus:bg-white transition resize-none text-[15px] leading-relaxed"
              />

              <button
                onClick={beginFlow}
                disabled={!answers.stuckMoment.trim()}
                className="mt-5 w-full bg-purple hover:bg-purple-mid disabled:bg-purple/30 disabled:cursor-not-allowed text-white py-4 rounded-2xl font-medium transition active:scale-[0.99]"
              >
                Let's look at it
              </button>

              <button
                onClick={() => {
                  setAnswers({ stuckMoment: PLACEHOLDER });
                }}
                className="mt-4 w-full text-purple-soft hover:text-purple text-xs underline underline-offset-4 decoration-purple-soft/30"
              >
                Use Amara's example (£3,200 scenario)
              </button>
            </div>
          )}

          {stage === "q1" && (
            <QuestionCard<DebtAnswer>
              step={1}
              totalSteps={3}
              preamble="Quick check before we go further —"
              question="Any debt you're paying interest on right now? Credit cards, overdraft, anything like that."
              options={[
                { value: "none", label: "No, I'm clear on that" },
                { value: "some", label: "Yes, I'm paying interest on something" },
              ]}
              onAnswer={handleQ1}
            />
          )}

          {stage === "q2" && (
            <QuestionCard<EmergencyFundAnswer>
              step={2}
              totalSteps={3}
              question="If your boiler died tomorrow, could you cover it from savings without panicking?"
              options={[
                { value: "yes", label: "Yes, I'd be fine" },
                { value: "tight", label: "Tight, but I'd manage" },
                { value: "no", label: "No, that would hurt" },
              ]}
              onAnswer={handleQ2}
            />
          )}

          {stage === "q3" && (
            <QuestionCard<IntentAnswer>
              step={3}
              totalSteps={3}
              question="And this money — what were you hoping it could do for you?"
              options={[
                { value: "not_sure", label: "Honestly, not sure" },
                { value: "save_for_something", label: "Save for something specific" },
                { value: "just_grow", label: "Just grow rather than sit there" },
              ]}
              onAnswer={handleQ3}
            />
          )}

          {stage === "loading" && (
            <div className="py-16 flex flex-col items-center text-center animate-fade-up">
              <div className="w-3 h-3 rounded-full bg-coral animate-pulse mb-5" />
              <p className="font-serif text-xl text-purple mb-1">
                Working out your next move…
              </p>
              <p className="text-purple-soft text-sm">Should take a few seconds.</p>
            </div>
          )}

          {stage === "result" && output && (
            <NextMoveCard output={output} onReset={reset} />
          )}

          {stage === "error" && (
            <div className="animate-fade-up">
              <p className="font-serif text-xl text-purple mb-3">
                Something went wrong on my end.
              </p>
              <p className="text-purple-soft text-sm mb-6">{errorMsg}</p>
              <button
                onClick={reset}
                className="w-full bg-purple hover:bg-purple-mid text-white py-4 rounded-2xl font-medium transition"
              >
                Start over
              </button>
            </div>
          )}
        </div>

        <p className="text-center text-[11px] text-purple-soft mt-8 px-4 leading-relaxed">
          A take-home prototype for Money Means. Aida educates and frames — she
          can't recommend a specific product yet.
        </p>
      </div>
    </main>
  );
}
