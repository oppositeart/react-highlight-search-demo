import { memo, type ReactNode } from "react";
import { Checkbox } from "../checkbox";
import "./accordion.css";

type CheckState = "checked" | "unchecked" | "indeterminate";

type SectionType = {
  id: number;
  header: string;
  /** Says what the checkbox in the header does, for screen readers */
  checkboxLabel: string;
  checked: CheckState;
  isOpen: boolean;
  /** The section contains search matches: it gets a colored marker */
  hasMatches?: boolean;
  onToggle: (id: number) => void;
  onCheckedChange: (id: number, isChecked: boolean) => void;
  children: ReactNode;
};

/**
 * Section component styled as an accordion.
 * Open state is controlled by the parent, so it can be expanded programmatically (e.g. by search).
 */
const SectionComponent = ({
  id,
  header,
  checkboxLabel,
  checked,
  isOpen,
  hasMatches = false,
  onToggle,
  onCheckedChange,
  children,
}: SectionType) => {
  const handleClick = () => {
    onToggle(id);
  };

  const handleCheckedChange = (
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    onCheckedChange(id, e.currentTarget.checked);
  };

  return (
    <section
      className={`accordion ${hasMatches ? "accordion--has-matches" : ""}`}
    >
      <div className="accordion-header">
        <label className="accordion-checkbox-label">
          <Checkbox
            checked={checked === "checked"}
            indeterminate={checked === "indeterminate"}
            onChange={handleCheckedChange}
            aria-label={checkboxLabel}
          />
        </label>
        <h3>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={`${id}-panel`}
            className="accordion-trigger"
            onClick={handleClick}
          >
            {/* Own element keeps the text a single flex item when matches are shown with <span> tags (Safari) */}
            <span>{header}</span>
            <span
              className="accordion-match-marker"
              hidden={!hasMatches}
              title="Matches found in this section"
            />
          </button>
        </h3>
      </div>
      <div className="accordion-panel" id={`${id}-panel`} hidden={!isOpen}>
        {children}
      </div>
    </section>
  );
};

const Section = memo(SectionComponent);

export { Section, type CheckState };
