import type { ReactNode } from "react";
import { useHighlightSearch } from "react-highlight-search";
import arrowDownIcon from "../../assets/icons/arrow-down.svg";
import arrowUpIcon from "../../assets/icons/arrow-up.svg";
import { Icon } from "../icon";
import { SEARCH_SETTINGS, type SearchStatus } from "./useSearchField.ts";
import "./searchMatches.css";
import "./searchPanel.css";

type SearchPanelType = {
  value: string;
  status: SearchStatus;
  /** What a group of matches is called on the page, e.g. "section". Without it the groups are not counted */
  groupName?: string;
  label: string;
  placeholder: string;
  hint?: string;
  /** Additional controls under the field, e.g. search options */
  children?: ReactNode;
  onChange: (value: string) => void;
};

/**
 * Search field with match navigation.
 * Has to be rendered inside the HighlightSearchProvider: results and navigation come from its hook.
 */
const SearchPanel = ({
  value,
  status,
  groupName,
  label,
  placeholder,
  hint = "Separate several terms with commas",
  children,
  onChange,
}: SearchPanelType) => {
  const { total, current, byGroup, next, prev } = useHighlightSearch();

  const groupCount = Object.values(byGroup).filter(Boolean).length;

  let statusText = "";
  if (status === "tooShort") {
    statusText = `Type at least ${SEARCH_SETTINGS.searchMinLength} characters`;
  } else if (status === "invalid") {
    statusText = "The pattern is not finished or has a mistake";
  } else if (status !== "idle" && total) {
    statusText = `${current + 1} of ${total}`;
    if (groupName) {
      statusText += ` · found in ${groupCount} ${groupName}${groupCount === 1 ? "" : "s"}`;
    }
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
    // The tour waits for the status: the text below still shows the previous results while a search is pending
    <div className="search-panel" role="search" data-status={status}>
      <div className="search-panel-row">
        <input
          type="search"
          className="search-panel-input"
          value={value}
          onChange={(e) => onChange(e.currentTarget.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label={label}
        />
        <button
          type="button"
          className="search-panel-nav"
          onClick={() => prev()}
          disabled={!total}
          aria-label="Previous match"
          title="Previous match (Shift+Enter)"
        >
          <Icon src={arrowUpIcon} size={18} />
        </button>
        <button
          type="button"
          className="search-panel-nav"
          onClick={() => next()}
          disabled={!total}
          aria-label="Next match"
          title="Next match (Enter)"
        >
          <Icon src={arrowDownIcon} size={18} />
        </button>
      </div>

      {children}

      <div className="search-panel-row search-panel-meta">
        <span className="search-panel-hint">{hint}</span>
        <span className="search-panel-status" aria-live="polite">
          {statusText}
        </span>
      </div>
    </div>
  );
};

export { SearchPanel };
