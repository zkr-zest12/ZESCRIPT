import { useEffect, useState } from "react";
import { Clock, Globe, KeyRound, LogOut, Moon, Sun, X } from "lucide-react";
import { useApp } from "../context/AppContext";
import { LANGUAGE_OPTIONS } from "../i18n";

function formatRemainingTime(expiresAt: number | null, now: number): string {
  if (expiresAt === null) return "Lifetime";
  const diff = Math.max(0, expiresAt - now);
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  if (days > 0) return `${days}d ${hours}h ${pad(minutes)}m ${pad(seconds)}s`;
  if (hours > 0) return `${hours}h ${pad(minutes)}m ${pad(seconds)}s`;
  if (minutes > 0) return `${minutes}m ${pad(seconds)}s`;
  return `${seconds}s`;
}

export function SettingsModal({ onClose }: { onClose: () => void }) {
  const {
    appearance,
    setAppearance,
    accessKeyExpiresAt,
    accessKeyLabel,
    logoutKey,
    username,
    setUsername,
    setAvatarUrl,
    robuxBalance,
    setRobuxBalance,
    setIsPremium,
    setUserId,
    language,
    setLanguage,
    t,
  } = useApp();

  const [usernameInput, setUsernameInput] = useState(username);
  const [balanceInput, setBalanceInput] = useState(robuxBalance);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (accessKeyExpiresAt === null) return;
    setNow(Date.now());
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [accessKeyExpiresAt]);

  const handleSave = async () => {
    const trimmed = usernameInput.trim();
    setRobuxBalance(balanceInput || robuxBalance);

    if (!trimmed) {
      onClose();
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `/api/roblox/users/by-username/${encodeURIComponent(trimmed)}`
      );
      if (res.ok) {
        const data = await res.json();
        setUsername(data.username);
        setAvatarUrl(data.avatarUrl);
        setIsPremium(data.isPremium ?? false);
        setUserId(data.id ?? null);
        onClose();
      } else {
        setError("User not found");
      }
    } catch {
      setError("Could not reach Roblox");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-gray-100 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent placeholder:text-gray-400";

  const currentLang =
    LANGUAGE_OPTIONS.find((item) => item.code === language) ?? LANGUAGE_OPTIONS[0];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-2xl shadow-2xl border border-gray-200 w-[360px] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-gray-100">
          <span className="text-base font-bold text-gray-900">
            {t.settingsTitle}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-4 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              {t.settingsUsername}
            </label>
            <input
              className={inputClass}
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="e.g. ZKR_ZEST"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              {t.settingsBalance}
            </label>
            <input
              className={inputClass}
              value={balanceInput}
              onChange={(e) => setBalanceInput(e.target.value.replace(/\D/g, ""))}
              placeholder="0"
              inputMode="numeric"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              {t.settingsAppearance}
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setAppearance("dark")}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                  appearance === "dark"
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "bg-gray-100 border-gray-200 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Moon size={14} /> {t.settingsDark}
              </button>
              <button
                type="button"
                onClick={() => setAppearance("light")}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                  appearance === "light"
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "bg-gray-100 border-gray-200 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Sun size={14} /> {t.settingsLight}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-1.5">
              <Globe size={12} /> {t.settingsLangCurrency}
            </label>
            <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto pr-0.5">
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLanguage(opt.code)}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold border transition-colors text-left ${
                    language === opt.code
                      ? "bg-blue-600 border-blue-600 text-white"
                      : "bg-gray-100 border-gray-200 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <span>{opt.label}</span>
                  <span
                    className={`font-bold ml-1 shrink-0 ${
                      language === opt.code ? "text-white/80" : "text-gray-400"
                    }`}
                  >
                    {opt.symbol}
                  </span>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-gray-400 -mt-1">
              {t.settingsCurrently}: {currentLang.currency} ({currentLang.symbol})
            </p>
          </div>

          <div className="flex flex-col gap-2 pt-1 border-t border-gray-100">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-1.5">
              <KeyRound size={12} /> Access Key Time Remaining
            </label>
            <div className="flex items-center justify-between gap-2 rounded-xl bg-gray-100 border border-gray-200 px-3 py-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <Clock size={14} className="text-blue-600 shrink-0" />
                <span className="text-sm font-bold text-gray-900 font-mono">
                  {formatRemainingTime(accessKeyExpiresAt, now)}
                </span>
              </div>
              {accessKeyLabel && (
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-blue-100 text-blue-700 shrink-0">
                  {accessKeyLabel}
                </span>
              )}
            </div>
          </div>

          {error && <p className="text-xs text-red-500 text-center -mt-1">{error}</p>}

          <button
            type="button"
            onClick={handleSave}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold py-3 rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
          >
            {loading && (
              <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            )}
            {loading ? t.settingsLookingUp : t.settingsSave}
          </button>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setUsername("");
                setAvatarUrl(null);
                setIsPremium(false);
                setUserId(null);
                onClose();
              }}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2.5 rounded-xl text-xs transition-colors"
            >
              Switch Account
            </button>
            <button
              type="button"
              onClick={() => {
                logoutKey();
                onClose();
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 font-semibold py-2.5 rounded-xl text-xs transition-colors"
            >
              <LogOut size={13} />
              Log Out Key
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
