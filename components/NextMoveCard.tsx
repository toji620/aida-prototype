"use client";

import { useState } from "react";

export interface AidaOutput {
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

const LEVEL_LABEL: Record<1 | 2 | 3, string> = {
  1: "Level 1 · Spending & debt",
  2: "Level 2 · Security",
  3: "Level 3 · Goals & long-term",
};

interface NextMoveCardProps {
  output: AidaOutput;
  onReset: () => void;
}

export function NextMoveCard({ output, onReset }: NextMoveCardProps) {
  const [whyOpen, setWhyOpen] = useState(false);

  return (
    <div className="animate-fade-up">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-coral/12 mb-5">
        <span className="w-1.5 h-1.5 rounded-full bg-coral" />
        <span className="text-xs tracking-[0.12em] uppercase text-coral-deep font-semibold">
          {LEVEL_LABEL[output.level]}
        </span>
      </div>

      <p className="text-purple text-base leading-relaxed mb-8">
        {output.diagnosis}
      </p>

      <div className="bg-purple text-white rounded-2xl p-6 sm:p-7 mb-6 shadow-[0_8px_30px_-12px_rgba(44,1,77,0.4)]">
        <p className="text-xs tracking-[0.16em] uppercase text-gold mb-3 font-semibold">
          Your next move
        </p>
        <h2 className="font-serif text-2xl sm:text-[28px] leading-tight mb-4">
          {output.next_move_title}
        </h2>
        <p className="text-white/90 text-base leading-relaxed">
          {output.next_move_specific}
        </p>
      </div>

      <div className="border-l-2 border-coral pl-4 mb-7">
        <p className="text-[11px] tracking-[0.16em] uppercase text-coral-deep font-semibold mb-1.5">
          Cost of doing nothing
        </p>
        <p className="text-purple text-sm leading-relaxed">
          {output.cost_of_inaction}
        </p>
      </div>

      <div className="mb-7">
        <p className="text-[11px] tracking-[0.16em] uppercase text-purple-soft font-semibold mb-3">
          How to actually do this
        </p>
        <ul className="space-y-2.5">
          {output.how_to_do_it.map((step, i) => (
            <li key={i} className="flex gap-3 text-purple text-[15px] leading-relaxed">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-cream-deep text-purple text-xs font-semibold flex items-center justify-center mt-0.5">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={() => setWhyOpen((v) => !v)}
        className="w-full text-left mb-5 group"
      >
        <div className="flex items-center justify-between py-3 px-4 rounded-xl bg-cream-deep/60 hover:bg-cream-deep transition">
          <span className="text-sm font-medium text-purple">
            Why this, not something else
          </span>
          <span
            className={`text-purple text-lg transition-transform ${whyOpen ? "rotate-180" : ""}`}
            aria-hidden
          >
            ⌄
          </span>
        </div>
        {whyOpen && (
          <p className="px-4 pt-3 pb-1 text-sm text-purple/85 leading-relaxed">
            {output.why_this_not_else}
          </p>
        )}
      </button>

      {output.assumptions && output.assumptions.length > 0 && (
        <div className="mb-6 px-4 py-3 rounded-xl border border-dashed border-purple/15">
          <p className="text-[11px] tracking-[0.14em] uppercase text-purple-soft font-semibold mb-1.5">
            What I'm assuming
          </p>
          <ul className="space-y-1">
            {output.assumptions.map((a, i) => (
              <li key={i} className="text-xs text-purple-soft leading-relaxed">
                — {a}
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="text-[11px] text-purple-soft leading-relaxed border-t border-purple/10 pt-4 mb-6">
        {output.disclosure}
      </p>

      <button
        onClick={onReset}
        className="w-full text-sm text-purple-soft hover:text-purple py-3 underline underline-offset-4 decoration-purple-soft/30 hover:decoration-purple"
      >
        Ask Aida something else
      </button>
    </div>
  );
}
