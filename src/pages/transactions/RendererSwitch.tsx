import type { Renderer } from "react-highlight-search";
import { isHighlightSupported } from "./rendererSupport";
import type { RendererTimes } from "./useRendererComparison";
import "./rendererSwitch.css";

type RendererSwitchType = {
  value: Renderer;
  /** Time of the same search with each renderer in milliseconds, null until it is measured */
  times: RendererTimes | null;
  onChange: (renderer: Renderer) => void;
};

const renderers: { id: Renderer; title: string }[] = [
  { id: "highlight", title: "Highlight API" },
  { id: "span", title: "Span tags" },
];

/**
 * Chooses how the library shows matches
 */
const RendererSwitch = ({ value, times, onChange }: RendererSwitchType) => (
  <fieldset className="renderer-switch">
    <legend>Show matches with</legend>
    {renderers.map(({ id, title }) => (
      <label key={id}>
        <input
          type="radio"
          name="renderer"
          checked={value === id}
          disabled={id === "highlight" && !isHighlightSupported}
          onChange={() => onChange(id)}
        />
        {title}
        {times && (
          <span className="renderer-time">{Math.round(times[id])} ms</span>
        )}
      </label>
    ))}
  </fieldset>
);

export { RendererSwitch };
