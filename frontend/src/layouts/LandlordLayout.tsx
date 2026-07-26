import { Outlet } from "react-router-dom";
import SideNavBar from "@/components/layout/SideNavBar";
import TopNavBar from "@/components/layout/TopNavBar";

export default function LandlordLayout() {
  return (
    <div className="flex min-h-screen bg-surface">
      <SideNavBar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopNavBar />
        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
