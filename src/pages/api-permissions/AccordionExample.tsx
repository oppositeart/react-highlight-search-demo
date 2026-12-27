import { useState } from "react";
import {
  HighlightSearchProvider,
  HighlightSearchWrapper,
  useHighlightSearch,
} from "react-highlight-search";

const sections = [
  { id: "agents", title: "Agents", items: ["View Agents", "Edit Agent"] },
  { id: "reports", title: "Reports", items: ["View Reports", "Export"] },
];

// Any component inside the provider gets the results and the navigation
const Navigation = () => {
  const { total, current, next, prev } = useHighlightSearch();

  return (
    <p>
      {current + 1} of {total} <button onClick={prev}>↑</button>
      <button onClick={next}>↓</button>
    </p>
  );
};

const AccordionExample = () => {
  const [value, setValue] = useState("");
  const [openIds, setOpenIds] = useState<string[]>([]);

  const open = (id: string) =>
    setOpenIds((ids) => (ids.includes(id) ? ids : [...ids, id]));
  const close = (id: string) =>
    setOpenIds((ids) => ids.filter((openId) => openId !== id));

  return (
    <HighlightSearchProvider
      // "view, edit" searches for two terms
      searchString={value.split(",").map((term) => term.trim())}
      debounceMs={300}
      // After every search: open the sections with matches, close the others
      onMatchData={({ byGroup }) =>
        setOpenIds(
          sections.filter(({ id }) => byGroup[id] > 0).map(({ id }) => id),
        )
      }
      // ↑ or ↓ moved to a match in a section that the user has closed
      onActiveChange={(match) => match && open(String(match.groupId))}
    >
      <input value={value} onChange={(e) => setValue(e.target.value)} />
      <Navigation />

      {sections.map(({ id, title, items }) => {
        const isOpen = openIds.includes(id);

        return (
          <HighlightSearchWrapper key={id} groupId={id}>
            <button
              aria-expanded={isOpen}
              onClick={() => (isOpen ? close(id) : open(id))}
            >
              {title}
            </button>
            {/* Hidden, not removed: closed sections are searched too */}
            <ul hidden={!isOpen}>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </HighlightSearchWrapper>
        );
      })}
    </HighlightSearchProvider>
  );
};

export { AccordionExample };
