import { useEffect, useRef, useState } from "react";
import { Gift, Loader2, X } from "lucide-react";
import { useApp, type RobloxUser } from "../context/AppContext";
import { CircleCheckIcon, PlusBadge, RobuxIcon, VerifiedBadge } from "./Icons";

type GiftStep = "search" | "sure" | "confirm" | "sending" | "success";

const TRANSACTION_FEE = 35;

function UserAvatar({
  user,
  sizeClass,
  textClass = "text-sm",
}: {
  user: RobloxUser;
  sizeClass: string;
  textClass?: string;
}) {
  if (user.avatarUrl) {
    return (
      <img
        src={user.avatarUrl}
        alt={user.username}
        referrerPolicy="no-referrer"
        className={`${sizeClass} rounded-full object-cover bg-white shrink-0`}
      />
    );
  }
  return (
    <div
      className={`${sizeClass} rounded-full bg-gray-200 dark:bg-[#2a2b32] text-gray-700 dark:text-white font-bold flex items-center justify-center shrink-0 ${textClass}`}
    >
      {(user.displayName[0] ?? user.username[0] ?? "?").toUpperCase()}
    </div>
  );
}

function UserRow({
  user,
  onSelect,
}: {
  user: RobloxUser;
  onSelect: (user: RobloxUser) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(user)}
      className="w-full flex items-center gap-3 px-2 py-2 text-left hover:bg-gray-50 dark:hover:bg-[#222222] rounded-lg transition-colors cursor-pointer"
    >
      <UserAvatar user={user} sizeClass="w-10 h-10" />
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

export function GiftItemModal({
  itemName,
  itemPrice,
  onClose,
  onGoToRobux,
  friends,
  friendsLoading,
}: {
  itemName: string;
  itemPrice: number;
  onClose: () => void;
  onGoToRobux: () => void;
  friends: RobloxUser[];
  friendsLoading: boolean;
}) {
  const { robuxBalance, setRobuxBalance, t } = useApp();
  const [step, setStep] = useState<GiftStep>("search");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<RobloxUser[]>([]);
  const [searching, setSearching] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selectedUser, setSelectedUser] = useState<RobloxUser | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const requestIdRef = useRef(0);

  const totalPrice = itemPrice + TRANSACTION_FEE;
  const balanceNum = Number(robuxBalance) || 0;
  const balanceRef = useRef(balanceNum);
  balanceRef.current = balanceNum;
  const canAfford = balanceNum >= totalPrice;
  const formattedBalance = balanceNum.toLocaleString();
  const displayItemName = itemName.replace("Deathspeaker", "deathspeaker");

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      requestIdRef.current += 1;
      setSearchResults([]);
      setSearching(false);
      setSearched(false);
      return;
    }

    const currentReqId = ++requestIdRef.current;
    debounceRef.current = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(
          `/api/roblox/users/search?username=${encodeURIComponent(trimmed)}`
        );
        const data = await res.json();
        if (requestIdRef.current !== currentReqId) return;
        setSearchResults(data.users ?? []);
        setSearched(true);
      } catch {
        if (requestIdRef.current !== currentReqId) return;
        setSearchResults([]);
        setSearched(true);
      } finally {
        if (requestIdRef.current === currentReqId) {
          setSearching(false);
        }
      }
    }, 450);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [searchQuery]);

  useEffect(() => {
    if (step !== "sending") return;
    const timer = setTimeout(() => {
      const nextBalance = Math.max(0, balanceRef.current - totalPrice);
      setRobuxBalance(String(nextBalance));
      setStep("success");
    }, 1500);
    return () => clearTimeout(timer);
  }, [step, totalPrice, setRobuxBalance]);

  const handleSelectUser = (user: RobloxUser) => {
    setSelectedUser(user);
    setStep("sure");
  };

  const handleConfirmGift = () => {
    if (!selectedUser || !canAfford) return;
    setStep("sending");
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {step === "search" && (
        <div
          className="relative w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl border border-gray-200 dark:border-[#2a2a2a] bg-white dark:bg-[#1e1f22] shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-5 pt-5 pb-4">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Gift size={16} className="shrink-0" />
              <span>Gift {itemName}</span>
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>

          <div className="px-5 pb-3">
            <label
              htmlFor="gift-search-username"
              className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-1.5"
            >
              Recipient Username
            </label>

            <div className="relative">
              <input
                id="gift-search-username"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchByUsername}
                autoFocus
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                className="w-full rounded-lg border-2 border-blue-400 dark:border-blue-500 bg-gray-50 dark:bg-[#141517] px-3 py-2 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none transition-all"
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
              <p className="px-2 text-sm font-semibold text-gray-900 dark:text-white mb-1">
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
                      onSelect={handleSelectUser}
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
                    onSelect={handleSelectUser}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {step === "sure" && selectedUser && (
        <div
          className="relative w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl border border-gray-200 dark:border-[#2a2a2a] bg-white dark:bg-[#1e1f22] shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-gray-200 dark:border-[#303133]">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Gift size={16} className="shrink-0" />
              <span>Gift {itemName}</span>
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>

          <div className="mx-3 mt-3 flex flex-col items-center text-center rounded-lg bg-gray-100 dark:bg-[#141517] px-4 py-5">
            <UserAvatar
              user={selectedUser}
              sizeClass="w-20 h-20"
              textClass="text-2xl"
            />
            <span className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-1 mt-2">
              {selectedUser.displayName}
              {selectedUser.isPremium && <PlusBadge size={15} />}
              {selectedUser.hasVerifiedBadge && <VerifiedBadge size={15} />}
            </span>
            <span className="text-sm text-gray-400">
              @{selectedUser.username}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              {itemName}
            </span>

            <p className="text-sm font-semibold text-gray-900 dark:text-white mt-3">
              Are You Sure To Gift{" "}
              <span className="text-[#0b66f5]">
                {selectedUser.displayName}
              </span>
              ?
            </p>
          </div>

          <div className="px-3 pt-3 pb-4 flex gap-3">
            <button
              type="button"
              onClick={() => setStep("confirm")}
              className="flex-1 bg-[#0b66f5] hover:bg-[#0958d6] text-white font-bold py-3 rounded-lg text-sm transition-colors cursor-pointer"
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => setStep("search")}
              className="flex-1 bg-gray-100 dark:bg-[#2a2b2f] hover:bg-gray-200 dark:hover:bg-[#34353a] border border-gray-200 dark:border-[#4b4c50] text-gray-800 dark:text-gray-200 font-bold py-3 rounded-lg text-sm transition-colors cursor-pointer"
            >
              No
            </button>
          </div>
        </div>
      )}

      {step === "confirm" && selectedUser && (
        <div
          className="relative w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl border border-gray-200 dark:border-[#2a2a2a] bg-white dark:bg-[#1e1f22] shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-gray-200 dark:border-[#303133]">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Gift size={16} className="shrink-0" />
              <span>Confirm Gift</span>
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>

          <div className="px-5 py-4 flex flex-col gap-2.5 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-gray-500 dark:text-gray-400">
                Recipient:
              </span>
              <span className="font-semibold text-gray-900 dark:text-white truncate">
                {selectedUser.displayName}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-gray-500 dark:text-gray-400">Item:</span>
              <span className="font-semibold text-gray-900 dark:text-white truncate">
                {itemName}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-gray-500 dark:text-gray-400">Price:</span>
              <span className="font-semibold text-gray-900 dark:text-white flex items-center gap-1">
                <RobuxIcon size={14} />
                {itemPrice}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-gray-500 dark:text-gray-400">
                Transaction Fee:
              </span>
              <span className="font-semibold text-gray-900 dark:text-white flex items-center gap-1">
                <RobuxIcon size={14} />
                {TRANSACTION_FEE}
              </span>
            </div>
          </div>

          <div className="mx-5 pt-3 border-t border-gray-200 dark:border-[#303133] flex items-center justify-between gap-4">
            <span className="text-base font-bold text-gray-900 dark:text-white">
              Total:
            </span>
            <span className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
              <RobuxIcon size={16} />
              {totalPrice}
            </span>
          </div>

          {!canAfford && (
            <p className="mt-3 text-xs text-red-500 text-center px-4">
              Insufficient balance ({formattedBalance} Robux). You need{" "}
              {(totalPrice - balanceNum).toLocaleString()} more Robux.
            </p>
          )}

          <div className="px-3 pt-4 pb-4 flex gap-3">
            {canAfford ? (
              <button
                type="button"
                onClick={handleConfirmGift}
                className="flex-1 bg-[#0b66f5] hover:bg-[#0958d6] text-white font-bold py-3 rounded-lg text-sm transition-colors cursor-pointer"
              >
                Confirm
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToRobux();
                }}
                className="flex-1 bg-[#0b66f5] hover:bg-[#0958d6] text-white font-bold py-3 rounded-lg text-sm transition-colors cursor-pointer"
              >
                Buy Robux
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 dark:bg-[#2a2b2f] hover:bg-gray-200 dark:hover:bg-[#34353a] border border-gray-200 dark:border-[#4b4c50] text-gray-800 dark:text-gray-200 font-bold py-3 rounded-lg text-sm transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {step === "sending" && selectedUser && (
        <div
          className="relative flex flex-col w-[360px] max-w-[calc(100vw-2rem)] min-h-[380px] rounded-2xl border border-gray-200 dark:border-[#2a2a2a] bg-white dark:bg-[#1e1f22] shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-5 pt-5 pb-4">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 min-w-0">
              <Gift size={16} className="shrink-0" />
              <span className="truncate">Gift {itemName.toLowerCase()}</span>
            </h2>
            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1">
                <RobuxIcon
                  size={13}
                  className="text-gray-700 dark:text-gray-300"
                />
                <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold">
                  {formattedBalance}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-gray-400 dark:text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors ml-1 cursor-pointer"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center px-5 pb-12">
            <div className="w-11 h-11 rounded-full border-[3px] border-gray-200 dark:border-white/90 border-b-[#1467ff] dark:border-b-[#1467ff] animate-spin mb-5" />
            <span className="text-lg font-bold text-gray-900 dark:text-white text-center">
              Sending Item
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400 mt-1.5 text-center">
              {t.to} @{selectedUser.username}
            </span>
          </div>
        </div>
      )}

      {step === "success" && (
        <div
          className="relative w-[320px] max-w-[calc(100vw-2rem)] rounded-lg border border-gray-200 dark:border-[#2a2a2a] bg-white dark:bg-[#1e1f22] shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-4 py-3">
            <h2 className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-2 min-w-0">
              <Gift size={14} className="shrink-0" />
              <span className="truncate">Gift {itemName}</span>
            </h2>
            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1">
                <RobuxIcon
                  size={13}
                  className="text-gray-700 dark:text-gray-300"
                />
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  {formattedBalance}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors ml-1 cursor-pointer"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center text-center gap-3 px-5 pt-4 pb-4">
            <CircleCheckIcon className="h-12 w-12 text-gray-900 dark:text-white" />
            <p className="text-xs text-gray-700 dark:text-gray-200">
              Successfully Send {displayItemName}
            </p>
          </div>

          <div className="px-3 pb-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-md text-[10px] uppercase transition-colors cursor-pointer"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
