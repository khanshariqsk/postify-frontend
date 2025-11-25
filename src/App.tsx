import { ErrorBoundary } from "@/components/ErrorBoundary";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AppRouter } from "@/routes/AppRouter";
import { Toaster } from "sonner";

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="system" storageKey="app-theme">
        <AppRouter />
        <Toaster richColors position="bottom-right" />
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
