import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import { Layout } from "./components/Layout";
import type { NavPage } from "./components/Sidebar";
import { CandidatesPage } from "./pages/CandidatesPage";
import { DashboardPage } from "./pages/DashboardPage";
import { JobsPage } from "./pages/JobsPage";
import { LoginPage } from "./pages/LoginPage";
import { MessagesPage } from "./pages/MessagesPage";
import { SchedulePage } from "./pages/SchedulePage";
import { SettingsPage } from "./pages/SettingsPage";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [activePage, setActivePage] = useState<NavPage>("dashboard");

  const login = () => {
    setIsLoggingIn(true);
    setTimeout(() => {
      setIsAuthenticated(true);
      setIsLoggingIn(false);
    }, 800);
  };

  const logout = () => setIsAuthenticated(false);

  if (!isAuthenticated) {
    return (
      <>
        <LoginPage onLogin={login} isLoggingIn={isLoggingIn} />
        <Toaster />
      </>
    );
  }

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <DashboardPage onNavigate={setActivePage} />;
      case "jobs":
        return <JobsPage />;
      case "candidates":
        return <CandidatesPage />;
      case "messages":
        return <MessagesPage />;
      case "schedule":
        return <SchedulePage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <DashboardPage onNavigate={setActivePage} />;
    }
  };

  return (
    <>
      <Layout
        activePage={activePage}
        onNavigate={setActivePage}
        onLogout={logout}
        userName="Sarah Jenkins"
      >
        {renderPage()}
      </Layout>
      <Toaster />
    </>
  );
}
