import { goToNextMatch, runExample, stopScrolling } from "./pageActions";

type TourStep = {
  /** Page of the step */
  path: string;
  /** Finds the highlighted element, it may appear only after the search */
  getElement: () => Element | null | undefined;
  title: string;
  /** Can contain HTML */
  text: string;
  /** Place of the card, by default under the element at its left edge */
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  /** Runs on the page before the element is highlighted, e.g. starts a search */
  prepare?: () => Promise<void>;
};

const find = (selector: string) => () => document.querySelector(selector);

const tourSteps: TourStep[] = [
  {
    path: "/about",
    getElement: find(".about-intro"),
    title: "Add it to your project",
    text: "Install the package and wrap your content. Every page of this demo has a code example at the bottom to start from. Click Next to learn more about the features",
  },
  {
    path: "/api-permissions",
    getElement: find(".accordion"),
    title: "One search, many sections",
    text: "The tour has just searched for <b>view</b>. All sections were closed, the ones with matches opened on their own and got a yellow marker.",
    prepare: () => runExample("In every section"),
  },
  {
    path: "/api-permissions",
    getElement: find(".search-panel"),
    title: "Move between the matches",
    text: "The arrows go through the matches of all sections and scroll the page to them. <b>Enter</b> and <b>Shift+Enter</b> in the field do the same.",
    prepare: async () => {
      await runExample("In every section");
      goToNextMatch();
    },
  },
  {
    path: "/api-permissions",
    getElement: find(".accordion"),
    title: "Several words at once",
    text: "Now the search is <b>create, edit, delete</b>. Every word has its own color, and the current match is yellow.",
    prepare: () => runExample("Several terms"),
  },
  {
    path: "/user-settings",
    getElement: find(".tabs"),
    title: "Finds text in hidden tabs",
    text: "The words <b>theme</b> and <b>font</b> are not in the first tab, so the page switched to the tab that has them.",
    side: "top",
    // The words in the search field stay visible
    align: "end",
    prepare: () => runExample("Another tab"),
  },
  {
    path: "/help-center",
    getElement: () =>
      [...document.querySelectorAll(".help-article p")].find((p) =>
        p.textContent?.includes("José"),
      ),
    title: "Accents don't matter",
    text: "The search <b>cafe, jose</b> finds <b>café</b> and <b>José</b>. Case and whole words are options too.",
    prepare: () => runExample("cafe finds café"),
  },
  {
    path: "/help-center",
    getElement: find(".search-panel"),
    title: "Regular expressions",
    text: "This pattern finds every date in the article, whatever the date is.",
    prepare: async () => {
      await runExample("Dates by a pattern");
      // The first dates are out of sight on phones
      goToNextMatch();
    },
  },
  {
    path: "/help-center",
    getElement: find(".help-matches"),
    title: "Build your own list of matches",
    text: "The library gives you all matches with their places in the text. Click one of them, and the article scrolls to it.",
    side: "left",
    prepare: () => runExample("A color per word"),
  },
  {
    path: "/transactions",
    getElement: find(".transactions-toolbar"),
    title: "Fast on big pages",
    text: "There are 1,000 rows and thousands of matches here. The matches are painted with the CSS Custom Highlight API or with span tags: switch between them and compare the speed.",
    prepare: async () => {
      await runExample("Thousands of matches");
      // The page goes to the first row, away from the toolbar
      stopScrolling();
    },
  },
];

export { tourSteps };
