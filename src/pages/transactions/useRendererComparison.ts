import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Renderer } from "react-highlight-search";

type RendererTimes = Record<Renderer, number>;

/** What the page has to show during the comparison */
type ComparisonStep = {
  renderer: Renderer;
  /** false - the matches are cleared before the next measurement */
  isSearching: boolean;
};

// The median of several runs hides the random delays of the browser
const COMPARISON_RUNS = 5;

/**
 * Waits until the browser has painted the last changes and returns how long the frame took (styles, layout, paint).
 * The idle time before the frame isn't included: it depends on the refresh rate of the screen, not on the search.
 */
const waitForPaint = () =>
  new Promise<number>((resolve) => {
    requestAnimationFrame(() => {
      const start = performance.now();
      // The timeout runs after the frame
      setTimeout(() => resolve(performance.now() - start));
    });
  });

const getMedian = (values: number[]) =>
  values.toSorted((a, b) => a - b)[Math.floor(values.length / 2)];

/**
 * Runs the current search several times with each renderer and measures the time until the matches are painted.
 * Every run starts without matches, otherwise the time would include removing the previous ones.
 * Call markSearched from onMatchData of the provider and reset when the terms or the content change.
 */
const useRendererComparison = () => {
  const [step, setStep] = useState<ComparisonStep | null>(null);
  const [times, setTimes] = useState<RendererTimes | null>(null);
  // Changes when the running comparison has to stop
  const runId = useRef(0);
  const onSearched = useRef<(() => void) | null>(null);

  const stop = useCallback(() => {
    runId.current += 1;
    onSearched.current = null;
  }, []);

  useEffect(() => stop, [stop]);

  const reset = useCallback(() => {
    stop();
    setStep(null);
    setTimes(null);
  }, [stop]);

  const isClearing = step !== null && !step.isSearching;

  const markSearched = useCallback(() => {
    // Clearing the matches is reported by the provider too
    if (isClearing) return;

    onSearched.current?.();
    onSearched.current = null;
  }, [isClearing]);

  const compare = async () => {
    reset();
    const id = runId.current;
    const measured: Record<Renderer, number[]> = { highlight: [], span: [] };

    for (let run = 0; run < COMPARISON_RUNS; run++) {
      for (const renderer of ["highlight", "span"] as const) {
        flushSync(() => setStep({ renderer, isSearching: false }));
        // The second frame is for what the first one has left: the measurement starts on an idle page
        await waitForPaint();
        await waitForPaint();
        if (id !== runId.current) return;

        const searched = new Promise<number>((resolve) => {
          onSearched.current = () => resolve(performance.now());
        });
        const start = performance.now();
        flushSync(() => setStep({ renderer, isSearching: true }));
        const searchTime = (await searched) - start;
        const paintTime = await waitForPaint();
        if (id !== runId.current) return;

        measured[renderer].push(searchTime + paintTime);
      }
    }

    setTimes({
      highlight: getMedian(measured.highlight),
      span: getMedian(measured.span),
    });
    setStep(null);
  };

  return { step, isClearing, times, compare, reset, markSearched };
};

export { COMPARISON_RUNS, useRendererComparison, type RendererTimes };
