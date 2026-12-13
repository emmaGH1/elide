"use client";

import { useEffect, useRef } from "react";
import { paintField, type Clearing, type FieldOptions } from "./field";

interface WordFieldProps {
  options: FieldOptions;
  /** Height in px for a given width. */
  height: (width: number) => number;
  className?: string;
  onPaint?: (clearing: Clearing, width: number, height: number) => void;
}

export default function WordField({ options, height, className, onPaint }: WordFieldProps) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const onPaintRef = useRef(onPaint);
  onPaintRef.current = onPaint;

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    let raf = 0;
    let lastW = -1;
    const draw = () => {
      const W = cv.parentElement?.clientWidth ?? window.innerWidth;
      if (W === lastW) return;
      lastW = W;
      const H = height(W);
      const clearing = paintField(cv, W, H, options);
      onPaintRef.current?.(clearing, W, H);
    };
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      lastW = -1;
      schedule();
    });
    schedule();
    const ro = new ResizeObserver(schedule);
    if (cv.parentElement) ro.observe(cv.parentElement);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
    // options and height are static per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
