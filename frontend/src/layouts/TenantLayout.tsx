import { Outlet } from "react-router-dom";
import TenantTopNav from "@/components/layout/TenantTopNav";
import TenantBottomTabBar from "@/components/layout/TenantBottomTabBar";

export default function TenantLayout() {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <TenantTopNav />
      <main className="flex-1 p-4 md:p-6 pb-20 md:pb-6">
        <Outlet />
      </main>
      <TenantBottomTabBar />
    </div>
  );
}
