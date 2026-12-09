/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from "react";
import { Header } from "./components/Header";
import { AppProvider, useApp } from "./context/AppContext";
import { RobuxPage } from "./pages/RobuxPage";

function Layout() {
  const { appearance } = useApp();

  useEffect(() => {
    const root = document.documentElement;
    if (appearance === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [appearance]);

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
