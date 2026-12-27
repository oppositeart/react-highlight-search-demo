import { useCallback, useMemo, useState } from "react";
import type { SearchTerm } from "react-highlight-search";

/**
 * idle - the field is empty, tooShort - no term is long enough to search,
 * invalid - the regular expression has a mistake, pending - waiting for the debounce,
 * done - results match the field value
 */
type SearchStatus = "idle" | "tooShort" | "invalid" | "pending" | "done";

type SearchFieldOptions = {
  /** The whole value is one regular expression, commas don't separate terms */
  isRegExp?: boolean;
  /** Matters for regular expressions only: they ignore the ignoreCase of the provider and use their own flag */
  ignoreCase?: boolean;
};

/** Settings of the HighlightSearchProvider shared by all pages */
const SEARCH_SETTINGS = {
  // Shorter terms are not searched
  searchMinLength: 3,
  // "center" keeps the current match clear of the sticky search panel
  scrollToActive: {
    block: "center",
    behavior: "smooth",
  } satisfies ScrollIntoViewOptions,
};

/** The search starts when the user stops typing for this long */
const TYPING_DEBOUNCE_MS = 300;

const isLongEnough = (term: string) =>
  term.length >= SEARCH_SETTINGS.searchMinLength;

/**
 * "view, export" -> ["view", "export"]: comma separated input demonstrates the multi-term search.
 * Leaves out the terms the provider would skip (too short, duplicates), so an index here is the termIndex of a match.
 */
const parseSearchTerms = (value: string) => [
  ...new Set(
    value
      .split(",")
      .map((term) => term.trim())
      .filter(isLongEnough),
  ),
];

/** At least one term is long enough for the provider to search it */
const hasSearchableTerm = (value: string) => parseSearchTerms(value).length > 0;

/** The pattern is typed by the user, so it can be unfinished: null in this case */
const parseRegExp = (value: string, ignoreCase: boolean) => {
  try {
    return new RegExp(value, ignoreCase ? "i" : "");
  } catch {
    return null;
  }
};

/**
 * State of the search field.
 * Use setValue for typing and selectValue for ready values, and pass debounceMs to the provider:
 * only typing waits for the debounce.
 * Call markSearched from onMatchData of the provider: with the debounce the search runs later than the input changes.
 */
const useSearchField = ({
  isRegExp = false,
  ignoreCase = true,
}: SearchFieldOptions = {}) => {
  const [{ value, debounceMs }, setField] = useState({
    value: "",
    debounceMs: 0,
  });
  // Terms of the last finished search
  const [searchedTermsKey, setSearchedTermsKey] = useState("");

  const terms = useMemo<SearchTerm[]>(() => {
    if (!isRegExp) return parseSearchTerms(value);

    // searchMinLength of the provider doesn't apply to regular expressions
    const pattern = isLongEnough(value) ? parseRegExp(value, ignoreCase) : null;
    return pattern ? [pattern] : [];
  }, [value, isRegExp, ignoreCase]);
  const termsKey = terms.join();
  const isSearching = terms.length > 0;

  let status: SearchStatus = "idle";
  if (isSearching) {
    status = searchedTermsKey === termsKey ? "done" : "pending";
  } else if (isRegExp && isLongEnough(value)) {
    status = "invalid";
  } else if (value.replaceAll(",", "").trim()) {
    status = "tooShort";
  }

  const setValue = useCallback(
    (newValue: string) =>
      setField({ value: newValue, debounceMs: TYPING_DEBOUNCE_MS }),
    [],
  );
  const selectValue = useCallback(
    (newValue: string) => setField({ value: newValue, debounceMs: 0 }),
    [],
  );

  const markSearched = useCallback(
    () => setSearchedTermsKey(termsKey),
    [termsKey],
  );

  return {
    value,
    setValue,
    selectValue,
    debounceMs,
    terms,
    isSearching,
    status,
    markSearched,
  };
};

export {
  SEARCH_SETTINGS,
  hasSearchableTerm,
  useSearchField,
  type SearchStatus,
};
