import { memo, useEffect, useRef, type InputHTMLAttributes } from "react";
import "./checkbox.css";

type CheckboxType = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  indeterminate?: boolean;
};

/**
 * Styled checkbox with support of the indeterminate state
 */
const CheckboxComponent = ({
  className,
  indeterminate,
  ...props
}: CheckboxType) => {
  const indeterminateRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (indeterminateRef.current) {
      indeterminateRef.current.indeterminate = !!indeterminate;
    }
  }, [indeterminate]);

  return (
    <input
      ref={indeterminateRef}
      type="checkbox"
      className={`styled-checkbox ${className}`}
      {...props}
    />
  );
};

const Checkbox = memo(CheckboxComponent);

export { Checkbox };
