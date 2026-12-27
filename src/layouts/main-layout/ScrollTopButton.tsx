import { useEffect, useState } from "react";
import { useLocation } from "react-router";

import arrowUpIcon from "../../assets/icons/arrow-up.svg";
import { Icon } from "../../common/icon";
import "./scrollTopButton.css";

/** How far to scroll before the button appears, in pixels */
const SHOW_AFTER = 200;

/** The window and the boxes that scroll instead of it, marked with data-page-scroller */
const getScrollers = () => [
  document.documentElement,
  ...document.querySelectorAll("[data-page-scroller]"),
];

const ScrollTopButton = () => {
  const { pathname } = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  // Another page may be shorter or have no box of its own, so the check runs again after a move to it
  useEffect(() => {
    const update = () =>
      setIsVisible(getScrollers().some((el) => el.scrollTop > SHOW_AFTER));

    update();
    // Scroll events of the boxes don't bubble, but they can be captured
    const options = { capture: true, passive: true };
    document.addEventListener("scroll", update, options);
    window.addEventListener("resize", update);

    return () => {
      document.removeEventListener("scroll", update, options);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  const scrollToTop = () => {
    const isMotionReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    getScrollers().forEach((el) =>
      el.scrollTo({ top: 0, behavior: isMotionReduced ? "auto" : "smooth" }),
    );
  };

  return (
    <button
      type="button"
      className={`scroll-top ${isVisible ? "scroll-top--visible" : ""}`}
      aria-label="Back to top"
      title="Back to top"
      onClick={scrollToTop}
    >
      <Icon src={arrowUpIcon} size={22} />
      Top
    </button>
  );
};

export { ScrollTopButton };
