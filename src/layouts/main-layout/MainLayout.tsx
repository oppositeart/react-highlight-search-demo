import { Outlet } from "react-router";

import { SideMenu } from "./SideMenu";
import "./mainLayout.css";

const MainLayout = () => {
  return (
    <div className="main-layout">
      <SideMenu />
      <div className="main-layout-outlet">
        <Outlet />
      </div>
    </div>
  );
};

export { MainLayout };
