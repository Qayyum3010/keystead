import { ThemeProvider } from "@/contexts/ThemeContext";
import { useTheme } from "@/hooks/useTheme";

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

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-surface text-on-surface dark:bg-brand-navy dark:text-white flex items-center justify-center">
        <ThemeTestButton />
      </div>
    </ThemeProvider>
  );
}

export default App;
