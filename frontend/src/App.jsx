import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ReportIssue from "./pages/ReportIssue";
import Notification from "./pages/Notifications";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Reports from "./pages/Reports";
import AIAssistant from "./pages/AIAssistant";
import AdminDashboard from "./pages/admin/AdminDashboard";

import { LanguageProvider } from "./context/LanguageContext";

function App() {
  const compactMode = localStorage.getItem("compactMode") === "true";
  const animations = localStorage.getItem("animations") !== "false";

  return (
    <LanguageProvider>
      <Router>
        <div
          className={`min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white ${
            compactMode ? "compact-mode" : ""
          } ${animations ? "" : "no-animations"}`}
        >
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Navbar />
                  <main className="min-h-[calc(100vh-80px)]">
                    <LandingPage />
                  </main>
                </>
              }
            />

            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/report" element={<ReportIssue />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/reports/:id" element={<Reports />} />
            <Route path="/ai-assistant" element={<AIAssistant />} />
            <Route path="/notifications" element={<Notification />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
