import { useState } from "react";
import {
  HighlightSearchProvider,
  HighlightSearchWrapper,
  useHighlightSearch,
} from "react-highlight-search";

// A click on a match scrolls the article to it
const MatchList = () => {
  const { matches, current, goTo } = useHighlightSearch();

  return (
    <ol>
      {matches.map((match, index) => (
        <li key={index}>
          <button aria-current={index === current} onClick={() => goTo(index)}>
            {match.text}
          </button>
        </li>
      ))}
    </ol>
  );
};

const ArticleExample = () => {
  const [value, setValue] = useState("");
  const [isWholeWord, setIsWholeWord] = useState(false);

  return (
    <HighlightSearchProvider
      // An array searches for several terms, a RegExp works too
      searchString={value.split(",").map((term) => term.trim())}
      searchMinLength={3}
      debounceMs={300}
      ignoreCase
      // "cafe" also finds "café"
      ignoreAccents
      wordMatch={isWholeWord ? "word" : "anywhere"}
      scrollToActive={{ block: "center", behavior: "smooth" }}
    >
      <input value={value} onChange={(e) => setValue(e.target.value)} />
      <label>
        <input
          type="checkbox"
          checked={isWholeWord}
          onChange={(e) => setIsWholeWord(e.target.checked)}
        />
        Whole words
      </label>
      <MatchList />

      <HighlightSearchWrapper as="article">
        <h3>Invoices and refunds</h3>
        {/* "new invoice" is found, even though a part of it is bold */}
        <p>
          Café Aurora sends a <b>new</b> invoice every month.
        </p>
      </HighlightSearchWrapper>
    </HighlightSearchProvider>
  );
};

export { ArticleExample };

/*
  A color for every term, in a CSS file. Safari shows matches with <span> tags,
  so it needs the same styles for the class.

  ::highlight(hlsearch-term-0) { background-color: royalblue; }
  .hlsearch-term-0 { background-color: royalblue; }

  ::highlight(hlsearch-term-1) { background-color: seagreen; }
  .hlsearch-term-1 { background-color: seagreen; }
*/
