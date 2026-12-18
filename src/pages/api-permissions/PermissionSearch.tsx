import { useHighlightSearch } from "react-highlight-search";

/**
 * idle - the field is empty, tooShort - no term is long enough to search,
 * pending - waiting for the debounce, done - results match the field value
 */
type SearchStatus = "idle" | "tooShort" | "pending" | "done";

type PermissionSearchType = {
  value: string;
  status: SearchStatus;
  /** Minimum length of a search term */
  minLength: number;
  onChange: (value: string) => void;
};

/**
 * Search field with match navigation.
 * Has to be rendered inside the HighlightSearchProvider: results and navigation come from its hook.
 */
const PermissionSearch = ({
  value,
  status,
  minLength,
  onChange,
}: PermissionSearchType) => {
  const { total, current, byGroup, next, prev } = useHighlightSearch();

  const sectionCount = Object.values(byGroup).filter(Boolean).length;

  let statusText = "";
  if (status === "tooShort") {
    statusText = `Type at least ${minLength} characters`;
  } else if (status !== "idle" && total) {
    statusText = `${current + 1} of ${total} · found in ${sectionCount} ${sectionCount === 1 ? "section" : "sections"}`;
  } else if (status === "done") {
    statusText = "Nothing found";
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (e.shiftKey) prev();
      else next();
    } else if (e.key === "Escape") {
      onChange("");
    }
  };

  return (
    <div className="permission-search" role="search">
      <div className="permission-search-row">
        <input
          type="search"
          className="permission-search-input"
          value={value}
          onChange={(e) => onChange(e.currentTarget.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search permissions, e.g. view, export"
          aria-label="Search permissions"
        />
        <button
          type="button"
          className="permission-search-nav"
          onClick={() => prev()}
          disabled={!total}
          aria-label="Previous match"
          title="Previous match (Shift+Enter)"
        >
          ↑
        </button>
        <button
          type="button"
          className="permission-search-nav"
          onClick={() => next()}
          disabled={!total}
          aria-label="Next match"
          title="Next match (Enter)"
        >
          ↓
        </button>
      </div>

      <div className="permission-search-row permission-search-meta">
        <span className="permission-search-hint">
          Separate several terms with commas
        </span>
        <span className="permission-search-status" aria-live="polite">
          {statusText}
        </span>
      </div>
    </div>
  );
};

export { PermissionSearch, type SearchStatus };
