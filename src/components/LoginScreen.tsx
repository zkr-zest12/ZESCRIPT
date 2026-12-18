import { useState, type FormEvent } from "react";
import { useApp } from "../context/AppContext";

export function LoginScreen() {
  const { setUsername, setAvatarUrl, setIsPremium, setUserId } = useApp();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim().replace(/^@+/, "");
    if (!trimmed) {
      setError("Please enter your Roblox username");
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
        setAvatarUrl(data.avatarUrl ?? null);
        setIsPremium(data.isPremium ?? false);
        setUserId(data.id ?? null);
      } else if (res.status === 404) {
        setError("Roblox username not found");
      } else {
        setError("Could not reach Roblox. Please try again.");
      }
    } catch {
      setError("Could not reach Roblox. Please try again.");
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
            id="loginGridPat"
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
            id="loginGridWarp"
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
            id="loginFadeMask"
            cx="50%"
            cy="50%"
            r="50%"
            gradientUnits="objectBoundingBox"
          >
            <stop offset="0%" stopColor="white" stopOpacity={1} />
            <stop offset="75%" stopColor="white" stopOpacity={0.5} />
            <stop offset="100%" stopColor="white" stopOpacity={0} />
          </radialGradient>
          <mask id="loginGridMask">
            <rect width="100%" height="100%" fill="url(#loginFadeMask)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#loginGridPat)"
          filter="url(#loginGridWarp)"
          mask="url(#loginGridMask)"
        />
      </svg>

      <div className="relative z-10 w-full max-w-[400px] rounded-2xl border border-gray-200 dark:border-[#2a2b32] bg-white dark:bg-[#191a1f] p-6 sm:p-7 shadow-2xl">
        <div className="flex flex-col items-center text-center mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="44"
            height="44"
            fill="none"
            viewBox="0 0 56 56"
            className="text-gray-900 dark:text-white mb-4"
          >
            <path
              fill="currentColor"
              d="M11.676 0 0 44.166 43.577 56l11.676-44.166zm20.409 35.827-12.177-3.308 3.264-12.342 12.182 3.308z"
            />
          </svg>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
            Login With Roblox Username
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1.5">
            Enter your Roblox username to continue
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="roblox-login-username"
              className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide"
            >
              Roblox Username
            </label>
            <input
              id="roblox-login-username"
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (error) setError(null);
              }}
              placeholder="e.g. ZKR_ZEST"
              autoFocus
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              disabled={loading}
              className="w-full rounded-xl border border-gray-200 dark:border-[#2e3038] bg-gray-50 dark:bg-[#121215] px-3.5 py-3 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-[#335fff] focus:border-transparent transition-all disabled:opacity-60"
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
            {loading ? "Looking up..." : "Continue"}
          </button>
        </form>
      </div>
    </div>
  );
}
