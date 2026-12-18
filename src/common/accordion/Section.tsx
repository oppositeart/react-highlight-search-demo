import { memo, type ReactNode } from "react";
import { Checkbox } from "../checkbox/Checkbox.tsx";
import "./accordion.css";

type SectionType = {
  id: number;
  header: string;
  checked: "checked" | "unchecked" | "indeterminate";
  isOpen: boolean;
  /** The section contains search matches: it gets a colored marker */
  hasMatches?: boolean;
  onToggle: (id: number) => void;
  onStateChange: (categoryId: number, isEnabled: boolean) => void;
  children: ReactNode;
};

/**
 * Section component styled as an accordion.
 * Open state is controlled by the parent, so it can be expanded programmatically (e.g. by search).
 */
const SectionComponent = ({
  id,
  header,
  checked,
  isOpen,
  hasMatches = false,
  onToggle,
  onStateChange,
  children,
}: SectionType) => {
  const handleClick = () => {
    onToggle(id);
  };

  const handleStateChange = (
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    onStateChange(id, e.currentTarget.checked);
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
            onChange={handleStateChange}
            aria-label={`Toggle all ${header} permissions`}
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

export { Section };
