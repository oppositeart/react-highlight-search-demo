import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router";
import arrowsSwapIcon from "../../assets/icons/arrows-swap.svg";
import closeIcon from "../../assets/icons/close.svg";
import helpIcon from "../../assets/icons/help.svg";
import menuIcon from "../../assets/icons/menu.svg";
import packageIcon from "../../assets/icons/package.svg";
import shieldCheckIcon from "../../assets/icons/shield-check.svg";
import slidersIcon from "../../assets/icons/sliders.svg";
import { Icon } from "../../common/icon";
import "./sideMenu.css";

const menu = [
  { to: "/about", title: "About", icon: packageIcon },
  { to: "/api-permissions", title: "Api Permissions", icon: shieldCheckIcon },
  { to: "/user-settings", title: "User Settings", icon: slidersIcon },
  { to: "/help-center", title: "Help Center", icon: helpIcon },
  { to: "/transactions", title: "Transactions", icon: arrowsSwapIcon },
];

/**
 * Side menu. On narrow and low screens it becomes a drawer that slides in from the left over the dimmed page,
 * the switch between the two views is done by the media query in sideMenu.css.
 */
const SideMenu = () => {
  // Matters for the drawer only, on big screens the menu is always visible
  const [isOpen, setIsOpen] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) closeButtonRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    openButtonRef.current?.focus({ preventScroll: true });
  };

  return (
    <div
      className="side-menu-root"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) close();
      }}
    >
      <button
        ref={openButtonRef}
        type="button"
        className="side-menu-open"
        aria-label="Open menu"
        aria-expanded={isOpen}
        aria-controls="side-menu"
        onClick={() => setIsOpen(true)}
      >
        <Icon src={menuIcon} />
      </button>

      <div
        className={`side-menu-backdrop ${isOpen ? "side-menu-backdrop--open" : ""}`}
        onClick={close}
      />

      <nav
        id="side-menu"
        className={`side-menu ${isOpen ? "side-menu--open" : ""}`}
        aria-label="Main"
        onBlur={({ currentTarget, relatedTarget }) => {
          // The keyboard focus has moved to the page under the drawer
          if (relatedTarget && !currentTarget.contains(relatedTarget)) {
            setIsOpen(false);
          }
        }}
      >
        <div className="side-menu-header">
          <span className="side-menu-title">Menu</span>
          <button
            ref={closeButtonRef}
            type="button"
            className="side-menu-close"
            aria-label="Close menu"
            onClick={close}
          >
            <Icon src={closeIcon} size={22} />
          </button>
        </div>

        {menu.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `side-menu-item ${isActive ? "active" : ""}`
            }
            onClick={() => setIsOpen(false)}
          >
            <Icon src={item.icon} />
            {item.title}
          </NavLink>
        ))}

        <p className="side-menu-author">
          Made by Vladyslav Dotsenko
          <a
            href="https://github.com/oppositeart"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </p>
      </nav>
    </div>
  );
};

export { SideMenu };
