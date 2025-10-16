import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider, useTheme } from "@/providers/ThemeProvider";
import Header from "@/components/Header";
import Home from "@/pages/Home";
import Admin from "@/pages/Admin";
import NotFound from "@/pages/not-found";

function AppContent() {
  const { theme, toggleTheme } = useTheme();
  const [location, setLocation] = useLocation();
  
  const isAdminPage = location === "/admin";

  return (
    <>
      {!isAdminPage && (
        <Header 
          isDark={theme === "dark"} 
          toggleTheme={toggleTheme}
          onNavigateToAdmin={() => setLocation("/admin")}
        />
      )}
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/admin" component={Admin} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <AppContent />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
