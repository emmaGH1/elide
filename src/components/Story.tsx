"use client";

import { useEffect, useRef } from "react";
import { CORPUS } from "./field";

// Worked example from the verified live run on 13 Dec 2026 (evidence/status/J2-savant-live.json).
const QUOTE =
  "“A significant portion of our customer financing portfolio, which is comprised of financing receivables and operating lease equipment, is concentrated among certain customers and in distinct geographic regions.”";
const YEARS = ["FY2021", "FY2022", "FY2023", "FY2024", "FY2025"];
const FILINGS = [
  { fy: "FY2021", tokens: "107,807", url: "https://www.sec.gov/Archives/edgar/data/12927/000001292722000010/ba-20211231.htm" },
  { fy: "FY2022", tokens: "96,751", url: "https://www.sec.gov/Archives/edgar/data/12927/000001292723000007/ba-20221231.htm" },
  { fy: "FY2023", tokens: "95,077", url: "https://www.sec.gov/Archives/edgar/data/12927/000001292724000010/ba-20231231.htm" },
  { fy: "FY2024", tokens: "103,629", url: "https://www.sec.gov/Archives/edgar/data/12927/000001292725000015/ba-20241231.htm" },
  { fy: "FY2025", tokens: "104,784", url: "https://www.sec.gov/Archives/edgar/data/12927/000162828026004357/ba-20251231.htm" },
];
const FY2025_URL = FILINGS[4].url;

interface Cell {
  x: number;
  y: number;
  ch: string;
  d: number;
  z: number;
}

function useCutScroll(
  cutRef: React.RefObject<HTMLElement | null>,
  quoteRef: React.RefObject<HTMLParagraphElement | null>,
  yearsRef: React.RefObject<HTMLDivElement | null>,
  asciiRef: React.RefObject<HTMLCanvasElement | null>,
) {
  useEffect(() => {
    const cut = cutRef.current;
    const quote = quoteRef.current;
    const yearsEl = yearsRef.current;
    const ac = asciiRef.current;
    if (!cut || !quote || !yearsEl || !ac) return;
    const words = Array.from(quote.querySelectorAll<HTMLSpanElement>(".w"));
    const yrs = Array.from(yearsEl.querySelectorAll<HTMLSpanElement>(":scope > span"));
    let cells: Cell[] = [];
    let lastK = -1;
    let k = 0;

    const build = () => {
      let seed = 3;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const W = ac.clientWidth;
      const H = ac.clientHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      ac.width = Math.round(W * dpr);
      ac.height = Math.round(H * dpr);
      ac.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cw = 8.4;
      const ch = 15;
      const cols = Math.ceil(W / cw);
      const rows = Math.ceil(H / ch);
      const txt = CORPUS.join(" ").toUpperCase();
      cells = [];
      for (let r = 0; r < rows; r++)
        for (let q = 0; q < cols; q++) {
          const dx = (q * cw - W / 2) / (W / 2);
          const dy = (r * ch - H / 2) / (H / 2);
          cells.push({ x: q * cw, y: r * ch + 11, ch: txt[(r * cols + q) % txt.length], d: Math.sqrt(dx * dx * 0.7 + dy * dy * 1.3), z: rnd() });
        }
      lastK = -1;
      paint();
    };

    const paint = () => {
      const kk = Math.round(k * 50) / 50;
      if (kk === lastK) return;
      lastK = kk;
      const c = ac.getContext("2d");
      if (!c) return;
      c.clearRect(0, 0, ac.clientWidth, ac.clientHeight);
      c.font = '12px ui-monospace, "SFMono-Regular", Menlo, "DejaVu Sans Mono", monospace';
      for (const e of cells) {
        let a = 0.05 + 0.07 * Math.max(0, 1 - e.d * 0.9);
        let chr = e.ch;
        const eat = kk * 1.9 - e.d * 0.9 - e.z * 0.5;
        if (eat > 0.35) continue;
        if (eat > 0) {
          chr = e.z > 0.5 ? "." : ":";
          a *= 1.6;
        }
        if (chr === " ") continue;
        c.fillStyle = `rgba(30,60,200,${a.toFixed(3)})`;
        c.fillText(chr, e.x, e.y);
      }
    };

    const onScroll = () => {
      const r = cut.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      const yi = Math.min(4, Math.floor((p * 5) / 0.4));
      yrs.forEach((y, i) => {
        y.classList.toggle("on", i === yi && yi < 4);
        y.classList.toggle("gone", i === 4 && yi >= 4);
      });
      k = Math.max(0, Math.min(1, (p - 0.4) / 0.4));
      const n = Math.round(k * words.length);
      words.forEach((w, i) => w.classList.toggle("x", i < n));
      cut.classList.toggle("done", k >= 1);
      paint();
    };

    build();
    onScroll();
    const ro = new ResizeObserver(build);
    ro.observe(ac);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [cutRef, quoteRef, yearsRef, asciiRef]);
}

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fmt = (n: number) => `$${n.toLocaleString("en-US")}M`;
    const io = new IntersectionObserver(
      (es) => {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / 400);
          el.textContent = fmt(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <strong ref={ref}>${value.toLocaleString("en-US")}M</strong>;
}

export default function Story() {
  const cutRef = useRef<HTMLElement | null>(null);
  const quoteRef = useRef<HTMLParagraphElement | null>(null);
  const yearsRef = useRef<HTMLDivElement | null>(null);
  const asciiRef = useRef<HTMLCanvasElement | null>(null);
  useCutScroll(cutRef, quoteRef, yearsRef, asciiRef);

  return (
    <div className="story">
      <section className="cut" id="cut" ref={cutRef} aria-label="What gets cut">
        <div className="pin">
          <canvas className="ascii" ref={asciiRef} aria-hidden="true" />
          <p className="where">Boeing’s 10-K, Item 1A, risk factors</p>
          <div className="years" ref={yearsRef}>
            {YEARS.map((y) => (
              <span key={y} aria-label={y}>
                <i className="fy">FY20</i>
                <i className="ap">’</i>
                {y.slice(-2)}
              </span>
            ))}
          </div>
          <p className="quote" ref={quoteRef}>
            {QUOTE.split(" ").map((w, i) => (
              <span className="w" key={i}>
                {w}{" "}
              </span>
            ))}
          </p>
          <div className="status">
            <span className="a">Printed in every annual report from 2021 to 2024. Keep scrolling.</span>
            <span className="b">In the report filed 30 January 2026, this sentence is gone.</span>
          </div>
        </div>
      </section>

      <section className="still" id="still" aria-label="What stays">
        <div className="wrap">
          <div className="two">
            <h2>
              The warning left the front. The money stayed in <span className="filing">Note 11.</span>
            </h2>
            <p className="lede">
              A missing paragraph is only half a finding. Elide reads the financial notes of the same filing and checks
              whether the exposure behind the warning is still on the books.
            </p>
          </div>
          <div className="ledger">
            <div>
              <CountUp value={15229} />
              <span>in aircraft financing commitments, still listed in Item 7</span>
              <a href={FY2025_URL} target="_blank" rel="noopener noreferrer">
                Open the FY2025 10-K
              </a>
            </div>
            <div>
              <CountUp value={11904} />
              <span>of that committed to customers rated below investment grade</span>
            </div>
            <div>
              <CountUp value={241} />
              <span>of operating lease equipment, $170M of it in 777s</span>
            </div>
          </div>
        </div>
      </section>

      <section className="how" id="how" aria-label="How it reads">
        <div className="wrap">
          <div className="two">
            <h2>
              You can’t search for a sentence that <span className="filing">isn’t there.</span>
            </h2>
            <p className="lede">
              Search tools fetch the pages that look relevant, and a deleted warning has no page to fetch. So Elide skips
              search and hands SubQ Savant all five filings, front to back, in a single request.
            </p>
          </div>
          <div className="filings">
            {FILINGS.map((f, i) => (
              <a key={f.fy} className={`f${i === 4 ? " latest" : ""}`} href={f.url} target="_blank" rel="noopener noreferrer">
                <div>
                  <div className="fy">{f.fy}</div>
                  <div className="lines" aria-hidden="true">
                    <i />
                    <i />
                    <i className={i === 4 ? "gap" : "k"} />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
                <div className="tok">
                  {f.tokens}
                  <small>tokens read</small>
                </div>
              </a>
            ))}
          </div>
          <table className="receipt-table">
            <tbody>
              <tr>
                <th scope="row">Tokens in one call</th>
                <td>423,050</td>
              </tr>
              <tr>
                <th scope="row">Share of any filing trimmed</th>
                <td>0%</td>
              </tr>
              <tr>
                <th scope="row">Ticker to cited findings</th>
                <td>52 seconds</td>
              </tr>
              <tr>
                <th scope="row">Cost of the call</th>
                <td>
                  $0.04 on Savant <s>$0.88 to $1.30 on dense models</s>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
