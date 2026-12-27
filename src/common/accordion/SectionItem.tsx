import { memo } from "react";
import { Checkbox } from "../checkbox";
import "./accordion.css";

type ItemType = {
  id: number;
  name: string;
  isChecked: boolean;
  onChange: (id: number, isChecked: boolean) => void;
};

/**
 * Item with checkbox to use inside the Section component
 */
const SectionItemComponent = ({ id, name, isChecked, onChange }: ItemType) => {
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    onChange(id, e.currentTarget.checked);
  };

  return (
    <label className="item-label">
      <Checkbox checked={isChecked} onChange={handleChange} />
      {/* Own element keeps the text a single flex item when matches are shown with <span> tags (Safari) */}
      <span>{name}</span>
    </label>
  );
};

const SectionItem = memo(SectionItemComponent);

export { SectionItem };
