import { memo } from "react";
import { Checkbox } from "../checkbox/Checkbox.tsx";
import "./accordion.css";

type ItemType = {
  id: number;
  categoryId: number;
  name: string;
  isChecked: boolean;
  onChange: (
    categoryId: number,
    permissionId: number,
    isChecked: boolean,
  ) => void;
};

/**
 * Item with checkbox to use inside the Section component
 */
const SectionItemComponent = ({
  id,
  categoryId,
  name,
  isChecked,
  onChange,
}: ItemType) => {
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    onChange(categoryId, id, e.currentTarget.checked);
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
