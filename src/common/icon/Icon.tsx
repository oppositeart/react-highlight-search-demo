import "./icon.css";

type IconType = {
  /** Imported file from assets/icons */
  src: string;
  /** Width and height in pixels */
  size?: number;
};

/**
 * Decorative icon in the color of the text around it, the color inside the file doesn't matter.
 * The meaning has to be in the text or in the aria-label of the parent.
 */
const Icon = ({ src, size = 20 }: IconType) => (
  <span
    className="icon"
    style={{ width: size, height: size, maskImage: `url("${src}")` }}
    aria-hidden="true"
  />
);

export { Icon };
