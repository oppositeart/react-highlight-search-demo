import { useCallback, useRef, useState } from "react";
import {
  HighlightSearchProvider,
  HighlightSearchWrapper,
  type Match,
  type SearchResult,
} from "react-highlight-search";
import { dataCategories } from "../../api/mockPermissions";
import { Section, SectionItem } from "../../common/accordion";
import { CodeExample } from "../../common/code-example";
import {
  SEARCH_SETTINGS,
  SearchExamples,
  SearchPanel,
  hasSearchableTerm,
  useSearchField,
} from "../../common/search";
import exampleCode from "./AccordionExample.tsx?raw";
import { usePermissionsForm } from "./usePermissionsForm";

const examples = [
  { title: "In every section", value: "view" },
  { title: "Several terms", value: "create, edit, delete" },
  { title: "Only one section", value: "refund, capture" },
];

const ApiPermissionsPage = () => {
  const { categories, changePermission, changeCategory } = usePermissionsForm();

  // Accordion state is kept here, so the search can expand sections with matches
  const [openSections, setOpenSections] = useState<Set<number>>(
    () => new Set(),
  );
  // Sections opened by the user before the search started, restored when the search is cleared
  const openSectionsBeforeSearch = useRef<Set<number>>(new Set());

  const {
    value,
    setValue,
    selectValue,
    debounceMs,
    terms,
    isSearching,
    status,
    markSearched,
  } = useSearchField();
  // Number of matches in every section, the key is the groupId of its wrapper
  const [matchesBySection, setMatchesBySection] = useState<
    SearchResult["byGroup"]
  >({});

  /**
   * Called by the provider once per search, with the results of all sections.
   * Expands the sections that contain matches and collapses the rest.
   */
  const handleMatchData = useCallback(
    ({ byGroup }: SearchResult) => {
      setMatchesBySection(byGroup);
      markSearched();

      if (!isSearching) return;

      setOpenSections(
        new Set(
          dataCategories
            .filter((category) => byGroup[category.id] > 0)
            .map((category) => category.id),
        ),
      );
    },
    [isSearching, markSearched],
  );

  // The user may have collapsed the section of the match we navigate to.
  // The provider scrolls to the match after this update is rendered.
  const handleActiveChange = useCallback((match: Match | null) => {
    if (!match) return;

    const sectionId = Number(match.groupId);
    setOpenSections((s) => (s.has(sectionId) ? s : new Set(s).add(sectionId)));
  }, []);

  // Has to be called before the value of the search changes
  const keepOpenSections = (newValue: string) => {
    const willSearch = hasSearchableTerm(newValue);

    if (!isSearching && willSearch) {
      openSectionsBeforeSearch.current = openSections;
    } else if (isSearching && !willSearch) {
      setOpenSections(openSectionsBeforeSearch.current);
    }
  };

  const handleSectionToggle = useCallback((id: number) => {
    setOpenSections((s) => {
      const next = new Set(s);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }, []);

  return (
    <>
      <h2>Api Permissions</h2>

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
          groupName="section"
          label="Search permissions"
          placeholder="Search permissions, e.g. view, export"
          onChange={(newValue) => {
            keepOpenSections(newValue);
            setValue(newValue);
          }}
        />

        <SearchExamples
          examples={examples}
          onSelect={(example) => {
            keepOpenSections(example.value);
            selectValue(example.value);
          }}
        />

        {categories.map((category) => (
          <HighlightSearchWrapper key={category.id} groupId={category.id}>
            <Section
              id={category.id}
              header={category.name}
              checkboxLabel={`Toggle all ${category.name} permissions`}
              checked={category.checked}
              isOpen={openSections.has(category.id)}
              hasMatches={matchesBySection[category.id] > 0}
              onToggle={handleSectionToggle}
              onCheckedChange={changeCategory}
            >
              {category.permissions.map((permission) => (
                <SectionItem
                  key={permission.id}
                  id={permission.id}
                  name={permission.name}
                  isChecked={permission.isEnabled}
                  onChange={changePermission}
                />
              ))}
            </Section>
          </HighlightSearchWrapper>
        ))}
      </HighlightSearchProvider>

      <CodeExample code={exampleCode} />
    </>
  );
};

export { ApiPermissionsPage };
