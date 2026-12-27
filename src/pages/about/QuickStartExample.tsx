import { useState } from "react";
import { HighlightSearchWrapper } from "react-highlight-search";

const QuickStartExample = () => {
  const [searchString, setSearchString] = useState("");
  const [total, setTotal] = useState(0);

  return (
    <>
      <input
        value={searchString}
        onChange={(e) => setSearchString(e.target.value)}
        placeholder="Search..."
      />
      <p>Matches found: {total}</p>

      {/* One wrapper is all you need to highlight matches */}
      <HighlightSearchWrapper
        searchString={searchString}
        onMatchData={(result) => setTotal(result.total)}
      >
        Hello World!
        <ul>
          <li>Search Me..</li>
          <li>
            Search Me Again! <span>Search Me!</span>
          </li>
        </ul>
      </HighlightSearchWrapper>
    </>
  );
};

export { QuickStartExample };
