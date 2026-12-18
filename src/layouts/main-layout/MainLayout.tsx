import { NavLink, Outlet } from "react-router";

import "./mainLayout.css";

const menu = [
  { to: "/api-permissions", title: "Api Permissions" },
  { to: "/user-settings", title: "User Settings" },
];

const MainLayout = () => {
  return (
    <div className="main-layout">
      <div className="side-menu">
        {menu.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `side-menu-item ${isActive ? "active" : ""}`
            }
          >
            {item.title}
          </NavLink>
        ))}
      </div>
      <div className="main-layout-outlet">
        <Outlet />
      </div>
    </div>
  );
};

export { MainLayout };
