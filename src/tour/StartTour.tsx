import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import carIcon from "../assets/icons/car.svg";
import { Icon } from "../common/icon";
import type { Tour } from "./createTour";
import "./startTour.css";

/**
 * Button that starts the tour, visible on the About page.
 * Has to be in the layout: the tour goes over the pages, so it can't live on one of them.
 */
const StartTour = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const tourRef = useRef<Tour>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  // The button bounces once after the site is loaded, not every time the user comes back to the page
  const [isNew, setIsNew] = useState(true);

  useEffect(() => {
    tourRef.current?.handlePageChange(pathname);
  }, [pathname]);

  const startTour = async () => {
    setIsNew(false);
    // Loaded on demand: most visitors don't need the code of the tour
    const { createTour } = await import("./createTour");
    if (tourRef.current) return;

    tourRef.current = createTour({
      navigate,
      onEnd: () => {
        tourRef.current = null;
        // The tour ends on the About page, but can be closed on any other
        buttonRef.current?.focus({ preventScroll: true });
      },
    });
    await tourRef.current.start();
  };

  if (pathname !== "/about") return null;

  return (
    <button
      ref={buttonRef}
      type="button"
      className={`start-tour ${isNew ? "start-tour--new" : ""}`}
      onClick={() => void startTour()}
      onAnimationEnd={() => setIsNew(false)}
    >
      <Icon src={carIcon} size={20} />
      Start tour
    </button>
  );
};

export { StartTour };
