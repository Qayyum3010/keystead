import { Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { useTheme } from "@/hooks/useTheme";
import Login from "@/pages/Login";
import { ProtectedRoute } from "@/components/ProtectedRoute";

function ThemeTestButton() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      className="px-4 py-2 rounded-lg bg-primary text-on-primary"
    >
      Current theme: {theme}
    </button>
  );
}

function Placeholder({ label }: { label: string }) {
  return (
    <div className="min-h-screen bg-surface text-on-surface dark:bg-brand-navy dark:text-white flex items-center justify-center">
      <ThemeTestButton />
      <p className="ml-4">{label}</p>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["landlord", "property_manager"]}>
              <Placeholder label="Landlord/PM dashboard placeholder" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/portal"
          element={
            <ProtectedRoute allowedRoles={["tenant"]}>
              <Placeholder label="Tenant portal placeholder" />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Placeholder label="Keystead" />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
