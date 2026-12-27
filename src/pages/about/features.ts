import arrowsUpDownIcon from "../../assets/icons/arrows-up-down.svg";
import boltIcon from "../../assets/icons/bolt.svg";
import dropletIcon from "../../assets/icons/droplet.svg";
import layersIcon from "../../assets/icons/layers.svg";
import packageIcon from "../../assets/icons/package.svg";
import patternIcon from "../../assets/icons/pattern.svg";
import refreshIcon from "../../assets/icons/refresh.svg";
import sectionsIcon from "../../assets/icons/sections.svg";
import tagIcon from "../../assets/icons/tag.svg";

type Feature = {
  /** File from assets/icons */
  icon: string;
  title: string;
  text: string;
  /** Page of the demo where the feature can be tried */
  page?: { to: string; title: string };
};

const pages = {
  permissions: { to: "/api-permissions", title: "Api Permissions" },
  settings: { to: "/user-settings", title: "User Settings" },
  help: { to: "/help-center", title: "Help Center" },
  transactions: { to: "/transactions", title: "Transactions" },
};

/** Features from the description of the library on npm */
const features: Feature[] = [
  {
    icon: boltIcon,
    title: "Fast",
    text: "The browser paints the matches with the CSS Custom Highlight API, no elements are added. In Chromium that is about twice as fast as wrapping them in tags.",
    page: pages.transactions,
  },
  {
    icon: layersIcon,
    title: "Deep search",
    text: "Finds text at any nesting level, also across inline elements like bold text and links.",
    page: pages.help,
  },
  {
    icon: sectionsIcon,
    title: "One search, many sections",
    text: "A provider collects the results of every wrapper, counts matches per section and keeps them in document order.",
    page: pages.permissions,
  },
  {
    icon: arrowsUpDownIcon,
    title: "Built-in navigation",
    text: "Next, previous and any match by its index, from a hook or a ref. The active match has its own style and is scrolled into view.",
    page: pages.settings,
  },
  {
    icon: tagIcon,
    title: "Multiple terms",
    text: "Search for several words at once. Each one has its own name to style, so every word can have its own color.",
    page: pages.help,
  },
  {
    icon: patternIcon,
    title: "Flexible matching",
    text: "Whole words or word starts in any script, search without accents, and regular expressions when you want a pattern.",
    page: pages.help,
  },
  {
    icon: refreshIcon,
    title: "Stays in sync",
    text: "Highlights update when the content re-renders. One attribute excludes the content that should not be searched.",
    page: pages.settings,
  },
  {
    icon: dropletIcon,
    title: "Your own styles",
    text: "Style the matches with ::highlight() rules, classes or inline styles.",
  },
  {
    icon: packageIcon,
    title: "No dependencies",
    text: "Has TypeScript types and works with React 16.14 and newer, and with Next.js.",
  },
];

export { features };
