import { useState } from "react";
import {
  HighlightSearchProvider,
  HighlightSearchWrapper,
  useHighlightSearch,
  type SearchResult,
} from "react-highlight-search";

const tabs = [
  { id: "security", title: "Security", text: "Send an email about new logins" },
  { id: "general", title: "General", text: "Language of email messages" },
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

const TabsExample = () => {
  const [value, setValue] = useState("");
  const [activeTab, setActiveTab] = useState("security");
  // Number of matches in every tab
  const [byGroup, setByGroup] = useState<SearchResult["byGroup"]>({});

  return (
    <HighlightSearchProvider
      searchString={value}
      debounceMs={300}
      onMatchData={(result) => setByGroup(result.byGroup)}
      // Show the tab with the current match
      onActiveChange={(match) => match && setActiveTab(String(match.groupId))}
    >
      <input value={value} onChange={(e) => setValue(e.target.value)} />
      <Navigation />

      {tabs.map(({ id, title }) => (
        <button key={id} onClick={() => setActiveTab(id)}>
          {title} {byGroup[id] > 0 && "•"}
        </button>
      ))}

      {/* All tabs stay on the page, the hidden ones are searched too */}
      {tabs.map(({ id, text }) => (
        <HighlightSearchWrapper
          key={id}
          groupId={id}
          as="section"
          hidden={id !== activeTab}
        >
          <p>{text}</p>
          {/* Matches inside a closed select can't be shown, so skip it */}
          <select data-hlsearch-ignore>
            <option>Every email</option>
            <option>Never</option>
          </select>
        </HighlightSearchWrapper>
      ))}
    </HighlightSearchProvider>
  );
};

export { TabsExample };
