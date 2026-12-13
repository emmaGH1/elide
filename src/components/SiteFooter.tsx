"use client";

import Mark from "./Mark";
import WordField from "./WordField";

const FOOT_FIELD = { seed: 5, dome: 34, vx: 0.3, rx: 0.09 };
const footHeight = (w: number) => (w < 900 ? 180 : 300);

export default function SiteFooter({ onStart }: { onStart: () => void }) {
  return (
    <section className="end on-blue" id="end" aria-label="Run an audit">
      <div className="wrap cta">
        <h2>Pick a company. Read everything it filed.</h2>
        <div>
          <p>Any US ticker. The last five annual reports, every page, in one call.</p>
          <button type="button" className="nav-cta" onClick={onStart}>
            Audit a company
          </button>
        </div>
      </div>
      <footer className="wrap footer">
        <div className="brand">
          <a className="mark" href="#top">
            <Mark />
            Elide
          </a>
          <p className="tagline">Reads every page, so nothing a company stops saying goes unread.</p>
        </div>
        <div>
          <h3>Elide</h3>
          <ul>
            <li><a href="#top">Run an audit</a></li>
            <li><a href="#cut">What gets cut</a></li>
            <li><a href="#still">What stays</a></li>
            <li><a href="#how">How it reads</a></li>
          </ul>
        </div>
        <div>
          <h3>Sources</h3>
          <ul>
            <li><a href="https://www.sec.gov/edgar/search/" target="_blank" rel="noopener noreferrer">SEC EDGAR</a></li>
            <li><a href="https://www.sec.gov/Archives/edgar/data/12927/000162828026004357/ba-20251231.htm" target="_blank" rel="noopener noreferrer">Boeing FY2025 10-K</a></li>
            <li><a href="https://docs.subq.ai" target="_blank" rel="noopener noreferrer">SubQ Savant docs</a></li>
          </ul>
        </div>
        <div>
          <h3>The run</h3>
          <ul>
            <li><a href="#how">423,050 tokens, one call</a></li>
            <li><a href="#how">0% of any filing trimmed</a></li>
            <li><a href="#how">$0.04 per audit</a></li>
          </ul>
        </div>
      </footer>
      <div className="wrap legal">
        <span>Not investment advice. Read the filing.</span>
        <span>Built on SubQ Savant 1.4</span>
      </div>
      <WordField className="field" options={FOOT_FIELD} height={footHeight} />
    </section>
  );
}
