import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  Check,
  Clock,
  Copy,
  KeyRound,
  LogOut,
  Plus,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { useApp } from "../context/AppContext";

type DurationUnit = "minutes" | "hours" | "days" | "months" | "lifetime";

interface KeyItem {
  code: string;
  durationUnit: DurationUnit;
  durationValue: number | null;
  durationLabel: string;
  createdAt: number;
  expiresAt: number | null;
  expired: boolean;
}

const KEY_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generateClientCode(): string {
  let suffix = "";
  const arr = new Uint8Array(7);
  crypto.getRandomValues(arr);
  for (let i = 0; i < 7; i += 1) {
    suffix += KEY_CHARS[arr[i] % KEY_CHARS.length];
  }
  return `KEY-${suffix}`;
}

function formatRemaining(expiresAt: number | null, now: number): string {
  if (expiresAt === null) return "Never expires";
  const diff = Math.max(0, expiresAt - now);
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  if (days > 0) return `${days}d ${hours}h ${pad(minutes)}m ${pad(seconds)}s left`;
  if (hours > 0) return `${hours}h ${pad(minutes)}m ${pad(seconds)}s left`;
  if (minutes > 0) return `${minutes}m ${pad(seconds)}s left`;
  return `${seconds}s left`;
}

export function AdminPanel() {
  const { adminToken, setAdminToken } = useApp();

  const [keys, setKeys] = useState<KeyItem[]>([]);
  const [loadingKeys, setLoadingKeys] = useState(true);
  const [now, setNow] = useState(() => Date.now());

  const [codeInput, setCodeInput] = useState(() => generateClientCode());
  const [durationUnit, setDurationUnit] = useState<DurationUnit>("days");
  const [durationValue, setDurationValue] = useState("1");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const fetchKeys = useCallback(
    async (silent = false) => {
      if (!adminToken) return;
      if (!silent) setLoadingKeys(true);
      try {
        const res = await fetch("/api/admin/keys", {
          headers: {
            Authorization: `Bearer ${adminToken}`,
          },
        });
        if (res.status === 401) {
          setAdminToken(null);
          return;
        }
        if (res.ok) {
          const data = await res.json();
          const currentNow = Date.now();
          const activeKeys = (data.keys ?? []).filter(
            (item: KeyItem) =>
              item.expiresAt === null || item.expiresAt > currentNow
          );
          setKeys(activeKeys);
          setNow(currentNow);
        }
      } catch {
        // Keep existing list on transient error
      } finally {
        if (!silent) setLoadingKeys(false);
      }
    },
    [adminToken, setAdminToken]
  );

  useEffect(() => {
    fetchKeys();
  }, [fetchKeys]);

  const hasTimedKeys = keys.some((item) => item.expiresAt !== null);

  useEffect(() => {
    if (!hasTimedKeys) return;
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [hasTimedKeys]);

  const hasExpiredKey = keys.some(
    (item) => item.expiresAt !== null && item.expiresAt <= now
  );

  useEffect(() => {
    if (!hasExpiredKey) return;
    setKeys((prev) =>
      prev.filter((item) => item.expiresAt === null || item.expiresAt > now)
    );
    void fetchKeys(true);
  }, [hasExpiredKey, now, fetchKeys]);

  const handleCreateKey = async (e: FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/keys", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          code: codeInput.trim(),
          durationUnit,
          durationValue:
            durationUnit === "lifetime" ? null : Number(durationValue || 1),
        }),
      });

      if (res.status === 401) {
        setAdminToken(null);
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not create key");
        return;
      }

      setCodeInput(generateClientCode());
      await fetchKeys(true);
    } catch {
      setError("Could not reach server");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteKey = async (code: string) => {
    if (!adminToken) return;
    try {
      const res = await fetch(
        `/api/admin/keys/${encodeURIComponent(code)}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${adminToken}`,
          },
        }
      );
      if (res.status === 401) {
        setAdminToken(null);
        return;
      }
      if (res.ok) {
        setKeys((prev) => prev.filter((item) => item.code !== code));
      }
    } catch {
      // Ignore transient delete error
    }
  };

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => {
        setCopiedCode((curr) => (curr === code ? null : curr));
      }, 1500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const formatExpiry = (item: KeyItem) => {
    if (item.expiresAt === null) return "Lifetime";
    return new Date(item.expiresAt).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#121215] text-gray-900 dark:text-white transition-colors duration-200">
      <header className="border-b border-gray-200 dark:border-[#2a2b32] bg-white dark:bg-[#191a1f]">
        <div className="max-w-2xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#335fff]/15 text-[#335fff] flex items-center justify-center">
              <KeyRound size={18} />
            </div>
            <div>
              <h1 className="text-base font-bold leading-tight">Admin Panel</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Create and manage access keys
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAdminToken(null)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 dark:border-[#2e3038] bg-gray-100 hover:bg-gray-200 dark:bg-[#24262e] dark:hover:bg-[#2d303a] px-3.5 py-2 text-xs font-semibold text-gray-800 dark:text-gray-200 transition-colors cursor-pointer"
          >
            <LogOut size={14} />
            Log Out
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 flex flex-col gap-6">
        <section className="rounded-2xl border border-gray-200 dark:border-[#2a2b32] bg-white dark:bg-[#17181e] p-4 sm:p-5">
          <h2 className="text-base font-bold mb-4">Create Access Key</h2>

          <form onSubmit={handleCreateKey} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="new-key-code"
                className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide"
              >
                Code Key
              </label>
              <div className="flex gap-2">
                <input
                  id="new-key-code"
                  type="text"
                  value={codeInput}
                  onChange={(e) => {
                    setCodeInput(e.target.value.toUpperCase());
                    if (error) setError(null);
                  }}
                  placeholder="e.g. KEY-XXXXXXX"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  className="flex-1 min-w-0 rounded-xl border border-gray-200 dark:border-[#2e3038] bg-gray-50 dark:bg-[#121215] px-3.5 py-2.5 text-sm font-mono text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#335fff] focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={() => setCodeInput(generateClientCode())}
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-gray-200 dark:border-[#2e3038] bg-gray-100 hover:bg-gray-200 dark:bg-[#24262e] dark:hover:bg-[#2e303a] px-3.5 py-2.5 text-xs font-semibold text-gray-800 dark:text-white transition-colors cursor-pointer"
                >
                  <RefreshCw size={14} />
                  Generate
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                Duration
              </label>
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                {(
                  [
                    { id: "minutes", label: "Mins" },
                    { id: "hours", label: "Hours" },
                    { id: "days", label: "Days" },
                    { id: "months", label: "Months" },
                    { id: "lifetime", label: "Lifetime" },
                  ] as const
                ).map((unit) => (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => setDurationUnit(unit.id)}
                    className={`py-2.5 px-1.5 sm:px-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                      durationUnit === unit.id
                        ? "bg-[#335fff] border-[#335fff] text-white"
                        : "bg-gray-50 dark:bg-[#191a21] border-gray-200 dark:border-[#2a2b32] text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#24262e]"
                    }`}
                  >
                    {unit.label}
                  </button>
                ))}
              </div>

              {durationUnit !== "lifetime" ? (
                <div className="flex items-center gap-2 mt-1.5">
                  <input
                    type="number"
                    min={1}
                    max={9999}
                    value={durationValue}
                    onChange={(e) =>
                      setDurationValue(e.target.value.replace(/\D/g, ""))
                    }
                    className="w-28 rounded-xl border border-gray-200 dark:border-[#2e3038] bg-gray-50 dark:bg-[#121215] px-3.5 py-2.5 text-sm font-semibold text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-[#335fff] focus:border-transparent"
                  />
                  <span className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                    {durationUnit}
                  </span>
                </div>
              ) : (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1.5">
                  <Clock size={13} />
                  Never expires
                </p>
              )}
            </div>

            {error && <p className="text-xs text-red-500">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-[#335fff] hover:bg-[#2952e3] disabled:opacity-60 text-white font-bold py-3 text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus size={16} />
              {submitting ? "Creating Key..." : "Create Key"}
            </button>
          </form>
        </section>

        <section className="rounded-2xl border border-gray-200 dark:border-[#2a2b32] bg-white dark:bg-[#17181e] p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold">Created Keys ({keys.length})</h2>
            <button
              type="button"
              onClick={() => fetchKeys()}
              className="text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white inline-flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw size={12} />
              Refresh
            </button>
          </div>

          {loadingKeys ? (
            <p className="text-sm text-gray-500 dark:text-gray-400 py-6 text-center">
              Loading keys...
            </p>
          ) : keys.length === 0 ? (
            <p className="text-sm text-gray-500 dark:text-gray-400 py-6 text-center">
              No access keys created yet.
            </p>
          ) : (
            <div className="flex flex-col gap-2.5">
              {keys.map((item) => (
                <div
                  key={item.code}
                  className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 dark:border-[#2a2b32] bg-gray-50 dark:bg-[#191a21] px-3.5 py-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-sm font-bold text-gray-900 dark:text-white break-all">
                        {item.code}
                      </span>
                      <span className="rounded-md bg-gray-200 dark:bg-[#2a2b35] px-2 py-0.5 text-[11px] font-semibold text-gray-700 dark:text-gray-200">
                        {item.durationLabel}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                          item.expiresAt === null
                            ? "bg-blue-500/15 text-blue-500"
                            : "bg-emerald-500/15 text-emerald-500"
                        }`}
                      >
                        {item.expiresAt === null ? "Lifetime" : "Active"}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {item.expiresAt === null
                        ? "Never expires"
                        : `${formatRemaining(item.expiresAt, now)} · ${formatExpiry(item)}`}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(item.code)}
                      className="p-2 rounded-lg border border-gray-200 dark:border-[#2e3038] bg-white dark:bg-[#24262e] hover:bg-gray-100 dark:hover:bg-[#2e303a] text-gray-700 dark:text-gray-200 transition-colors cursor-pointer"
                      aria-label={`Copy ${item.code}`}
                    >
                      {copiedCode === item.code ? (
                        <Check size={15} className="text-emerald-500" />
                      ) : (
                        <Copy size={15} />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteKey(item.code)}
                      className="p-2 rounded-lg border border-gray-200 dark:border-[#2e3038] bg-white dark:bg-[#24262e] hover:bg-red-500/10 hover:border-red-500/30 text-gray-500 hover:text-red-500 transition-colors cursor-pointer"
                      aria-label={`Delete ${item.code}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
