import { useCallback, useMemo, useState } from "react";

/**
 * idle - the field is empty, tooShort - no term is long enough to search,
 * pending - waiting for the debounce, done - results match the field value
 */
type SearchStatus = "idle" | "tooShort" | "pending" | "done";

/** Settings of the HighlightSearchProvider shared by all pages */
const SEARCH_SETTINGS = {
  // Shorter terms are not searched
  searchMinLength: 3,
  // The search starts when the user stops typing for this long
  debounceMs: 300,
  // "center" keeps the current match clear of the sticky search panel
  scrollToActive: {
    block: "center",
    behavior: "smooth",
  } satisfies ScrollIntoViewOptions,
};

/** "view, export" -> ["view", "export"]: comma separated input demonstrates the multi-term search */
const parseSearchTerms = (value: string) =>
  value
    .split(",")
    .map((term) => term.trim())
    .filter(Boolean);

/** At least one term is long enough for the provider to search it */
const hasSearchableTerm = (value: string) =>
  parseSearchTerms(value).some(
    (term) => term.length >= SEARCH_SETTINGS.searchMinLength,
  );

/**
 * State of the search field.
 * Call markSearched from onMatchData of the provider: with the debounce the search runs later than the input changes.
 */
const useSearchField = () => {
  const [value, setValue] = useState("");
  // Terms of the last finished search
  const [searchedTermsKey, setSearchedTermsKey] = useState("");

  const terms = useMemo(() => parseSearchTerms(value), [value]);
  const termsKey = terms.join();
  const isSearching = hasSearchableTerm(value);

  let status: SearchStatus = "idle";
  if (isSearching) {
    status = searchedTermsKey === termsKey ? "done" : "pending";
  } else if (terms.length > 0) {
    status = "tooShort";
  }

  const markSearched = useCallback(
    () => setSearchedTermsKey(termsKey),
    [termsKey],
  );

  return { value, setValue, terms, isSearching, status, markSearched };
};

export {
  SEARCH_SETTINGS,
  hasSearchableTerm,
  useSearchField,
  type SearchStatus,
};
