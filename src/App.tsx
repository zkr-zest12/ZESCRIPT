/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { AccessKeyScreen } from "./components/AccessKeyScreen";
import { AdminPanel } from "./components/AdminPanel";
import { Header, type AppTab } from "./components/Header";
import { LoginScreen } from "./components/LoginScreen";
import { AppProvider, useApp, type RobloxUser } from "./context/AppContext";
import { MarketplacePage } from "./pages/MarketplacePage";
import { RobuxPage } from "./pages/RobuxPage";

function Layout() {
  const { appearance, accessToken, adminToken, username } = useApp();
  const [activeTab, setActiveTab] = useState<AppTab>("robux");
  const [friends, setFriends] = useState<RobloxUser[]>([]);
  const [friendsLoading, setFriendsLoading] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (appearance === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [appearance]);

  useEffect(() => {
    if (!accessToken || !username) return;
    let active = true;
    setFriendsLoading(true);
    fetch("/api/roblox/users/featured")
      .then((res) => res.json())
      .then((data) => {
        if (active) setFriends(data.users ?? []);
      })
      .catch(() => {
        if (active) setFriends([]);
      })
      .finally(() => {
        if (active) setFriendsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [accessToken, username]);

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
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="pt-[84px]">
        {activeTab === "marketplace" ? (
          <MarketplacePage
            onGoToRobux={() => setActiveTab("robux")}
            friends={friends}
            friendsLoading={friendsLoading}
          />
        ) : (
          <RobuxPage friends={friends} friendsLoading={friendsLoading} />
        )}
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
