import { useEffect, useState } from "react";
import { useApp, type RobloxUser } from "../context/AppContext";
import { RobuxIcon } from "../components/Icons";
import { PurchaseModal, type PurchaseItem } from "../components/PurchaseModal";
import { SendRobuxModal } from "../components/SendRobuxModal";

const BONUS_PACKAGES = [
  { amount: 24000, original: 22500, pricePhp: 13600 },
  { amount: 11000, original: 10000, pricePhp: 6800 },
  { amount: 5250, original: 4500, pricePhp: 3400 },
  { amount: 3625, original: 3150, pricePhp: 1990 },
  { amount: 2000, original: 1700, pricePhp: 1360 },
];

const ROBUX_PACKAGES = [
  { amount: 1500, original: 1200, pricePhp: 799 },
  { amount: 1000, original: 800, pricePhp: 680 },
  { amount: 500, original: 400, pricePhp: 350 },
];

function FaqAccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 dark:border-[#2a2a2a] last:border-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between py-4 text-left text-sm font-semibold text-gray-900 dark:text-white hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
      >
        <span>{q}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`shrink-0 text-gray-400 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <p className="pb-4 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
          {a}
        </p>
      )}
    </div>
  );
}

export function RobuxPage() {
  const { robuxBalance, setRobuxBalance, formatPrice, t } = useApp();
  const formattedBalance = Number(robuxBalance).toLocaleString();

  const [sendOpen, setSendOpen] = useState(false);
  const [purchaseItem, setPurchaseItem] = useState<PurchaseItem | null>(null);
  const [friends, setFriends] = useState<RobloxUser[]>([]);
  const [friendsLoading, setFriendsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/roblox/users/featured")
      .then((res) => res.json())
      .then((data) => setFriends(data.users ?? []))
      .catch(() => setFriends([]))
      .finally(() => setFriendsLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-[#121215] relative overflow-hidden transition-colors duration-200">
      {sendOpen && (
        <SendRobuxModal
          onClose={() => setSendOpen(false)}
          friends={friends}
          friendsLoading={friendsLoading}
        />
      )}

      {purchaseItem && (
        <PurchaseModal
          item={purchaseItem}
          onClose={() => setPurchaseItem(null)}
          onPurchaseComplete={(robux) =>
            setRobuxBalance(String(Number(robuxBalance) + robux))
          }
        />
      )}

      <div className="relative overflow-hidden">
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
              id="heroGridPat"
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
              id="heroGridWarp"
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
              id="heroFadeMask"
              cx="50%"
              cy="50%"
              r="50%"
              gradientUnits="objectBoundingBox"
            >
              <stop offset="0%" stopColor="white" stopOpacity={1} />
              <stop offset="75%" stopColor="white" stopOpacity={0.5} />
              <stop offset="100%" stopColor="white" stopOpacity={0} />
            </radialGradient>
            <mask id="heroGridMask">
              <rect width="100%" height="100%" fill="url(#heroFadeMask)" />
            </mask>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill="url(#heroGridPat)"
            filter="url(#heroGridWarp)"
            mask="url(#heroGridMask)"
          />
        </svg>

        <div className="relative z-10 max-w-2xl mx-auto px-4 md:px-6 pt-4 pb-6 md:pb-8">
          <div className="flex items-center justify-between mb-6 bg-gray-50 dark:bg-[#1B1C20] border border-gray-200 dark:border-[#2a2a2a] rounded-xl px-4 py-3">
            <div className="flex items-center gap-2">
              <RobuxIcon size={26} className="text-gray-900 dark:text-white" />
              <span className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                {formattedBalance}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setSendOpen(true)}
              className="flex items-center gap-1.5 rounded-lg bg-gray-200 px-4 py-2 text-sm font-semibold text-gray-800 transition-colors hover:bg-gray-300 dark:bg-[#292A31] dark:text-white dark:hover:bg-[#34363f]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
                width="13"
                height="13"
                fill="currentColor"
              >
                <path d="M27 25.9999C27.5523 25.9999 28 26.4476 28 26.9999C27.9999 27.5521 27.5522 27.9999 27 27.9999H5C4.44777 27.9999 4.00008 27.5521 4 26.9999C4 26.4476 4.44772 25.9999 5 25.9999H27Z" />
                <path d="M15.293 4.29289C15.6835 3.90237 16.3165 3.90237 16.707 4.29289L22.707 10.2929C23.0975 10.6834 23.0975 11.3165 22.707 11.707C22.3165 12.0974 21.6835 12.0974 21.293 11.707L17 7.41399V20.9999C16.9999 21.5521 16.5522 21.9999 16 21.9999C15.4478 21.9999 15.0001 21.5521 15 20.9999V7.41399L10.707 11.707C10.3165 12.0974 9.68347 12.0974 9.29297 11.707C8.90247 11.3165 8.90252 10.6834 9.29297 10.2929L15.293 4.29289Z" />
              </svg>
              {t.send}
            </button>
          </div>

          <h1 className="w-full text-4xl md:text-5xl font-black text-gray-900 dark:text-white leading-tight pb-6 md:pb-8 text-left lg:text-center">
            {t.heroTitle.split("\n").map((line, index) => (
              <span key={index}>
                {line}
                {index === 0 && <br />}
              </span>
            ))}
          </h1>
        </div>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 md:px-6 pt-4 md:pt-8 pb-16">
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
            {t.bonusSection}
          </h2>
          <div className="rounded-2xl border border-gray-200 dark:border-[#2a2b32] bg-white dark:bg-[#17181e] p-3 sm:p-4">
            <img
              src="/rivals-banner.png"
              alt={`RIVALS ${t.bonusItemRPG}`}
              className="w-full h-auto rounded-lg object-cover mb-3 sm:mb-4"
            />
            <div className="flex flex-col gap-3">
              {BONUS_PACKAGES.map((pkg) => (
                <div
                  key={pkg.amount}
                  className="flex items-center justify-between gap-2 sm:gap-3 rounded-xl border border-gray-200 dark:border-[#2a2b32] bg-gray-50 dark:bg-[#191a21] px-3 sm:px-4 py-3 sm:py-3.5"
                >
                  <div className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
                    <RobuxIcon
                      size={18}
                      className="text-gray-900 dark:text-white shrink-0"
                    />
                    <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                      {pkg.amount.toLocaleString()}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <RobuxIcon
                        size={11}
                        className="text-gray-400 shrink-0"
                      />
                      <span className="text-sm sm:text-base text-gray-400 line-through">
                        {pkg.original.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setPurchaseItem({
                        name: `${pkg.amount.toLocaleString()} Robux`,
                        price: formatPrice(pkg.pricePhp),
                        robux: pkg.amount,
                      })
                    }
                    className="shrink-0 rounded-xl bg-gray-200 hover:bg-gray-300 dark:bg-[#2c2e38] dark:hover:bg-[#353743] px-4 sm:px-6 py-2.5 sm:py-3 text-sm font-bold text-gray-900 dark:text-white transition-colors min-w-[92px] sm:min-w-[125px] text-center"
                  >
                    {formatPrice(pkg.pricePhp)}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">
            {t.robuxPackages}
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
            {t.robuxPackagesSubtitle}
          </p>
          <div className="rounded-2xl border border-gray-200 dark:border-[#2a2b32] bg-white dark:bg-[#17181e] p-3 sm:p-4">
            <div className="flex flex-col gap-3">
              {ROBUX_PACKAGES.map((pkg) => (
                <div
                  key={pkg.amount}
                  className="flex items-center justify-between gap-2 sm:gap-3 rounded-xl border border-gray-200 dark:border-[#2a2b32] bg-gray-50 dark:bg-[#191a21] px-3 sm:px-4 py-3 sm:py-3.5"
                >
                  <div className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
                    <RobuxIcon
                      size={18}
                      className="text-gray-900 dark:text-white shrink-0"
                    />
                    <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                      {pkg.amount.toLocaleString()}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <RobuxIcon
                        size={11}
                        className="text-gray-400 shrink-0"
                      />
                      <span className="text-sm sm:text-base text-gray-400 line-through">
                        {pkg.original.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setPurchaseItem({
                        name: `${pkg.amount.toLocaleString()} Robux`,
                        price: formatPrice(pkg.pricePhp),
                        robux: pkg.amount,
                      })
                    }
                    className="shrink-0 rounded-xl bg-gray-200 hover:bg-gray-300 dark:bg-[#2c2e38] dark:hover:bg-[#353743] px-4 sm:px-6 py-2.5 sm:py-3 text-sm font-bold text-gray-900 dark:text-white transition-colors min-w-[92px] sm:min-w-[125px] text-center"
                  >
                    {formatPrice(pkg.pricePhp)}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">
            {t.faqTitle}
          </h2>
          <div className="bg-white dark:bg-[#121215] border border-gray-200 dark:border-[#2a2a2a] rounded-xl px-4 shadow-sm">
            {t.faqItems.map((item) => (
              <FaqAccordionItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>

        <p className="text-[11px] text-gray-400 dark:text-gray-500 leading-relaxed">
          When you buy Robux you receive only a limited, non-refundable,
          non-transferable, revocable license to use Robux, which has no value
          in real currency. By selecting the Plus subscription package, (1) you
          agree that you are over 18 and that you authorize us to charge your
          account every month until you cancel the subscription, and (2) you
          represent that you understand and agree to the Terms of Use, which
          includes an agreement to arbitrate any dispute between you and
          Roblox, and Privacy Policy. You can cancel at any time by clicking
          &quot;Cancel subscription&quot; on the billing tab of the settings
          page. If you cancel, you will still be charged for the current billing
          period. See Terms of Use for other limitations.
        </p>
      </div>
    </div>
  );
}
