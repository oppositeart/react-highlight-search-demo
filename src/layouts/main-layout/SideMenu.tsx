import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router";

const menu = [
  { to: "/api-permissions", title: "Api Permissions" },
  { to: "/user-settings", title: "User Settings" },
];

/**
 * Side menu. On narrow screens it becomes a drawer that slides in from the left over the dimmed page,
 * the switch between the two views is done by the media query in mainLayout.css.
 */
const SideMenu = () => {
  // Matters on narrow screens only, on wide ones the menu is always visible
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
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
          <path d="M2 4h16M2 10h16M2 16h16" />
        </svg>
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
            <svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true">
              <path d="m4 4 12 12M16 4 4 16" />
            </svg>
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
            {item.title}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export { SideMenu };
