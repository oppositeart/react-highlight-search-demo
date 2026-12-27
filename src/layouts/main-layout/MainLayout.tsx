import { Outlet } from "react-router";

import { ScrollTopButton } from "./ScrollTopButton";
import { SideMenu } from "./SideMenu";
import "./mainLayout.css";

const MainLayout = () => {
  return (
    <div className="main-layout">
      <SideMenu />
      {/* Before the page, so after a jump to the top Tab goes to the first control of the page */}
      <ScrollTopButton />
      <main className="main-layout-outlet">
        <Outlet />
      </main>
    </div>
  );
};

export { MainLayout };
