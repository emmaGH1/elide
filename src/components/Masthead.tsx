/** Boxed broadsheet nameplate. Compact on phone so the audit form stays above the fold. */
export default function Masthead() {
  return (
    <header className="mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6 lg:pt-6">
      <div className="flex items-end justify-between gap-4">
        <p className="kicker hidden min-w-0 text-ink/70 md:block">
          Vol. I · No. 1
          <br />
          SEC EDGAR · Form 10-K · Item 1A
        </p>

        <div className="mx-auto min-w-0 border border-ink px-5 py-1.5 text-center sm:px-10 sm:py-2.5">
          <h1 className="font-serif text-[1.85rem] font-semibold uppercase leading-none tracking-[0.28em] sm:text-5xl">
            <span className="sr-only">Elide</span>
            <span aria-hidden="true" className="relative inline-block pl-[0.28em]">
              Elide
              <span className="absolute left-[0.05em] right-[-0.05em] top-[55%] h-[2px] bg-redline sm:h-[3px]" />
            </span>
          </h1>
          <p className="mt-1 font-serif text-[0.7rem] italic leading-tight text-ink/70 sm:text-sm">
            The risks they quietly stopped reporting
          </p>
        </div>

        <p className="kicker hidden min-w-0 text-right text-ink/70 md:block">
          One call · Zero rationing
          <br />
          SubQ Savant 1.4
        </p>
      </div>
      <div className="rule-double mt-3 sm:mt-4" />
    </header>
  );
}
