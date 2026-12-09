import React, { createContext, useContext, useMemo, useState } from "react";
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
  username: "akri0670",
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
  const [username, setUsername] = useState("akri0670");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [robuxBalance, setRobuxBalance] = useState("10000");
  const [isPremium, setIsPremium] = useState(false);
  const [userId, setUserId] = useState<number | null>(null);
  const [language, setLanguage] = useState("en-US");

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
