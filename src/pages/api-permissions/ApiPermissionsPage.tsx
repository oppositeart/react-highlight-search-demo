import { useCallback, useRef, useState } from "react";
import {
  HighlightSearchProvider,
  HighlightSearchWrapper,
  type Match,
  type SearchResult,
} from "react-highlight-search";
import { dataCategories, dataPermissions } from "../../api/mockApi";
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

type CheckState = "checked" | "unchecked" | "indeterminate";

type PermissionType = Record<number, { name: string; isEnabled: boolean }>;

type PermissionFormStateType = Record<
  number,
  {
    checked: CheckState;
    permissions: PermissionType;
  }
>;

const examples = [
  { title: "In every section", value: "view" },
  { title: "Several terms", value: "create, edit, delete" },
  { title: "Only one section", value: "refund, capture" },
];

const getCategoryInitialCheckState = (
  checked: CheckState | undefined,
  isPermissionEnabled: boolean,
) => {
  if (
    (checked === "checked" && !isPermissionEnabled) ||
    (checked === "unchecked" && isPermissionEnabled)
  ) {
    return "indeterminate";
  } else if (checked === undefined) {
    return isPermissionEnabled ? "checked" : "unchecked";
  }

  return checked;
};

// Map the initial form state.
const buildInitialFormState = () =>
  dataPermissions.reduce((acc: PermissionFormStateType, permission) => {
    acc[permission.categoryId] = {
      checked: getCategoryInitialCheckState(
        acc[permission.categoryId]?.checked,
        permission.enabled,
      ),
      permissions: {
        ...acc[permission.categoryId]?.permissions,
        [permission.id]: {
          name: permission.name,
          isEnabled: permission.enabled,
        },
      },
    };
    return acc;
  }, {});

const ApiPermissionsPage = () => {
  // Create the local state to handle changing of form.
  // Third party state libs not used here to avoid unnecessary dependencies on demo project.
  const [permissionFormState, setPermissionFormState] =
    useState<PermissionFormStateType>(buildInitialFormState);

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

  const handlePermissionChange = useCallback(
    (categoryId: number, permissionId: number, isChecked: boolean) => {
      setPermissionFormState((s: PermissionFormStateType) => {
        const permissions = {
          ...s[categoryId].permissions,
          [permissionId]: {
            ...s[categoryId].permissions[permissionId],
            isEnabled: isChecked,
          },
        };

        const permissionValuesArr = Object.values(permissions);
        const enabledCount = permissionValuesArr.filter(
          (permission) => permission.isEnabled,
        ).length;

        // Change category's checkbox according to selected permissions inside
        let categoryCheckState: CheckState = "indeterminate";
        if (enabledCount === permissionValuesArr.length) {
          categoryCheckState = "checked";
        } else if (enabledCount === 0) {
          categoryCheckState = "unchecked";
        }

        return {
          ...s,
          [categoryId]: {
            checked: categoryCheckState,
            permissions,
          },
        };
      });
    },
    [],
  );

  const handleCategoryClick = useCallback(
    (categoryId: number, isEnabled: boolean) => {
      setPermissionFormState((s: PermissionFormStateType) => ({
        ...s,
        [categoryId]: {
          ...s[categoryId],
          checked: isEnabled ? "checked" : "unchecked",
          permissions: Object.fromEntries(
            Object.entries(s[categoryId].permissions).map(
              ([permissionId, permission]) => [
                permissionId,
                { ...permission, isEnabled },
              ],
            ),
          ),
        },
      }));
    },
    [],
  );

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

        {dataCategories.map((category) => (
          <HighlightSearchWrapper key={category.id} groupId={category.id}>
            <Section
              id={category.id}
              header={category.name}
              checked={permissionFormState[category.id].checked}
              isOpen={openSections.has(category.id)}
              hasMatches={matchesBySection[category.id] > 0}
              onToggle={handleSectionToggle}
              onStateChange={handleCategoryClick}
            >
              {Object.entries(permissionFormState[category.id].permissions).map(
                ([permissionId, permission]) => (
                  <SectionItem
                    key={permissionId}
                    id={+permissionId}
                    categoryId={category.id}
                    name={permission.name}
                    isChecked={permission.isEnabled}
                    onChange={handlePermissionChange}
                  />
                ),
              )}
            </Section>
          </HighlightSearchWrapper>
        ))}
      </HighlightSearchProvider>

      <CodeExample code={exampleCode} />
    </>
  );
};

export { ApiPermissionsPage };
