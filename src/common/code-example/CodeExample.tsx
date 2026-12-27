import { useEffect, useId, useRef, useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import chevronIcon from "../../assets/icons/chevron-down.svg";
import codeIcon from "../../assets/icons/code.svg";
import { Icon } from "../icon";
import "./codeExample.css";

type CodeExampleType = {
  /** Source of an example, import its file with "?raw" */
  code: string;
};

/**
 * Closed block with a short version of the code of the page, slides out of the line with the button.
 * The examples are real components, so TypeScript and the linter check them.
 */
const CodeExample = ({ code }: CodeExampleType) => {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  // The block is at the bottom of the page, so the screen follows the code while it slides out
  useEffect(() => {
    if (!isOpen) return;

    let frame = 0;
    const follow = () => {
      rootRef.current?.scrollIntoView({ block: "nearest" });
      if (panelRef.current?.getAnimations().length) {
        frame = requestAnimationFrame(follow);
      }
    };
    follow();

    return () => cancelAnimationFrame(frame);
  }, [isOpen]);

  return (
    <div
      ref={rootRef}
      className={`code-example ${isOpen ? "code-example--open" : ""}`}
    >
      <div className="code-example-line">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen(!isOpen)}
        >
          <Icon src={codeIcon} size={16} />
          {isOpen ? "Hide code example" : "Show code example"}
          <Icon src={chevronIcon} size={10} />
        </button>
      </div>

      <div
        ref={panelRef}
        id={panelId}
        className="code-example-panel"
        inert={!isOpen}
      >
        <div className="code-example-clip">
          <Highlight code={code.trim()} language="tsx" theme={themes.vsDark}>
            {({ tokens, getLineProps, getTokenProps }) => (
              // Can be focused, so the arrow keys scroll it
              <pre tabIndex={0} role="region" aria-label="Code example">
                <code>
                  {tokens.map((line, lineIndex) => (
                    <div key={lineIndex} {...getLineProps({ line })}>
                      {line.map((token, tokenIndex) => (
                        <span key={tokenIndex} {...getTokenProps({ token })} />
                      ))}
                    </div>
                  ))}
                </code>
              </pre>
            )}
          </Highlight>
        </div>
      </div>
    </div>
  );
};

export { CodeExample };
