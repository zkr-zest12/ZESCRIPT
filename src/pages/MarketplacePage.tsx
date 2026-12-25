import { useState, type PointerEvent } from "react";
import { Check, Gift, X } from "lucide-react";
import { useApp, type RobloxUser } from "../context/AppContext";
import { GiftItemModal } from "../components/GiftItemModal";
import { RobuxIcon, VerifiedBadge } from "../components/Icons";

const ITEM_NAME = "Korblox Deathspeaker";
const ITEM_PRICE = 17000;

export function MarketplacePage({
  onGoToRobux,
  friends,
  friendsLoading,
}: {
  onGoToRobux: () => void;
  friends: RobloxUser[];
  friendsLoading: boolean;
}) {
  const { appearance, username, avatarUrl, robuxBalance, setRobuxBalance } =
    useApp();

  const [inCart, setInCart] = useState(false);
  const [owned, setOwned] = useState(false);
  const [is3D, setIs3D] = useState(false);
  const [tryOnOpen, setTryOnOpen] = useState(false);
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [giftModalOpen, setGiftModalOpen] = useState(false);
  const [buySuccess, setBuySuccess] = useState(false);

  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0, rx: 0, ry: 0 });

  const balanceNum = Number(robuxBalance) || 0;
  const canAfford = balanceNum >= ITEM_PRICE;
  const isDark = appearance === "dark";
  const heroSrc = isDark ? "/korblox-dark.png" : "/korblox-light.png";

  const handleToggle3D = () => {
    setIs3D((prev) => {
      if (prev) setTilt({ x: 0, y: 0 });
      return !prev;
    });
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!is3D) return;
    setDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY, rx: tilt.x, ry: tilt.y });
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!is3D || !dragging) return;
    const dy = (e.clientX - dragStart.x) * 0.35;
    const dx = -(e.clientY - dragStart.y) * 0.25;
    setTilt({
      x: Math.max(-22, Math.min(22, dragStart.rx + dx)),
      y: Math.max(-45, Math.min(45, dragStart.ry + dy)),
    });
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleConfirmBuy = () => {
    if (!canAfford) return;
    setRobuxBalance(String(balanceNum - ITEM_PRICE));
    setOwned(true);
    setBuySuccess(true);
  };

  return (
    <div className="min-h-[calc(100vh-84px)] bg-white dark:bg-[#080808] transition-colors duration-200">
      <div className="max-w-lg mx-auto">
        {/* Preview Stage */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative w-full aspect-[4/3.6] bg-[#e6eaeb] dark:bg-[#080808] flex items-center justify-center overflow-hidden select-none ${
            is3D ? (dragging ? "cursor-grabbing" : "cursor-grab") : ""
          }`}
        >
          <img
            src={heroSrc}
            alt={ITEM_NAME}
            draggable={false}
            style={
              is3D
                ? {
                    transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.03)`,
                    transition: dragging ? "none" : "transform 0.2s ease-out",
                  }
                : undefined
            }
            className="w-full h-full object-contain pointer-events-none"
          />

          {is3D && (
            <div className="absolute top-3 left-3 rounded-lg bg-black/60 text-white text-[11px] font-medium px-2.5 py-1 backdrop-blur-sm">
              Drag to rotate
            </div>
          )}

          <div className="absolute bottom-3.5 right-3.5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTryOnOpen(true)}
              className="rounded-lg bg-[#d5d8dc] hover:bg-[#c8ccd1] text-[#191b1d] dark:bg-[#232428] dark:hover:bg-[#2d2f35] dark:text-white px-4 py-2 text-sm font-semibold transition-colors cursor-pointer"
            >
              Try On
            </button>
            <button
              type="button"
              onClick={handleToggle3D}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                is3D
                  ? "bg-[#0074f0] text-white hover:bg-[#0066d6]"
                  : "bg-[#d5d8dc] hover:bg-[#c8ccd1] text-[#191b1d] dark:bg-[#232428] dark:hover:bg-[#2d2f35] dark:text-white"
              }`}
            >
              {is3D ? "2D" : "3D"}
            </button>
          </div>
        </div>

        {/* Item Details */}
        <div className="px-4 sm:px-5 pt-5 pb-12">
          <h1 className="text-[28px] sm:text-3xl font-bold text-[#191b1d] dark:text-white leading-tight tracking-tight">
            {ITEM_NAME}
          </h1>

          <div className="flex items-center gap-1.5 mt-1.5 text-sm">
            <span className="text-gray-500 dark:text-gray-400">By</span>
            <span className="text-[#191b1d] dark:text-white font-medium">
              Roblox
            </span>
            <VerifiedBadge size={16} />
          </div>

          <div className="flex items-center gap-2 mt-3.5">
            <RobuxIcon
              size={24}
              className="text-[#191b1d] dark:text-white shrink-0"
            />
            <span className="text-2xl font-bold text-[#191b1d] dark:text-white tracking-wide">
              {ITEM_PRICE.toLocaleString()}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setBuySuccess(false);
              setBuyModalOpen(true);
            }}
            disabled={owned}
            className={`mt-4 w-full h-12 rounded-lg font-bold text-base transition-colors flex items-center justify-center gap-2 cursor-pointer ${
              owned
                ? "bg-emerald-600 text-white cursor-default"
                : "bg-[#0074f0] hover:bg-[#0066d6] text-white"
            }`}
          >
            {owned ? (
              <>
                <Check size={18} />
                Owned
              </>
            ) : (
              "Buy"
            )}
          </button>

          <div className="grid grid-cols-2 gap-3 mt-3">
            <button
              type="button"
              onClick={() => setInCart((prev) => !prev)}
              className="h-12 rounded-lg font-semibold text-sm sm:text-base transition-colors flex items-center justify-center gap-2 bg-[#191b1d] hover:bg-[#2a2d31] text-white dark:bg-[#191b1f] dark:hover:bg-[#23252b] dark:border dark:border-[#2e3036] dark:text-white cursor-pointer"
            >
              {inCart ? (
                <>
                  <Check size={17} />
                  In cart
                </>
              ) : (
                "Add to cart"
              )}
            </button>

            <button
              type="button"
              onClick={() => setGiftModalOpen(true)}
              className="h-12 rounded-lg font-semibold text-sm sm:text-base transition-colors flex items-center justify-center gap-2 bg-white hover:bg-gray-50 border border-gray-300 text-[#191b1d] dark:bg-[#191b1f] dark:hover:bg-[#23252b] dark:border-[#2e3036] dark:text-white cursor-pointer"
            >
              <Gift size={18} />
              Gift
            </button>
          </div>
        </div>
      </div>

      {/* Buy Modal */}
      {buyModalOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          onClick={() => setBuyModalOpen(false)}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div
            className="relative w-full max-w-[360px] rounded-2xl border border-gray-200 dark:border-[#2e3036] bg-white dark:bg-[#191a1f] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">
                {buySuccess ? "Purchase Complete" : "Buy Item"}
              </h2>
              <button
                type="button"
                onClick={() => setBuyModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            {buySuccess ? (
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                  <Check size={24} />
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-200">
                  You bought <span className="font-bold">{ITEM_NAME}</span> for{" "}
                  <span className="font-bold">
                    {ITEM_PRICE.toLocaleString()} Robux
                  </span>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setBuyModalOpen(false)}
                  className="mt-2 w-full rounded-xl bg-[#0074f0] hover:bg-[#0066d6] text-white font-bold py-2.5 text-sm cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 rounded-xl border border-gray-200 dark:border-[#2a2b32] bg-gray-50 dark:bg-[#121215] p-3">
                  <img
                    src={heroSrc}
                    alt={ITEM_NAME}
                    className="w-16 h-16 rounded-lg object-contain bg-[#e6eaeb] dark:bg-[#080808] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                      {ITEM_NAME}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-0.5">
                      By Roblox <VerifiedBadge size={12} />
                    </p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-1 mt-1">
                      <RobuxIcon size={14} /> {ITEM_PRICE.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 px-1">
                  <span>Your balance</span>
                  <span className="font-bold text-gray-900 dark:text-white flex items-center gap-1">
                    <RobuxIcon size={12} /> {balanceNum.toLocaleString()}
                  </span>
                </div>

                {canAfford ? (
                  <button
                    type="button"
                    onClick={handleConfirmBuy}
                    className="w-full rounded-xl bg-[#0074f0] hover:bg-[#0066d6] text-white font-bold py-3 text-sm transition-colors cursor-pointer"
                  >
                    Buy for {ITEM_PRICE.toLocaleString()} Robux
                  </button>
                ) : (
                  <div className="flex flex-col gap-2">
                    <p className="text-xs text-red-500 text-center">
                      You need {(ITEM_PRICE - balanceNum).toLocaleString()} more
                      Robux.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setBuyModalOpen(false);
                        onGoToRobux();
                      }}
                      className="w-full rounded-xl bg-[#0074f0] hover:bg-[#0066d6] text-white font-bold py-3 text-sm transition-colors cursor-pointer"
                    >
                      Buy Robux
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Try On Modal */}
      {tryOnOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          onClick={() => setTryOnOpen(false)}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div
            className="relative w-full max-w-[340px] rounded-2xl border border-gray-200 dark:border-[#2e3036] bg-white dark:bg-[#191a1f] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">
                Try On Preview
              </h2>
              <button
                type="button"
                onClick={() => setTryOnOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="rounded-xl bg-[#e6eaeb] dark:bg-[#080808] p-4 flex flex-col items-center gap-3">
              <img
                src={heroSrc}
                alt={ITEM_NAME}
                className="w-44 h-44 object-contain"
              />
              <div className="flex items-center gap-2 rounded-lg bg-white/90 dark:bg-[#191a1f]/90 px-3 py-1.5 border border-gray-200 dark:border-[#2e3036]">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={username}
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-[#2a2b2f] flex items-center justify-center text-xs font-bold">
                    {(username[0] ?? "?").toUpperCase()}
                  </div>
                )}
                <span className="text-xs font-semibold text-gray-900 dark:text-white">
                  @{username}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setTryOnOpen(false)}
              className="mt-4 w-full rounded-xl bg-gray-200 hover:bg-gray-300 dark:bg-[#292A31] dark:hover:bg-[#34363f] text-gray-900 dark:text-white font-semibold py-2.5 text-sm cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Gift Modal */}
      {giftModalOpen && (
        <GiftItemModal
          itemName={ITEM_NAME}
          itemPrice={ITEM_PRICE}
          onClose={() => setGiftModalOpen(false)}
          onGoToRobux={onGoToRobux}
          friends={friends}
          friendsLoading={friendsLoading}
        />
      )}
    </div>
  );
}
