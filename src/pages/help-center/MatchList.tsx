import { useEffect, useRef } from "react";
import { useHighlightSearch } from "react-highlight-search";
import type { MatchSnippet } from "./matchSnippet";
import "./matchList.css";

type MatchListType = {
  /** Can be shorter than the number of matches */
  snippets: MatchSnippet[];
};

/**
 * List of the matches, a click on one of them scrolls the article to it.
 * Has to be rendered inside the HighlightSearchProvider.
 */
const MatchList = ({ snippets }: MatchListType) => {
  const { total, current, goTo } = useHighlightSearch();
  const listRef = useRef<HTMLOListElement>(null);

  // Keep the current match visible in the list.
  // scrollIntoView isn't used here: it would also scroll the page, which is already scrolling to the match.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.children[current];
    if (!list || !item) return;

    const listRect = list.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    if (itemRect.top < listRect.top) {
      list.scrollTop -= listRect.top - itemRect.top;
    } else if (itemRect.bottom > listRect.bottom) {
      list.scrollTop += itemRect.bottom - listRect.bottom;
    }
  }, [current, snippets]);

  return (
    <aside
      className={`help-matches ${snippets.length ? "" : "help-matches--empty"}`}
      aria-label="Matches"
    >
      <h3>Matches</h3>
      <p>
        {snippets.length
          ? "Click a match to jump to it"
          : "Start a search to see all matches here"}
      </p>
      {snippets.length > 0 && (
        <ol ref={listRef}>
          {snippets.map(({ termIndex, before, text, after }, index) => (
            <li key={index}>
              <button
                type="button"
                data-term={termIndex}
                aria-current={index === current}
                onClick={() => goTo(index)}
              >
                {before}
                <mark>{text}</mark>
                {after}
              </button>
            </li>
          ))}
        </ol>
      )}
      {total > snippets.length && snippets.length > 0 && (
        <p>
          The first {snippets.length} of {total} matches
        </p>
      )}
    </aside>
  );
};

export { MatchList };
