import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import { isMotionReduced, reveal, waitFor } from "./pageActions";
import { tourSteps } from "./tourSteps";
import "./tourCard.css";

type TourOptions = {
  /** Opens a page of the site without a reload */
  navigate: (path: string) => void | Promise<void>;
  onEnd: () => void;
};

/** Hides the card and the highlight while the next page is opened, see tourCard.css */
const PAGE_CHANGE_CLASS = "tour-page-change";

/**
 * Tour over the pages of the site.
 * driver.js highlights the elements and shows the card, here is what it can't do:
 * opening the page of the next step and starting a search there.
 */
const createTour = ({ navigate, onEnd }: TourOptions) => {
  let isEnded = false;
  // The next step is being prepared, the buttons don't work until it is shown
  let isMoving = false;
  // Page of the current step
  let path = "";

  const card = driver({
    steps: tourSteps.map(({ getElement, title, text, side, align }) => ({
      // The type doesn't allow a missing element, but driver.js then shows the card in the middle of the screen
      element: getElement as () => Element,
      popover: { title, description: text, side, align },
    })),
    popoverClass: "tour-card",
    showProgress: true,
    prevBtnText: "Back",
    closeBtnLabel: "Close the tour",
    animate: !isMotionReduced(),
    // A miss next to the card must not end the tour
    overlayClickBehavior: "none",
    overlayOpacity: 0.6,
    stagePadding: 6,
    stageRadius: 24,
    // See reveal()
    scrollIntoView: false,
    onNextClick: () => void goTo((card.getActiveIndex() ?? 0) + 1),
    onPrevClick: () => void goTo((card.getActiveIndex() ?? 0) - 1),
    onDoneClick: () => card.destroy(),
    onDestroyed: () => {
      isEnded = true;
      document.body.classList.remove(PAGE_CHANGE_CLASS);
      onEnd();
    },
  });

  const goTo = async (index: number) => {
    if (isMoving) return;
    isMoving = true;

    const { getElement, prepare, path: nextPath } = tourSteps[index];
    // Not at the start: nothing is highlighted yet
    const isPageLeft = card.isActive() && path !== nextPath;
    if (path !== nextPath) {
      path = nextPath;
      // The highlighted element disappears with its page. Without this the frame of the old element stays over the new page,
      // and the card moves to the corner of the screen
      document.body.classList.add(PAGE_CHANGE_CLASS);
      await navigate(nextPath);
    }
    await prepare?.();
    const element = await waitFor(getElement);
    if (element && !isEnded) await reveal(element);

    isMoving = false;
    // The user may have closed the tour in the meantime
    if (isEnded) return;

    // On a new page there is no previous element to move the highlight from, so it appears in its place
    card.setConfig({
      ...card.getConfig(),
      animate: !isPageLeft && !isMotionReduced(),
    });
    card.drive(index);
    // driver.js moves the frame in the next animation frame, before that it is still at the old place
    requestAnimationFrame(() =>
      document.body.classList.remove(PAGE_CHANGE_CLASS),
    );
  };

  return {
    start: () => goTo(0),
    /** Ends the tour if the user has left its page, e.g. with the "back" button of the browser */
    handlePageChange: (pathname: string) => {
      if (pathname === path || isEnded) return;
      isEnded = true;
      if (card.isActive()) card.destroy();
      else onEnd();
    },
  };
};

type Tour = ReturnType<typeof createTour>;

export { createTour, type Tour };
