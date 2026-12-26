import { useEffect, useRef } from "react";
import "./tabList.css";

type TabType = {
  id: string;
  title: string;
  /** The tab contains search matches: it gets a colored marker */
  hasMatches?: boolean;
};

type TabListType = {
  tabs: TabType[];
  activeId: string;
  label: string;
  onChange: (id: string) => void;
};

/**
 * Row of tabs. The page puts it in an element with the class "tabs" and renders the panels
 * right after it: a panel needs role="tabpanel", class "tab-panel", id `${id}-panel`
 * and aria-labelledby `${id}-tab`.
 */
const TabList = ({ tabs, activeId, label, onChange }: TabListType) => {
  const scrollerRef = useRef<HTMLDivElement>(null);

  // On narrow screens the active tab may be out of sight, e.g. when the search has opened it
  useEffect(() => {
    const scroller = scrollerRef.current;
    const tab = scroller?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!scroller || !tab) return;

    scroller.scrollTo({
      left: tab.offsetLeft - (scroller.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [activeId]);

  // Arrow keys, Home and End move between the tabs, Tab goes to the panel
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const index = tabs.findIndex((tab) => tab.id === activeId);
    const nextIndex = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[e.key];
    if (nextIndex === undefined) return;

    e.preventDefault();
    onChange(tabs[nextIndex].id);
    scrollerRef.current
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [nextIndex]?.focus({ preventScroll: true });
  };

  return (
    <div ref={scrollerRef} className="tab-scroller">
      <div
        className="tab-list"
        role="tablist"
        aria-label={label}
        onKeyDown={handleKeyDown}
      >
        {tabs.map(({ id, title, hasMatches = false }) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`${id}-tab`}
            aria-controls={`${id}-panel`}
            aria-selected={id === activeId}
            tabIndex={id === activeId ? 0 : -1}
            className="tab"
            onClick={() => onChange(id)}
          >
            {title}
            <span
              className="tab-match-marker"
              hidden={!hasMatches}
              title="Matches found in this tab"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export { TabList };
