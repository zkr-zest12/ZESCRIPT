import { useEffect, useRef, useState } from "react";
import { Loader2, X } from "lucide-react";
import { useApp, type RobloxUser } from "../context/AppContext";
import {
  CircleCheckIcon,
  PlusBadge,
  RobuxHeaderMark,
  RobuxIcon,
  VerifiedBadge,
} from "./Icons";

const PRESET_AMOUNTS = [25, 50, 100, 200];

function UserRow({
  user,
  onSend,
}: {
  user: RobloxUser;
  onSend: (user: RobloxUser) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSend(user)}
      className="w-full flex items-center gap-3 px-2 py-2 text-left hover:bg-gray-50 dark:hover:bg-[#222222] rounded-lg cursor-pointer transition-colors"
    >
      {user.avatarUrl ? (
        <img
          src={user.avatarUrl}
          alt={user.username}
          referrerPolicy="no-referrer"
          className="w-10 h-10 rounded-full object-cover shrink-0 bg-gray-100"
        />
      ) : (
        <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-[#2a2a2a] flex items-center justify-center text-gray-500 dark:text-gray-400 font-bold shrink-0">
          {user.displayName[0]?.toUpperCase()}
        </div>
      )}
      <div className="min-w-0 flex-1 flex flex-col">
        <span className="text-sm font-medium text-gray-900 dark:text-white truncate flex items-center gap-1">
          {user.displayName}
          {user.isPremium && <PlusBadge size={13} />}
          {user.hasVerifiedBadge && <VerifiedBadge size={13} />}
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400 truncate">
          @{user.username}
        </span>
      </div>
    </button>
  );
}

function ModalHeader({
  title,
  onBack,
  onClose,
}: {
  title: string;
  onBack: () => void;
  onClose: () => void;
}) {
  const { robuxBalance } = useApp();
  const formattedBalance = Number(robuxBalance).toLocaleString();

  return (
    <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-gray-200 dark:border-[#303133]">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-gray-900 dark:text-white font-bold text-base hover:opacity-80 transition-opacity"
      >
        <RobuxHeaderMark />
        {title}
      </button>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          <RobuxIcon size={13} className="text-gray-700 dark:text-gray-300" />
          <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold">
            {formattedBalance}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors ml-1"
          aria-label="Close"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}

function SendRobuxUserFlow({
  user,
  onBack,
  onClose,
}: {
  user: RobloxUser;
  onBack: () => void;
  onClose: () => void;
}) {
  const { robuxBalance, setRobuxBalance, t } = useApp();
  const formattedBalance = Number(robuxBalance).toLocaleString();
  const [amountInput, setAmountInput] = useState("200");
  const [confirmStep, setConfirmStep] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const amount = Math.max(0, parseInt(amountInput.replace(/\D/g, ""), 10) || 0);
  const isPreset = PRESET_AMOUNTS.includes(amount);
  const [joinedYear, setJoinedYear] = useState<number | null>(null);

  useEffect(() => {
    if (!confirmStep) return;
    setJoinedYear(null);
    fetch(`/api/roblox/users/${user.id}`)
      .then((res) => res.json())
      .then((data) => setJoinedYear(data.joinedYear ?? null))
      .catch(() => setJoinedYear(null));
  }, [confirmStep, user.id]);

  const handlePreset = (val: number) => {
    setAmountInput(String(val));
    inputRef.current?.blur();
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "");
    setAmountInput(digits === "" ? "" : digits);
  };

  useEffect(() => {
    if (!sending) return;
    const timer = setTimeout(() => {
      const nextBalance = Math.max(0, Number(robuxBalance) - amount);
      setRobuxBalance(String(nextBalance));
      setSending(false);
      setSent(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, [sending, amount, robuxBalance, setRobuxBalance]);

  if (sent) {
    return (
      <div
        className="relative bg-white dark:bg-[#1e1f22] rounded-lg shadow-2xl border border-gray-200 dark:border-[#2a2a2a] w-[320px] max-w-[calc(100vw-2rem)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <RobuxHeaderMark />
            <span className="text-gray-900 dark:text-white font-bold text-xs">
              {t.sendRobux}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <RobuxIcon size={13} className="text-gray-700 dark:text-gray-300" />
              <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold">
                {formattedBalance}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors ml-1"
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 px-5 pt-4 pb-4">
          <CircleCheckIcon className="h-12 w-12 text-gray-900 dark:text-white" />
          <p className="text-xs text-gray-700 dark:text-gray-200">
            {t.youSent} {amount.toLocaleString()} Robux
          </p>
        </div>

        <div className="px-3 pb-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-md text-[10px] uppercase transition-colors"
          >
            {t.done}
          </button>
        </div>
      </div>
    );
  }

  if (sending) {
    return (
      <div
        className="relative bg-white dark:bg-[#1e1f22] rounded-2xl shadow-2xl border border-gray-200 dark:border-[#2a2a2a] w-[360px] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 pt-5 pb-4">
          <div className="flex items-center gap-2">
            <RobuxHeaderMark />
            <span className="text-gray-900 dark:text-white font-bold text-base">
              {t.sendRobux}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <RobuxIcon size={13} className="text-gray-700 dark:text-gray-300" />
              <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold">
                {formattedBalance}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors ml-1"
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center py-10 px-5 gap-3">
          {user.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.displayName}
              referrerPolicy="no-referrer"
              className="w-20 h-20 rounded-full object-cover bg-gray-100"
            />
          ) : (
            <div className="w-20 h-20 rounded-full bg-gray-200 dark:bg-[#2a2a2a] flex items-center justify-center text-gray-500 dark:text-gray-400 font-bold text-2xl">
              {user.displayName[0]?.toUpperCase()}
            </div>
          )}
          <div className="flex items-center gap-2 mt-2">
            <Loader2 size={16} className="text-gray-500 animate-spin" />
            <span className="text-base font-semibold text-gray-900 dark:text-white">
              {t.sendingRobux}
            </span>
          </div>
          <span className="text-sm text-gray-400">
            {t.to} @{user.username}
          </span>
        </div>
      </div>
    );
  }

  if (confirmStep) {
    return (
      <div
        className="relative bg-white dark:bg-[#1e1f22] rounded-2xl shadow-2xl w-[360px] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <ModalHeader
          title={t.sendRobux}
          onBack={() => setConfirmStep(false)}
          onClose={onClose}
        />

        <div className="mx-3 mt-3 flex flex-col items-center rounded-lg bg-gray-100 px-4 py-5 dark:bg-[#141517]">
          {user.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.displayName}
              referrerPolicy="no-referrer"
              className="w-20 h-20 rounded-full object-cover bg-gray-100 mb-2"
            />
          ) : (
            <div className="w-20 h-20 rounded-full bg-gray-200 dark:bg-[#2a2a2a] flex items-center justify-center text-gray-500 dark:text-gray-400 font-bold text-2xl mb-2">
              {user.displayName[0]?.toUpperCase()}
            </div>
          )}
          <span className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-1">
            {user.displayName}
            {user.isPremium && <PlusBadge size={15} />}
            {user.hasVerifiedBadge && <VerifiedBadge size={15} />}
          </span>
          <span className="text-sm text-gray-400">@{user.username}</span>

          <div className="flex items-center gap-1 mt-3 text-xs text-gray-500 dark:text-gray-400">
            <svg width="13" height="13" viewBox="0 0 20 20" fill="none">
              <path
                d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 14a6 6 0 00-12 0"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            0 {t.mutualConnections}
          </div>

          <div className="flex items-center gap-1 mt-1 text-xs text-gray-500 dark:text-gray-400">
            <svg width="12" height="12" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M10 6v4l2.5 2.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            {joinedYear ? `${t.joinedIn} ${joinedYear}` : "Loading…"}
          </div>
        </div>

        <div className="mx-3 mt-4 flex flex-col items-center gap-2 rounded-lg bg-gray-50 px-4 py-3 dark:bg-[#141517]">
          <div className="flex items-center justify-center gap-2">
            <RobuxIcon size={32} className="text-gray-900 dark:text-white" />
            <span className="text-4xl font-bold text-gray-900 dark:text-white">
              {amount.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="px-3 pt-3 pb-3 flex gap-3">
          <button
            type="button"
            onClick={() => setSending(true)}
            className="flex-1 bg-[#0b66f5] hover:bg-[#0958d6] text-white font-bold py-3 rounded-lg text-sm transition-colors"
          >
            {t.send}
          </button>
          <button
            type="button"
            onClick={() => setConfirmStep(false)}
            className="flex-1 bg-gray-100 dark:bg-[#2a2b2f] hover:bg-gray-200 dark:hover:bg-[#34353a] border border-gray-200 dark:border-[#4b4c50] text-gray-800 dark:text-gray-200 font-bold py-3 rounded-lg text-sm transition-colors"
          >
            {t.edit}
          </button>
        </div>

        <p className="text-[10px] text-gray-400 text-center px-4 pb-5 leading-relaxed">
          {t.ageCheckNote}
        </p>
      </div>
    );
  }

  return (
    <div
      className="relative bg-white dark:bg-[#1e1f22] rounded-2xl shadow-2xl border border-gray-200 dark:border-[#2a2a2a] w-[360px] overflow-hidden"
      onClick={(e) => e.stopPropagation()}
    >
      <ModalHeader title={t.sendRobux} onBack={onBack} onClose={onClose} />

      <div className="flex flex-col items-center pt-2 pb-5 px-5">
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={user.displayName}
            referrerPolicy="no-referrer"
            className="w-20 h-20 rounded-full object-cover bg-gray-100 mb-2"
          />
        ) : (
          <div className="w-20 h-20 rounded-full bg-gray-200 dark:bg-[#2a2a2a] flex items-center justify-center text-gray-500 dark:text-gray-400 font-bold text-2xl mb-2">
            {user.displayName[0]?.toUpperCase()}
          </div>
        )}
        <span className="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-1">
          {user.displayName}
          {user.isPremium && <PlusBadge size={15} />}
          {user.hasVerifiedBadge && <VerifiedBadge size={15} />}
        </span>
      </div>

      <div className="h-px bg-gray-100 dark:bg-[#2a2a2a] mx-5" />

      <div className="flex flex-col items-center py-6 px-5 gap-4">
        <div className="flex items-center gap-3">
          <RobuxIcon size={28} className="text-gray-900 dark:text-white" />
          <input
            ref={inputRef}
            type="text"
            inputMode="numeric"
            value={amountInput}
            onChange={handleAmountChange}
            onFocus={(e) => e.target.select()}
            placeholder="0"
            className="text-4xl font-bold text-gray-900 dark:text-white text-center outline-none border-b-2 border-transparent focus:border-blue-400 w-36 bg-transparent transition-colors"
          />
        </div>

        <p className="text-xs text-gray-400 -mt-2">{t.tapToEnter}</p>

        <div className="flex gap-2">
          {PRESET_AMOUNTS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handlePreset(preset)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full border text-sm font-semibold transition-colors ${
                isPreset && amount === preset
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300"
                  : "border-gray-200 dark:border-[#2a2a2a] bg-gray-50 dark:bg-[#141517] text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#202126] hover:border-gray-300 dark:hover:border-[#3a3a3a] active:bg-gray-100 dark:active:bg-[#2a2a2a]"
              }`}
            >
              <RobuxIcon size={12} className="text-gray-700 dark:text-gray-300" />
              {preset}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={amount === 0}
          onClick={() => setConfirmStep(true)}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl text-base transition-colors mt-1"
        >
          {t.next}
        </button>

        <p className="text-xs text-gray-400">{t.robuxInstant}</p>
      </div>
    </div>
  );
}

export function SendRobuxModal({
  onClose,
  friends,
  friendsLoading,
}: {
  onClose: () => void;
  friends: RobloxUser[];
  friendsLoading: boolean;
}) {
  const { robuxBalance, t } = useApp();
  const formattedBalance = Number(robuxBalance).toLocaleString();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<RobloxUser[]>([]);
  const [searched, setSearched] = useState(false);
  const [searching, setSearching] = useState(false);
  const [selectedUser, setSelectedUser] = useState<RobloxUser | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setSearchResults([]);
      setSearched(false);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(
          `/api/roblox/users/search?username=${encodeURIComponent(trimmed)}`
        );
        const data = await res.json();
        setSearchResults(data.users ?? []);
        setSearched(true);
      } catch {
        setSearchResults([]);
        setSearched(true);
      } finally {
        setSearching(false);
      }
    }, 600);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [searchQuery]);

  if (selectedUser) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center"
        onClick={onClose}
      >
        <div className="absolute inset-0 backdrop-blur-sm bg-black/20" />
        <SendRobuxUserFlow
          user={selectedUser}
          onBack={() => setSelectedUser(null)}
          onClose={onClose}
        />
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 backdrop-blur-sm bg-black/20" />
      <div
        className="relative bg-white dark:bg-[#1e1f22] rounded-2xl shadow-2xl border border-gray-200 dark:border-[#2a2a2a] w-[360px] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 pt-5 pb-4">
          <div className="flex items-center gap-2">
            <RobuxHeaderMark />
            <span className="text-gray-900 dark:text-white font-bold text-base">
              {t.sendRobux}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <RobuxIcon size={13} className="text-gray-700 dark:text-gray-300" />
              <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold">
                {formattedBalance}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors ml-1"
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="px-5 pb-3">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchByUsername}
              autoFocus
              className="w-full bg-gray-50 dark:bg-[#141517] border-2 border-blue-400 dark:border-blue-500 rounded-lg px-3 py-2 text-gray-900 dark:text-white text-sm outline-none placeholder:text-gray-400 dark:placeholder:text-gray-500"
            />
            {searching && (
              <Loader2
                size={14}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 animate-spin"
              />
            )}
          </div>
        </div>

        <div className="px-3 pb-4">
          {!searchQuery.trim() && (
            <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
              {t.myFriends} ({friendsLoading ? "…" : friends.length})
            </p>
          )}
          <div className="max-h-[380px] overflow-y-auto">
            {searchQuery.trim() ? (
              searching ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 size={20} className="text-gray-300 animate-spin" />
                </div>
              ) : searched && searchResults.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-6">
                  {t.noUsersFound}
                </p>
              ) : (
                searchResults.map((user) => (
                  <UserRow
                    key={user.id}
                    user={user}
                    onSend={setSelectedUser}
                  />
                ))
              )
            ) : friendsLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 size={20} className="text-gray-300 animate-spin" />
              </div>
            ) : friends.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6">
                {t.noFriendsYet}
              </p>
            ) : (
              friends.map((user) => (
                <UserRow
                  key={user.id}
                  user={user}
                  onSend={setSelectedUser}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
