import { Outlet } from "react-router";

import { SideMenu } from "./SideMenu";
import "./mainLayout.css";

const MainLayout = () => {
  return (
    <div className="main-layout">
      <SideMenu />
      <main className="main-layout-outlet">
        <Outlet />
      </main>
    </div>
  );
};

export { MainLayout };
