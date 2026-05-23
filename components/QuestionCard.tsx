"use client";

interface Option<T extends string> {
  value: T;
  label: string;
}

interface QuestionCardProps<T extends string> {
  step: number;
  totalSteps: number;
  preamble?: string;
  question: string;
  options: Option<T>[];
  skipLabel?: string;
  onAnswer: (value: T) => void;
}

export function QuestionCard<T extends string>({
  step,
  totalSteps,
  preamble,
  question,
  options,
  skipLabel = "Rather not say",
  onAnswer,
}: QuestionCardProps<T>) {
  return (
    <div className="animate-fade-up">
      <p className="text-xs tracking-[0.18em] text-purple-soft uppercase mb-3">
        Question {step} of {totalSteps}
      </p>

      {preamble && (
        <p className="text-purple-soft text-sm mb-2 italic">{preamble}</p>
      )}

      <h2 className="font-serif text-2xl sm:text-3xl text-purple leading-snug mb-7">
        {question}
      </h2>

      <div className="flex flex-col gap-2.5">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onAnswer(opt.value)}
            className="text-left px-5 py-4 rounded-xl border border-purple/15 bg-white hover:border-coral hover:bg-coral/5 active:scale-[0.99] transition text-purple font-medium"
          >
            {opt.label}
          </button>
        ))}
        <button
          onClick={() => onAnswer("skip" as T)}
          className="text-left px-5 py-3 mt-1 text-purple-soft hover:text-purple text-sm underline underline-offset-4 decoration-purple-soft/30 hover:decoration-purple"
        >
          {skipLabel}
        </button>
      </div>

      <StepDots step={step} total={totalSteps} />
    </div>
  );
}

function StepDots({ step, total }: { step: number; total: number }) {
  return (
    <div className="flex gap-1.5 mt-10">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`h-1.5 rounded-full transition-all ${
            i < step ? "w-6 bg-coral" : "w-1.5 bg-purple/20"
          }`}
        />
      ))}
    </div>
  );
}
