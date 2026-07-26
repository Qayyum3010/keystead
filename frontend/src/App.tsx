import { Routes } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { PublicRoutes } from "@/routes/publicRoutes";
import { LandlordRoutes } from "@/routes/landlordRoutes";
import { TenantRoutes } from "@/routes/tenantRoutes";
import { queryClient } from "@/lib/queryClient";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <Routes>
          {PublicRoutes()}
          {LandlordRoutes()}
          {TenantRoutes()}
        </Routes>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
