import { memo } from "react";
import type { Setting, SettingValue } from "../../api/mockSettings";
import { Checkbox } from "../../common/checkbox";

type SettingRowType = {
  setting: Setting;
  value: SettingValue;
  onChange: (id: string, value: SettingValue) => void;
};

/**
 * Setting with its name, description and control: a select or a checkbox
 */
const SettingRowComponent = ({ setting, value, onChange }: SettingRowType) => {
  const { id, name, description, options } = setting;
  const descriptionId = `${id}-description`;

  return (
    <div className="setting-row">
      <div className="setting-text">
        <label className="setting-name" htmlFor={id}>
          {name}
        </label>
        <div className="setting-description" id={descriptionId}>
          {description}
        </div>
      </div>

      {options ? (
        // Matches in a closed select can't be shown, so its options are excluded from the search
        <select
          id={id}
          className="setting-select"
          value={String(value)}
          onChange={(e) => onChange(id, e.currentTarget.value)}
          aria-describedby={descriptionId}
          data-hlsearch-ignore
        >
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : (
        <Checkbox
          id={id}
          checked={value === true}
          onChange={(e) => onChange(id, e.currentTarget.checked)}
          aria-describedby={descriptionId}
        />
      )}
    </div>
  );
};

const SettingRow = memo(SettingRowComponent);

export { SettingRow };
