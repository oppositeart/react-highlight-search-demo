/** What the tour does on the pages: it presses the same controls as the user */

const TIMEOUT_MS = 3000;
const CHECK_INTERVAL_MS = 50;
/** Space between the element and the edges of the free area */
const REVEAL_GAP = 12;
/** Smooth scrolling starts with a delay, so one unchanged position is not enough */
const STILL_FRAMES = 3;

const isMotionReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Repeats the check until it returns something. Gives up after a while, so the tour can't get stuck */
const waitFor = async <T>(check: () => T | null | undefined | false) => {
  const end = Date.now() + TIMEOUT_MS;
  let result = check();
  while (!result && Date.now() < end) {
    await wait(CHECK_INTERVAL_MS);
    result = check();
  }
  return result || null;
};

/** Waits until the element stops moving: sections open and the page scrolls to the match */
const waitUntilStill = async (element: Element) => {
  const end = Date.now() + TIMEOUT_MS;
  let last = "";
  let stillFrames = 0;
  while (stillFrames < STILL_FRAMES && Date.now() < end) {
    // Frames, not only time: while the browser is busy with painting, the scrolling waits too
    await new Promise(requestAnimationFrame);
    await wait(CHECK_INTERVAL_MS);

    const { top, height } = element.getBoundingClientRect();
    const position = `${Math.round(top)} ${Math.round(height)}`;
    stillFrames = position === last ? stillFrames + 1 : 0;
    last = position;
  }
};

/** Presses a button of the "Try:" block and waits for the results of its search */
const runExample = async (title: string) => {
  const button = await waitFor(() =>
    [...document.querySelectorAll<HTMLElement>(".search-examples button")].find(
      ({ textContent }) => textContent === title,
    ),
  );
  button?.click();

  // React updates the status right after the click, but not during it
  await wait(CHECK_INTERVAL_MS);
  await waitFor(() =>
    document.querySelector('.search-panel[data-status="done"]'),
  );
};

const goToNextMatch = () =>
  document
    .querySelector<HTMLElement>('.search-panel-nav[aria-label="Next match"]')
    ?.click();

/** Stops the smooth scrolling to a match when the step is about something else on the page */
const stopScrolling = () =>
  window.scrollTo({ top: window.scrollY, behavior: "instant" });

/** Scrolls the page if the element is hidden by the sticky search panel, by the card of the tour or by the edge of the screen */
const reveal = async (element: Element) => {
  await waitUntilStill(element);

  const panel = document.querySelector(".search-panel");
  // The panel sticks to the top, so it is always visible. Scrolling to it would only lead away from the found match
  if (panel?.contains(element)) return;

  // On narrow screens the card is attached to the bottom, see tourCard.css
  const card = document.querySelector(".tour-card");
  const isCardAttached = window.matchMedia("(max-width: 768px)").matches;

  const top = (panel?.getBoundingClientRect().bottom ?? 0) + REVEAL_GAP;
  const bottom =
    window.innerHeight -
    (isCardAttached ? (card?.clientHeight ?? 220) : 0) -
    REVEAL_GAP;

  const rect = element.getBoundingClientRect();
  if (rect.top >= top && rect.bottom <= bottom) return;

  // In the middle of the free area, a bigger element starts at its top
  const freeSpace = Math.max(0, bottom - top - rect.height);
  window.scrollBy({
    top: rect.top - top - freeSpace / 2,
    behavior: isMotionReduced() ? "auto" : "smooth",
  });
  await waitUntilStill(element);
};

export {
  goToNextMatch,
  isMotionReduced,
  reveal,
  runExample,
  stopScrolling,
  waitFor,
};
