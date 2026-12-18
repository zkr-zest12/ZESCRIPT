import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getTranslations, LANGUAGE_OPTIONS, type TranslationStrings } from "../i18n";

export interface RobloxUser {
  id: number;
  username: string;
  displayName: string;
  avatarUrl: string | null;
  hasVerifiedBadge?: boolean;
  isPremium?: boolean;
}

interface AppContextValue {
  appearance: "dark" | "light";
  setAppearance: (val: "dark" | "light") => void;
  accessToken: string | null;
  setAccessToken: (val: string | null) => void;
  accessKeyExpiresAt: number | null;
  setAccessKeyExpiresAt: (val: number | null) => void;
  accessKeyLabel: string | null;
  setAccessKeyLabel: (val: string | null) => void;
  accessKeyError: string | null;
  setAccessKeyError: (val: string | null) => void;
  logoutKey: (reason?: string) => void;
  adminToken: string | null;
  setAdminToken: (val: string | null) => void;
  username: string;
  setUsername: (val: string) => void;
  avatarUrl: string | null;
  setAvatarUrl: (val: string | null) => void;
  robuxBalance: string;
  setRobuxBalance: (val: string) => void;
  isPremium: boolean;
  setIsPremium: (val: boolean) => void;
  userId: number | null;
  setUserId: (val: number | null) => void;
  language: string;
  setLanguage: (val: string) => void;
  currencySymbol: string;
  formatPrice: (pricePhp: number) => string;
  t: TranslationStrings;
}

function createPriceFormatter(symbol: string, rate: number) {
  return (pricePhp: number): string => {
    const converted = pricePhp * rate;
    if (converted >= 1_000_000) {
      return `${symbol}${(converted / 1_000_000).toFixed(1)}M`;
    }
    if (converted >= 10_000) {
      return `${symbol}${(converted / 1_000).toFixed(1)}k`;
    }
    const rounded = Math.round(converted * 100) / 100;
    return `${symbol}${rounded.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };
}

const AppContext = createContext<AppContextValue>({
  appearance: "dark",
  setAppearance: () => {},
  accessToken: null,
  setAccessToken: () => {},
  accessKeyExpiresAt: null,
  setAccessKeyExpiresAt: () => {},
  accessKeyLabel: null,
  setAccessKeyLabel: () => {},
  accessKeyError: null,
  setAccessKeyError: () => {},
  logoutKey: () => {},
  adminToken: null,
  setAdminToken: () => {},
  username: "",
  setUsername: () => {},
  avatarUrl: null,
  setAvatarUrl: () => {},
  robuxBalance: "10000",
  setRobuxBalance: () => {},
  isPremium: false,
  setIsPremium: () => {},
  userId: null,
  setUserId: () => {},
  language: "en-US",
  setLanguage: () => {},
  currencySymbol: "$",
  formatPrice: (pricePhp) => `$${(pricePhp * 0.0175).toFixed(2)}`,
  t: getTranslations("en-US"),
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [appearance, setAppearance] = useState<"dark" | "light">("dark");
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [accessKeyExpiresAt, setAccessKeyExpiresAt] = useState<number | null>(
    null
  );
  const [accessKeyLabel, setAccessKeyLabel] = useState<string | null>(null);
  const [accessKeyError, setAccessKeyError] = useState<string | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [username, setUsername] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [robuxBalance, setRobuxBalance] = useState("10000");
  const [isPremium, setIsPremium] = useState(false);
  const [userId, setUserId] = useState<number | null>(null);
  const [language, setLanguage] = useState("en-US");

  const logoutKey = useCallback((reason?: string) => {
    setAccessToken(null);
    setAccessKeyExpiresAt(null);
    setAccessKeyLabel(null);
    setUsername("");
    setAvatarUrl(null);
    setIsPremium(false);
    setUserId(null);
    setAccessKeyError(reason ?? null);
  }, []);

  useEffect(() => {
    if (!accessToken || accessKeyExpiresAt === null) return;

    const remaining = accessKeyExpiresAt - Date.now();
    if (remaining <= 0) {
      logoutKey("Your access key has expired. Please enter a new key.");
      return;
    }

    const timeoutMs = Math.min(remaining, 2_147_483_647);
    const timer = window.setTimeout(() => {
      if (Date.now() >= accessKeyExpiresAt) {
        logoutKey("Your access key has expired. Please enter a new key.");
      }
    }, timeoutMs);

    return () => window.clearTimeout(timer);
  }, [accessToken, accessKeyExpiresAt, logoutKey]);

  useEffect(() => {
    if (!accessToken) return;

    let cancelled = false;
    const verifyActiveSession = async () => {
      try {
        const res = await fetch("/api/auth/check-access", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        if (cancelled) return;
        if (res.status === 401 || res.status === 403) {
          const data = await res.json().catch(() => ({}));
          logoutKey(
            data.error || "Your access key has expired or was revoked."
          );
        }
      } catch {
        // Ignore transient offline/network errors
      }
    };

    const interval = window.setInterval(verifyActiveSession, 15_000);
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        verifyActiveSession();
      }
    };
    window.addEventListener("focus", verifyActiveSession);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
      window.removeEventListener("focus", verifyActiveSession);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [accessToken, logoutKey]);

  const { currencySymbol, formatPrice, t } = useMemo(() => {
    const option =
      LANGUAGE_OPTIONS.find((item) => item.code === language) ?? LANGUAGE_OPTIONS[0];
    return {
      currencySymbol: option.symbol,
      formatPrice: createPriceFormatter(option.symbol, option.rate),
      t: getTranslations(language),
    };
  }, [language]);

  return (
    <AppContext.Provider
      value={{
        appearance,
        setAppearance,
        accessToken,
        setAccessToken,
        accessKeyExpiresAt,
        setAccessKeyExpiresAt,
        accessKeyLabel,
        setAccessKeyLabel,
        accessKeyError,
        setAccessKeyError,
        logoutKey,
        adminToken,
        setAdminToken,
        username,
        setUsername,
        avatarUrl,
        setAvatarUrl,
        robuxBalance,
        setRobuxBalance,
        isPremium,
        setIsPremium,
        userId,
        setUserId,
        language,
        setLanguage,
        currencySymbol,
        formatPrice,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
