import { Routes } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { ToastProvider } from "@/contexts/ToastContext";
import { PublicRoutes } from "@/routes/publicRoutes";
import { LandlordRoutes } from "@/routes/landlordRoutes";
import { TenantRoutes } from "@/routes/tenantRoutes";
import { MessagingRoutes } from "@/routes/messagingRoutes";
import { queryClient } from "@/lib/queryClient";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <ToastProvider>
          <Routes>
            {PublicRoutes()}
            {LandlordRoutes()}
            {TenantRoutes()}
            {MessagingRoutes()}
          </Routes>
        </ToastProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
