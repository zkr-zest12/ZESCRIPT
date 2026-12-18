import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Eye, EyeOff, KeyRound, Lock, ShieldCheck } from "lucide-react";
import { useApp } from "../context/AppContext";

type ScreenStep = "key" | "admin_password" | "bootstrap";

export function AccessKeyScreen() {
  const {
    setAccessToken,
    setAccessKeyExpiresAt,
    setAccessKeyLabel,
    accessKeyError,
    setAccessKeyError,
    setAdminToken,
  } = useApp();

  const [step, setStep] = useState<ScreenStep>("key");
  const [adminConfigured, setAdminConfigured] = useState<boolean | null>(null);

  const [keyInput, setKeyInput] = useState("");
  const [pendingAdminKey, setPendingAdminKey] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [setupAdminKey, setSetupAdminKey] = useState("");
  const [setupAdminPassword, setSetupAdminPassword] = useState("");
  const [showSetupPassword, setShowSetupPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/auth/admin-status")
      .then((res) => res.json())
      .then((data) => setAdminConfigured(Boolean(data.configured)))
      .catch(() => setAdminConfigured(true));
  }, []);

  const handleKeySubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = keyInput.trim();
    if (!trimmed) {
      setError("Please enter an access key");
      return;
    }

    setLoading(true);
    setError(null);
    setNotice(null);

    try {
      const res = await fetch("/api/auth/verify-key", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: trimmed }),
      });
      const data = await res.json();

      if (res.ok && data.role === "admin_password_required") {
        setPendingAdminKey(trimmed);
        setPasswordInput("");
        setStep("admin_password");
        return;
      }

      if (res.ok && data.role === "user" && data.accessToken) {
        setAccessKeyError(null);
        setAccessKeyExpiresAt(
          typeof data.expiresAt === "number" ? data.expiresAt : null
        );
        setAccessKeyLabel(
          typeof data.durationLabel === "string" ? data.durationLabel : null
        );
        setAccessToken(data.accessToken);
        return;
      }

      setError(data.error || "Invalid access key");
    } catch {
      setError("Could not verify access key. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!passwordInput) {
      setError("Please enter the admin password");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/admin-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: pendingAdminKey,
          password: passwordInput,
        }),
      });
      const data = await res.json();

      if (res.ok && data.adminToken) {
        setAdminToken(data.adminToken);
        return;
      }

      setError(data.error || "Invalid admin password");
    } catch {
      setError("Could not verify admin password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleBootstrapSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedKey = setupAdminKey.trim();
    if (trimmedKey.length < 4) {
      setError("Admin key must be at least 4 characters");
      return;
    }
    if (setupAdminPassword.length < 6) {
      setError("Admin password must be at least 6 characters");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/admin-bootstrap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          adminKey: trimmedKey,
          adminPassword: setupAdminPassword,
        }),
      });
      const data = await res.json();

      if (res.ok) {
        setAdminConfigured(true);
        setSetupAdminKey("");
        setSetupAdminPassword("");
        setKeyInput("");
        setNotice("Admin credentials saved securely. Enter your Admin Key to open the Admin Panel.");
        setStep("key");
        return;
      }

      setError(data.error || "Could not save admin credentials");
    } catch {
      setError("Could not reach server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#121215] relative overflow-hidden flex items-center justify-center px-4 py-10 transition-colors duration-200">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        <defs>
          <pattern
            id="accessGridPat"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              className="stroke-gray-300 dark:stroke-white/10"
              strokeWidth="0.8"
            />
          </pattern>
          <filter
            id="accessGridWarp"
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.012"
              numOctaves={2}
              seed={5}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={18}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <radialGradient
            id="accessFadeMask"
            cx="50%"
            cy="50%"
            r="50%"
            gradientUnits="objectBoundingBox"
          >
            <stop offset="0%" stopColor="white" stopOpacity={1} />
            <stop offset="75%" stopColor="white" stopOpacity={0.5} />
            <stop offset="100%" stopColor="white" stopOpacity={0} />
          </radialGradient>
          <mask id="accessGridMask">
            <rect width="100%" height="100%" fill="url(#accessFadeMask)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#accessGridPat)"
          filter="url(#accessGridWarp)"
          mask="url(#accessGridMask)"
        />
      </svg>

      <div className="relative z-10 w-full max-w-[400px] rounded-2xl border border-gray-200 dark:border-[#2a2b32] bg-white dark:bg-[#191a1f] p-6 sm:p-7 shadow-2xl">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-[#24262e] border border-gray-200 dark:border-[#323440] flex items-center justify-center mb-4">
            {step === "admin_password" ? (
              <Lock size={22} className="text-gray-900 dark:text-white" />
            ) : step === "bootstrap" ? (
              <ShieldCheck size={22} className="text-[#335fff]" />
            ) : (
              <KeyRound size={22} className="text-gray-900 dark:text-white" />
            )}
          </div>

          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
            {step === "admin_password"
              ? "Admin Password"
              : step === "bootstrap"
                ? "First-Time Admin Setup"
                : "Enter Access Key"}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1.5">
            {step === "admin_password"
              ? "Enter your admin password to open the Admin Panel"
              : step === "bootstrap"
                ? "Set your secret Admin Key and Admin Password once"
                : "Enter your access key to continue"}
          </p>
        </div>

        {notice && (
          <div className="mb-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-600 dark:text-emerald-400">
            {notice}
          </div>
        )}

        {accessKeyError && !error && (
          <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-500">
            {accessKeyError}
          </div>
        )}

        {step === "key" && (
          <form onSubmit={handleKeySubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="access-key-input"
                className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide"
              >
                Access Key
              </label>
              <input
                id="access-key-input"
                type="text"
                value={keyInput}
                onChange={(e) => {
                  setKeyInput(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g. KEY-XXXXXXX"
                autoFocus
                autoCapitalize="characters"
                autoCorrect="off"
                spellCheck={false}
                disabled={loading}
                className="w-full rounded-xl border border-gray-200 dark:border-[#2e3038] bg-gray-50 dark:bg-[#121215] px-3.5 py-3 text-sm font-mono text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-[#335fff] focus:border-transparent transition-all disabled:opacity-60"
              />
              {error && <p className="text-xs text-red-500 mt-0.5">{error}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#335fff] hover:bg-[#2952e3] disabled:opacity-60 text-white font-bold py-3 text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading && (
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              )}
              {loading ? "Verifying..." : "Continue"}
            </button>

            {adminConfigured === false && (
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setNotice(null);
                  setStep("bootstrap");
                }}
                className="text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors pt-1 text-center cursor-pointer"
              >
                First-time setup? Configure Admin Key &amp; Password
              </button>
            )}
          </form>
        )}

        {step === "admin_password" && (
          <form onSubmit={handleAdminLoginSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-password-input"
                className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password-input"
                  type={showPassword ? "text" : "password"}
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Enter admin password"
                  autoFocus
                  autoComplete="current-password"
                  disabled={loading}
                  className="w-full rounded-xl border border-gray-200 dark:border-[#2e3038] bg-gray-50 dark:bg-[#121215] pl-3.5 pr-10 py-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-[#335fff] focus:border-transparent transition-all disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {error && <p className="text-xs text-red-500 mt-0.5">{error}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#335fff] hover:bg-[#2952e3] disabled:opacity-60 text-white font-bold py-3 text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading && (
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              )}
              {loading ? "Checking..." : "Unlock Admin Panel"}
            </button>

            <button
              type="button"
              onClick={() => {
                setError(null);
                setPendingAdminKey("");
                setPasswordInput("");
                setStep("key");
              }}
              className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors pt-1 cursor-pointer"
            >
              <ArrowLeft size={14} />
              Back to Access Key
            </button>
          </form>
        )}

        {step === "bootstrap" && (
          <form onSubmit={handleBootstrapSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="setup-admin-key"
                className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide"
              >
                Admin Access Key
              </label>
              <input
                id="setup-admin-key"
                type="text"
                value={setupAdminKey}
                onChange={(e) => {
                  setSetupAdminKey(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g. KEY-XXXXXXX"
                autoFocus
                autoCapitalize="characters"
                autoCorrect="off"
                spellCheck={false}
                disabled={loading}
                className="w-full rounded-xl border border-gray-200 dark:border-[#2e3038] bg-gray-50 dark:bg-[#121215] px-3.5 py-3 text-sm font-mono text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-[#335fff] focus:border-transparent transition-all disabled:opacity-60"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="setup-admin-password"
                className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide"
              >
                Admin Password
              </label>
              <div className="relative">
                <input
                  id="setup-admin-password"
                  type={showSetupPassword ? "text" : "password"}
                  value={setupAdminPassword}
                  onChange={(e) => {
                    setSetupAdminPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Create admin password"
                  disabled={loading}
                  className="w-full rounded-xl border border-gray-200 dark:border-[#2e3038] bg-gray-50 dark:bg-[#121215] pl-3.5 pr-10 py-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-[#335fff] focus:border-transparent transition-all disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={() => setShowSetupPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                  aria-label={showSetupPassword ? "Hide password" : "Show password"}
                >
                  {showSetupPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {error && <p className="text-xs text-red-500 mt-0.5">{error}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#335fff] hover:bg-[#2952e3] disabled:opacity-60 text-white font-bold py-3 text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading && (
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              )}
              {loading ? "Saving..." : "Save Admin Credentials"}
            </button>

            <button
              type="button"
              onClick={() => {
                setError(null);
                setStep("key");
              }}
              className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors pt-1 cursor-pointer"
            >
              <ArrowLeft size={14} />
              Back to Access Key
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
