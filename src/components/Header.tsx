import { useState } from "react";
import { Menu, Search, Settings } from "lucide-react";
import { useApp } from "../context/AppContext";
import { RobuxIcon } from "./Icons";
import { SettingsModal } from "./SettingsModal";

export type AppTab = "marketplace" | "robux";

export function Header({
  activeTab,
  onTabChange,
}: {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { username, avatarUrl, t } = useApp();
  const initial = (username[0] ?? "?").toUpperCase();

  const navItems: Array<{ label: string; tab?: AppTab }> = [
    { label: t.navCharts },
    { label: t.navMarketplace, tab: "marketplace" },
    { label: t.navCreate },
    { label: t.navRobux, tab: "robux" },
  ];

  return (
    <>
      {settingsOpen && <SettingsModal onClose={() => setSettingsOpen(false)} />}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-[#191a1f] border-b border-gray-200 dark:border-[#303133] transition-colors duration-200">
        <div className="flex items-center px-2 h-12 gap-3 bg-white dark:bg-[#191a1f]">
          <button
            type="button"
            className="p-1 text-gray-700 dark:text-white hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
            aria-label="Menu"
          >
            <Menu size={22} />
          </button>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            fill="none"
            viewBox="0 0 56 56"
            className="text-gray-900 dark:text-white shrink-0"
          >
            <path
              fill="currentColor"
              d="M11.676 0 0 44.166 43.577 56l11.676-44.166zm20.409 35.827-12.177-3.308 3.264-12.342 12.182 3.308z"
            />
          </svg>

          <div className="flex-1" />

          <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-[#2a2b2f] flex items-center justify-center overflow-hidden shrink-0 border border-gray-300 dark:border-[#3c3d43]">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={username}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-sm font-bold text-gray-600 dark:text-gray-200">
                {initial}
              </span>
            )}
          </div>

          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center text-gray-700 dark:text-white hover:text-gray-900 dark:hover:text-gray-200 transition-colors shrink-0"
            aria-label="Search"
          >
            <Search size={22} />
          </button>

          <button
            type="button"
            onClick={() => onTabChange("robux")}
            className="w-8 h-8 flex items-center justify-center text-gray-700 dark:text-white hover:text-gray-900 dark:hover:text-gray-200 transition-colors shrink-0"
            aria-label="Robux"
          >
            <RobuxIcon size={26} className="text-gray-700 dark:text-gray-300" />
          </button>

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="w-8 h-8 flex items-center justify-center text-gray-700 dark:text-white hover:text-gray-900 dark:hover:text-gray-200 transition-colors shrink-0"
            aria-label="Settings"
          >
            <Settings size={22} />
          </button>
        </div>

        <div className="flex items-center h-9 bg-white dark:bg-[#191a1f] border-t border-gray-100 dark:border-[#303133]">
          {navItems.map(({ label, tab }) => {
            const isActive = tab === activeTab;
            return (
              <a
                key={label}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (tab) onTabChange(tab);
                }}
                className={`flex-1 flex items-center justify-center py-1.5 text-base font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "text-gray-900 dark:text-white"
                    : "text-gray-700 dark:text-white/85 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                {label}
              </a>
            );
          })}
        </div>
      </header>
    </>
  );
}
