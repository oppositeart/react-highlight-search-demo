import type { Match } from "react-highlight-search";

type MatchSnippet = {
  termIndex: number;
  before: string;
  text: string;
  after: string;
};

const CONTEXT_BEFORE = 20;
const CONTEXT_AFTER = 40;

/** Line breaks and indents inside the code become single spaces, as in the rest of the text */
const collapseSpaces = (text: string) => text.replace(/\s+/g, " ");

/**
 * The match with a bit of text around it, limited to its paragraph, list item, table cell...
 * match.range works the same in both renderers: with the Highlight API and with <span> tags.
 */
const getMatchSnippet = ({ range, text, termIndex }: Match): MatchSnippet => {
  const block = range.startContainer.parentElement?.closest(
    "p, li, th, td, h3, h4, pre",
  );
  if (!block) return { termIndex, before: "", text, after: "" };

  const beforeRange = document.createRange();
  beforeRange.setStart(block, 0);
  beforeRange.setEnd(range.startContainer, range.startOffset);

  const afterRange = document.createRange();
  afterRange.setStart(range.endContainer, range.endOffset);
  afterRange.setEnd(block, block.childNodes.length);

  const before = collapseSpaces(beforeRange.toString());
  const after = collapseSpaces(afterRange.toString());

  return {
    termIndex,
    before:
      before.length > CONTEXT_BEFORE
        ? // Starts with a whole word
          `…${before.slice(-CONTEXT_BEFORE).replace(/^\S*\s/, "")}`
        : before,
    text: collapseSpaces(text),
    after:
      after.length > CONTEXT_AFTER ? `${after.slice(0, CONTEXT_AFTER)}…` : after,
  };
};

export { getMatchSnippet, type MatchSnippet };
