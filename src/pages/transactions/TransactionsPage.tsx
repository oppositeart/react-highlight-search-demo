import { useCallback, useState } from "react";
import { HighlightSearchProvider, type Renderer } from "react-highlight-search";
import { createTransactions } from "../../api/mockTransactions";
import {
  SEARCH_SETTINGS,
  SearchExamples,
  SearchPanel,
  useSearchField,
} from "../../common/search";
import { RendererSwitch } from "./RendererSwitch";
import { defaultRenderer, isHighlightSupported } from "./rendererSupport";
import { TransactionsTable } from "./TransactionsTable";
import { COMPARISON_RUNS, useRendererComparison } from "./useRendererComparison";
import "./transactionsPage.css";

const TRANSACTION_COUNT = 1000;

const examples = [
  { title: "Thousands of matches", value: "2026, paid, card, tx-" },
  { title: "One customer", value: "maria rossi" },
];

const TransactionsPage = () => {
  const [transactions] = useState(() => createTransactions(TRANSACTION_COUNT));
  const [renderer, setRenderer] = useState(defaultRenderer);
  const { value, setValue, terms, isSearching, status, markSearched } =
    useSearchField();
  const comparison = useRendererComparison();
  const { step, reset, markSearched: markCompared } = comparison;

  const changeValue = (newValue: string) => {
    reset();
    setValue(newValue);
  };

  // The measured times stay: they are about the same search
  const changeRenderer = (newRenderer: Renderer) => {
    if (step) reset();
    setRenderer(newRenderer);
  };

  const handleMatchData = useCallback(() => {
    markSearched();
    markCompared();
  }, [markSearched, markCompared]);

  return (
    <>
      <h2>Transactions</h2>

      {/* No debounce here: the search runs on every key press */}
      <HighlightSearchProvider
        {...SEARCH_SETTINGS}
        debounceMs={0}
        searchString={comparison.isClearing ? [] : terms}
        renderer={step?.renderer ?? renderer}
        onMatchData={handleMatchData}
      >
        <SearchPanel
          value={value}
          // The matches come and go during the comparison, so the status would only flicker
          status={step ? "idle" : status}
          label="Search transactions"
          placeholder="Search transactions, e.g. refunded, card"
          onChange={changeValue}
        />

        <div className="transactions-controls">
          <SearchExamples
            examples={examples}
            onSelect={(example) => changeValue(example.value)}
          />
          <div className="transactions-toolbar">
            <RendererSwitch
              value={step?.renderer ?? renderer}
              times={comparison.times}
              onChange={changeRenderer}
            />
            {isHighlightSupported && (
              <button
                type="button"
                disabled={!isSearching || step !== null}
                onClick={comparison.compare}
              >
                {step ? "Comparing…" : "Compare speed"}
              </button>
            )}
          </div>
          <p aria-live="polite">
            {transactions.length.toLocaleString("en-US")} rows.{" "}
            {comparison.times
              ? `Time of one search with painting, median of ${COMPARISON_RUNS} runs.`
              : "Highlight API is faster in Chrome, span tags are faster in Safari and are the default there."}
          </p>
        </div>

        <TransactionsTable transactions={transactions} />
      </HighlightSearchProvider>
    </>
  );
};

export { TransactionsPage };
