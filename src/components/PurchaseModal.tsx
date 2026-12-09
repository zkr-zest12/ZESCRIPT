import { useState } from "react";
import { ChevronRight, X } from "lucide-react";

export interface PurchaseItem {
  name: string;
  price: string;
  robux: number;
  imageUrl?: string;
}

export function PurchaseModal({
  item,
  onClose,
  onPurchaseComplete,
}: {
  item: PurchaseItem;
  onClose: () => void;
  onPurchaseComplete: (robux: number) => void;
}) {
  const [step, setStep] = useState<"idle" | "processing" | "success" | "working" | "done">("idle");

  const handleBuy = () => {
    setStep("processing");
    setTimeout(() => {
      setStep("success");
      setTimeout(() => {
        setStep("working");
        onPurchaseComplete(item.robux);
        setTimeout(() => {
          setStep("done");
        }, 2000);
      }, 800);
    }, 3000);
  };

  if (step === "working") {
    return (
      <div className="fixed inset-0 z-[80] flex items-center justify-center">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative bg-white dark:bg-[#1c1c1c] rounded-2xl shadow-2xl w-[300px] px-6 pt-6 pb-5 flex items-center gap-3">
          <svg
            className="animate-spin shrink-0"
            width="22"
            height="22"
            viewBox="0 0 32 32"
            fill="none"
          >
            <path
              d="M16 3 A13 13 0 1 0 29 16"
              stroke="#01875f"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
          <span className="text-sm text-gray-800 dark:text-gray-200">
            Working…
          </span>
        </div>
      </div>
    );
  }

  if (step === "done") {
    return (
      <div className="fixed inset-0 z-[80] flex items-center justify-center">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative bg-white dark:bg-[#1c1c1c] rounded-2xl shadow-2xl w-[300px] px-6 py-6">
          <p className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed mb-6">
            Purchase successful, your product will be delivered shortly.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="text-sm font-bold text-gray-900 dark:text-white hover:text-gray-600 transition-colors"
          >
            OK
          </button>
        </div>
      </div>
    );
  }

  const busy = step === "processing" || step === "success";

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center"
      onClick={!busy ? onClose : undefined}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px]" />
      <div
        className="relative w-full max-w-[440px] bg-white dark:bg-[#1c1c1c] rounded-t-2xl shadow-2xl animate-in slide-in-from-bottom duration-200"
        onClick={(e) => e.stopPropagation()}
        style={{ maxHeight: "90vh", overflowY: "auto" }}
      >
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-gray-300 dark:bg-[#444]" />
        </div>

        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 dark:border-[#2a2a2a]">
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Google Play
          </span>
          {!busy && (
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {step === "processing" && (
          <div className="flex flex-col items-center justify-center py-10 gap-4">
            <div className="relative w-16 h-16">
              <svg
                className="absolute inset-0 animate-spin"
                width="64"
                height="64"
                viewBox="0 0 64 64"
                fill="none"
              >
                <circle cx="32" cy="32" r="28" stroke="#e0e0e0" strokeWidth="4" />
                <path
                  d="M32 4 A28 28 0 0 1 60 32"
                  stroke="#757575"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#757575"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  <circle cx="12" cy="16" r="1" fill="#757575" />
                </svg>
              </div>
            </div>
            <span className="text-base text-gray-600 dark:text-gray-300">
              Processing
            </span>
          </div>
        )}

        {step === "success" && (
          <div className="flex flex-col items-center justify-center py-10 gap-4">
            <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 13l4 4L19 7"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="text-base font-semibold text-gray-800 dark:text-white">
              Payment successful
            </span>
          </div>
        )}

        {step === "idle" && (
          <>
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-[#2a2a2a]">
              <div className="flex items-center gap-3">
                <img
                  src={item.imageUrl || "/roblox.ico"}
                  alt={item.name}
                  className="w-12 h-12 rounded-xl object-contain bg-gray-100 dark:bg-[#272727] p-1"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white leading-tight">
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    Roblox Corporation
                  </p>
                </div>
              </div>
              <span className="text-base font-bold text-gray-900 dark:text-white shrink-0 ml-3">
                {item.price}
              </span>
            </div>

            <div className="flex items-center gap-3 px-5 py-3.5 border-b border-gray-100 dark:border-[#2a2a2a]">
              <div className="shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <polygon points="12,2 22,12 12,22 2,12" fill="none" />
                  <polygon points="12,2 22,12 12,12" fill="#EA4335" />
                  <polygon points="22,12 12,22 12,12" fill="#FBBC04" />
                  <polygon points="12,22 2,12 12,12" fill="#34A853" />
                  <polygon points="2,12 12,2 12,12" fill="#4285F4" />
                </svg>
              </div>
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Earning <span className="font-semibold text-blue-600">+5 points</span>
              </span>
            </div>

            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100 dark:border-[#2a2a2a]">
              <div className="flex items-center gap-3">
                <img
                  src="/visa-logo.png"
                  alt="Visa"
                  className="h-6 w-auto object-contain shrink-0"
                />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Visa - 2452
                </span>
              </div>
              <ChevronRight size={16} className="text-gray-400" />
            </div>

            <div className="px-5 py-3 border-b border-gray-100 dark:border-[#2a2a2a]">
              <p className="text-[11px] text-gray-400 dark:text-gray-500 leading-relaxed">
                The <span className="underline cursor-pointer">Privacy Notice</span>{" "}
                describes how your data is handled. Your refund rights vary by
                product type.{" "}
                <span className="underline cursor-pointer">
                  Google Play Terms of Service
                </span>{" "}
                and{" "}
                <span className="underline cursor-pointer">Refund Policy</span>.
              </p>
            </div>

            <div className="px-5 py-4">
              <button
                type="button"
                onClick={handleBuy}
                className="w-full flex items-center justify-center gap-2 bg-[#01875f] hover:bg-[#017152] text-white font-bold py-3.5 rounded-xl text-sm transition-colors"
              >
                Buy
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
