import { useCallback, useState } from "react";
import {
  HighlightSearchProvider,
  HighlightSearchWrapper,
  type Match,
  type SearchResult,
} from "react-highlight-search";
import { dataSettings, type SettingValue } from "../../api/mockSettings";
import { CodeExample } from "../../common/code-example";
import {
  SEARCH_SETTINGS,
  SearchExamples,
  SearchPanel,
  useSearchField,
} from "../../common/search";
import { TabList } from "../../common/tabs";
import { SettingRow } from "./SettingRow";
import exampleCode from "./TabsExample.tsx?raw";
import "./userSettingsPage.css";

type SettingsFormStateType = Record<string, SettingValue>;

const examples = [
  { title: "In every tab", value: "email, reports" },
  { title: "Another tab", value: "theme, font" },
];

const buildInitialFormState = (): SettingsFormStateType =>
  Object.fromEntries(
    dataSettings.flatMap((tab) =>
      tab.settings.map((setting) => [setting.id, setting.value]),
    ),
  );

const UserSettingsPage = () => {
  const [formState, setFormState] = useState(buildInitialFormState);
  const [activeTab, setActiveTab] = useState(dataSettings[0].id);

  const {
    value,
    setValue,
    selectValue,
    debounceMs,
    terms,
    status,
    markSearched,
  } = useSearchField();
  // Number of matches in every tab, the key is the groupId of its wrapper
  const [matchesByTab, setMatchesByTab] = useState<SearchResult["byGroup"]>({});

  // Called by the provider once per search, with the results of all tabs
  const handleMatchData = useCallback(
    ({ byGroup }: SearchResult) => {
      setMatchesByTab(byGroup);
      markSearched();
    },
    [markSearched],
  );

  // Show the tab with the current match: the first one after a new search, then the one we navigate to.
  // The provider scrolls to the match after this update is rendered.
  const handleActiveChange = useCallback((match: Match | null) => {
    if (match) setActiveTab(String(match.groupId));
  }, []);

  const handleSettingChange = useCallback(
    (id: string, newValue: SettingValue) =>
      setFormState((s) => ({ ...s, [id]: newValue })),
    [],
  );

  return (
    <>
      <h2>User Settings</h2>

      <HighlightSearchProvider
        {...SEARCH_SETTINGS}
        debounceMs={debounceMs}
        searchString={terms}
        onMatchData={handleMatchData}
        onActiveChange={handleActiveChange}
      >
        <SearchPanel
          value={value}
          status={status}
          groupName="tab"
          label="Search settings"
          placeholder="Search settings, e.g. email, theme"
          onChange={setValue}
        />

        <SearchExamples
          examples={examples}
          onSelect={(example) => selectValue(example.value)}
        />

        <div className="tabs">
          <TabList
            label="Settings"
            tabs={dataSettings.map(({ id, title }) => ({
              id,
              title,
              hasMatches: matchesByTab[id] > 0,
            }))}
            activeId={activeTab}
            onChange={setActiveTab}
          />

          {/* All tabs stay mounted and the inactive ones are hidden, so the search finds matches in every tab */}
          {dataSettings.map((tab) => (
            <HighlightSearchWrapper
              key={tab.id}
              groupId={tab.id}
              as="section"
              role="tabpanel"
              id={`${tab.id}-panel`}
              aria-labelledby={`${tab.id}-tab`}
              className="tab-panel settings-panel"
              hidden={tab.id !== activeTab}
            >
              {tab.settings.map((setting) => (
                <SettingRow
                  key={setting.id}
                  setting={setting}
                  value={formState[setting.id]}
                  onChange={handleSettingChange}
                />
              ))}
            </HighlightSearchWrapper>
          ))}
        </div>
      </HighlightSearchProvider>

      <CodeExample code={exampleCode} />
    </>
  );
};

export { UserSettingsPage };
