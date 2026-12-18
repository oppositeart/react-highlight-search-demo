import { useCallback, useMemo, useRef, useState } from "react";
import {
  HighlightSearchProvider,
  HighlightSearchWrapper,
  type Match,
  type SearchResult,
} from "react-highlight-search";
import { dataCategories, dataPermissions } from "../../api/mockApi";
import { Section, SectionItem } from "../../common/accordion";
import { PermissionSearch, type SearchStatus } from "./PermissionSearch";
import "./apiPermissionsPage.css";

type CheckState = "checked" | "unchecked" | "indeterminate";

type PermissionType = Record<number, { name: string; isEnabled: boolean }>;

type PermissionFormStateType = Record<
  number,
  {
    checked: CheckState;
    permissions: PermissionType;
  }
>;

// Shorter terms are not searched
const SEARCH_MIN_LENGTH = 3;
// The search starts when the user stops typing for this long
const SEARCH_DEBOUNCE_MS = 300;
// "center" keeps the current match clear of the sticky search panel
const SCROLL_OPTIONS: ScrollIntoViewOptions = {
  block: "center",
  behavior: "smooth",
};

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

/** "view, export" -> ["view", "export"]: comma separated input demonstrates the multi-term search */
const parseSearchTerms = (value: string) =>
  value
    .split(",")
    .map((term) => term.trim())
    .filter(Boolean);

/** At least one term is long enough for the provider to search it */
const hasSearchableTerm = (terms: string[]) =>
  terms.some((term) => term.length >= SEARCH_MIN_LENGTH);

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

  const [searchValue, setSearchValue] = useState("");
  // Number of matches in every section, the key is the groupId of its wrapper
  const [matchesBySection, setMatchesBySection] = useState<
    SearchResult["byGroup"]
  >({});
  // Terms of the last finished search: with the debounce it runs later than the input changes
  const [searchedTermsKey, setSearchedTermsKey] = useState("");

  const searchTerms = useMemo(
    () => parseSearchTerms(searchValue),
    [searchValue],
  );
  const searchTermsKey = searchTerms.join();
  const isSearching = hasSearchableTerm(searchTerms);

  let searchStatus: SearchStatus = "idle";
  if (isSearching) {
    searchStatus = searchedTermsKey === searchTermsKey ? "done" : "pending";
  } else if (searchTerms.length > 0) {
    searchStatus = "tooShort";
  }

  /**
   * Called by the provider once per search, with the results of all sections.
   * Expands the sections that contain matches and collapses the rest.
   */
  const handleMatchData = useCallback(
    ({ byGroup }: SearchResult) => {
      setMatchesBySection(byGroup);
      setSearchedTermsKey(searchTermsKey);

      if (!isSearching) return;

      setOpenSections(
        new Set(
          dataCategories
            .filter((category) => byGroup[category.id] > 0)
            .map((category) => category.id),
        ),
      );
    },
    [isSearching, searchTermsKey],
  );

  // The user may have collapsed the section of the match we navigate to.
  // The provider scrolls to the match after this update is rendered.
  const handleActiveChange = useCallback((match: Match | null) => {
    if (!match) return;

    const sectionId = Number(match.groupId);
    setOpenSections((s) => (s.has(sectionId) ? s : new Set(s).add(sectionId)));
  }, []);

  const changeSearchValue = (value: string) => {
    const willSearch = hasSearchableTerm(parseSearchTerms(value));

    if (!isSearching && willSearch) {
      openSectionsBeforeSearch.current = openSections;
    } else if (isSearching && !willSearch) {
      setOpenSections(openSectionsBeforeSearch.current);
    }

    setSearchValue(value);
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
    <main className="api-permissions">
      <h2>Api Permissions</h2>

      <HighlightSearchProvider
        searchString={searchTerms}
        searchMinLength={SEARCH_MIN_LENGTH}
        debounceMs={SEARCH_DEBOUNCE_MS}
        scrollToActive={SCROLL_OPTIONS}
        onMatchData={handleMatchData}
        onActiveChange={handleActiveChange}
      >
        <PermissionSearch
          value={searchValue}
          status={searchStatus}
          minLength={SEARCH_MIN_LENGTH}
          onChange={changeSearchValue}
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
    </main>
  );
};

export { ApiPermissionsPage };
