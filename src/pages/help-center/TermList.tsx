import type { SearchTerm } from "react-highlight-search";
import "./termList.css";

type TermListType = {
  terms: SearchTerm[];
  /** Number of matches of every term, the index is the termIndex. A term without matches can be left out */
  counts: number[];
};

/**
 * Search terms in the colors of their matches, with the number of matches
 */
const TermList = ({ terms, counts }: TermListType) => (
  <ul className="help-terms" aria-label="Matches of every term">
    {terms.map((term, index) => (
      <li key={index} data-term={index}>
        <span className="help-term">{String(term)}</span>{" "}
        <span className="help-term-count">{counts[index] ?? 0}</span>
      </li>
    ))}
  </ul>
);

export { TermList };
