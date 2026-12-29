# react-highlight-search demo

A small admin panel that shows what [react-highlight-search](https://www.npmjs.com/package/react-highlight-search) can do: find text anywhere inside React components, highlight it and move between the matches.

**[Open the demo](https://oppositeart.github.io/react-highlight-search-demo/)**

All data is made up and lives in [src/api](src/api). There is no backend.

## Run it

You need Node.js 22.22 or newer.

```bash
npm install
npm run dev
```

Then open the address from the terminal, usually http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Checks the types and builds the app into `dist` |
| `npm run preview` | Serves the built app |
| `npm run lint` | Runs Oxlint |

## Pages

### About

A short description of the library, taken from its page on npm: the features with links to the pages that show them, the installation and the supported browsers. The version comes from the installed package.

Code: [AboutPage.tsx](src/pages/about/AboutPage.tsx), [features.ts](src/pages/about/features.ts)

### Api Permissions

One search across the sections of an accordion.

- Closed sections are searched too, the ones with matches open on their own and get a marker
- ↑ and ↓ move through the matches of all sections
- When the search is cleared, the sections return to the state they had before it

Code: [ApiPermissionsPage.tsx](src/pages/api-permissions/ApiPermissionsPage.tsx)

### User Settings

One search across tabs.

- Tabs with matches get a marker, and moving to a match switches to its tab
- The options of the selects are left out of the search with `data-hlsearch-ignore`

Code: [UserSettingsPage.tsx](src/pages/user-settings/UserSettingsPage.tsx)

### Help Center

Search options on a long article.

- The number of matches for every term
- Match case, ignore accents (`cafe` finds `café`), whole words and regular expressions
- Phrases are found even when a part of them is bold or a link
- A list of the matches, a click on one scrolls the article to it with `goTo()`

Code: [HelpCenterPage.tsx](src/pages/help-center/HelpCenterPage.tsx), [MatchList.tsx](src/pages/help-center/MatchList.tsx)

### Transactions

Search in a table with 1,000 rows, on every key press.

- Switches between the two ways to show matches: the CSS Custom Highlight API and `<span>` tags
- "Compare speed" runs the same search with both and shows the median time, painting included. The winner depends on the browser: the Highlight API in Chrome, `<span>` tags in Safari

Code: [TransactionsPage.tsx](src/pages/transactions/TransactionsPage.tsx), [TransactionsTable.tsx](src/pages/transactions/TransactionsTable.tsx), [useRendererComparison.ts](src/pages/transactions/useRendererComparison.ts)

## Tour

"Start tour" on the About page leads over all pages in nine steps: it opens a page, starts a search there and explains the result. The steps are in [tourSteps.ts](src/tour/tourSteps.ts), they press the "Try:" buttons of the pages by their titles, so a renamed button has to be renamed there too.

The highlighting and the card come from [driver.js](https://driverjs.com), opening the pages and starting the searches is in [createTour.ts](src/tour/createTour.ts). The code of the tour is loaded when the button is pressed.

## How the search is built

Every page with a search has the same three parts:

```jsx
<HighlightSearchProvider searchString={terms} onMatchData={handleMatchData}>
  <SearchPanel />

  <HighlightSearchWrapper groupId="agents">{content}</HighlightSearchWrapper>
  <HighlightSearchWrapper groupId="merchants">{content}</HighlightSearchWrapper>
</HighlightSearchProvider>
```

- `HighlightSearchProvider` holds the search settings and collects the results of all wrappers
- [SearchPanel](src/common/search/SearchPanel.tsx) is the search field of this demo, it gets the results and the ↑ ↓ navigation from `useHighlightSearch()`
- `HighlightSearchWrapper` marks the content to search in

The shared settings, such as the minimum length of a term and the debounce, are in [useSearchField.ts](src/common/search/useSearchField.ts). Every search term has its own color, the styles of the matches are in [searchMatches.css](src/common/search/searchMatches.css).

"Show code example" on every page opens a short version of its code: [QuickStartExample.tsx](src/pages/about/QuickStartExample.tsx), [AccordionExample.tsx](src/pages/api-permissions/AccordionExample.tsx), [TabsExample.tsx](src/pages/user-settings/TabsExample.tsx), [ArticleExample.tsx](src/pages/help-center/ArticleExample.tsx) and [TableExample.tsx](src/pages/transactions/TableExample.tsx). They are real components that work on their own, the pages show their source.

## Browsers

Matches are shown with the CSS Custom Highlight API, which doesn't change the DOM. Safari and older browsers get `<span>` tags instead, the library chooses it on its own. That is why the styles of the matches are written twice: for `::highlight()` and for the classes.

## Built with

React 19, TypeScript, Vite, React Router and plain CSS. The code examples are colored by [prism-react-renderer](https://github.com/FormidableLabs/prism-react-renderer), the tour uses [driver.js](https://driverjs.com).
