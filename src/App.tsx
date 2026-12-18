/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from "react";
import { AccessKeyScreen } from "./components/AccessKeyScreen";
import { AdminPanel } from "./components/AdminPanel";
import { Header } from "./components/Header";
import { LoginScreen } from "./components/LoginScreen";
import { AppProvider, useApp } from "./context/AppContext";
import { RobuxPage } from "./pages/RobuxPage";

function Layout() {
  const { appearance, accessToken, adminToken, username } = useApp();

  useEffect(() => {
    const root = document.documentElement;
    if (appearance === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [appearance]);

  if (adminToken) {
    return <AdminPanel />;
  }

  if (!accessToken) {
    return <AccessKeyScreen />;
  }

  if (!username) {
    return <LoginScreen />;
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-200">
      <Header />
      <main className="pt-[88px]">
        <RobuxPage />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Layout />
    </AppProvider>
  );
}
