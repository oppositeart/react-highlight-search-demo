import type { Renderer } from "react-highlight-search";

const isHighlightSupported = "highlights" in CSS;

/** The same choice as the library makes without the renderer prop, the page has to know it to show it */
const defaultRenderer: Renderer =
  isHighlightSupported && navigator.vendor !== "Apple Computer, Inc."
    ? "highlight"
    : "span";

export { defaultRenderer, isHighlightSupported };
