"use client";

const TRY_TICKERS = ["BA", "NVDA", "TSLA", "SMCI", "META"] as const;

interface TickerRibbonProps {
  current: string;
  disabled?: boolean;
  onPick: (ticker: string) => void;
}

/**
 * Horizontal ticker ribbon under the nameplate (Hollywood Factory reference).
 * Verified Dec 13 facts on the left, one-tap tickers on the right.
 * Scrolls inside itself so it never widens the page at 390px.
 */
export default function TickerRibbon({ current, disabled, onPick }: TickerRibbonProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
      <div className="ribbon-scroll flex min-w-0 items-stretch overflow-x-auto border-b border-rule font-mono text-[0.7rem] uppercase tracking-wider">
        <span className="flex shrink-0 items-center gap-2 border-r border-rule py-2 pr-3">
          <span className="text-ink/60">Dec 13 run</span>
          <span className="font-semibold">BA</span>
          <span className="bg-ink px-1 text-paper">422,877 tok</span>
        </span>
        <span className="flex shrink-0 items-center gap-2 border-r border-rule px-3 py-2">
          <span className="text-ink/60">Trimmed</span>
          <span className="font-semibold text-redline">0%</span>
        </span>
        <span className="flex shrink-0 items-center gap-2 border-r border-rule px-3 py-2">
          <span className="text-ink/60">RAG chunks</span>
          <span className="font-semibold">0</span>
        </span>
        <span className="flex shrink-0 items-center gap-2 border-r border-rule px-3 py-2">
          <span className="text-ink/60">10-Ks / call</span>
          <span className="font-semibold">5</span>
        </span>
        <span className="flex shrink-0 items-center gap-2 border-r border-rule px-3 py-2">
          <span className="text-ink/60">Try</span>
        </span>
        {TRY_TICKERS.map((t) => (
          <button
            key={t}
            type="button"
            disabled={disabled}
            onClick={() => onPick(t)}
            aria-pressed={current === t}
            className={`shrink-0 border-r border-rule px-3 py-2 font-semibold transition-colors duration-150 hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:opacity-50 ${
              current === t ? "bg-ink text-paper" : ""
            }`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
