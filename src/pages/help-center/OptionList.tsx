import { Checkbox } from "../../common/checkbox";
import type { SearchOptions } from "./searchOptions";
import "./optionList.css";

type OptionListType = {
  options: SearchOptions;
  onChange: (options: SearchOptions) => void;
};

const optionList: {
  id: keyof SearchOptions;
  title: string;
  /** The library applies it to plain text only, a regular expression describes it itself */
  isTextOnly?: boolean;
}[] = [
  { id: "matchCase", title: "Match case" },
  { id: "ignoreAccents", title: "Ignore accents", isTextOnly: true },
  { id: "wholeWords", title: "Whole words", isTextOnly: true },
  { id: "isRegExp", title: "RegExp" },
];

/**
 * Checkboxes with the search options of the library, stand inside the SearchPanel
 */
const OptionList = ({ options, onChange }: OptionListType) => (
  <div className="help-options" role="group" aria-label="Search options">
    {optionList.map(({ id, title, isTextOnly }) => (
      <label key={id}>
        <Checkbox
          checked={options[id]}
          disabled={isTextOnly && options.isRegExp}
          onChange={(e) =>
            onChange({ ...options, [id]: e.currentTarget.checked })
          }
        />
        {title}
      </label>
    ))}
  </div>
);

export { OptionList };
