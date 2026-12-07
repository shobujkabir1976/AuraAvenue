import React, { useState } from "react";
import { User } from "firebase/auth";
import { X, Package, CheckCircle2, Search, Cloud } from "lucide-react";
import { Language, OrderRecord } from "../types/store";
import { formatBdt } from "../data/catalog";
import { TRANSLATIONS } from "../i18n/translations";

interface TrackOrderModalProps {
  isOpen: boolean;
  language: Language;
  orders: OrderRecord[];
  initialOrderId?: string;
  user: User | null;
  onSignInGoogle: () => Promise<void>;
  onClose: () => void;
}

const STAGES: OrderRecord["status"][] = [
  "Confirmed",
  "Quality Inspected",
  "Dispatched",
  "Delivered",
];

export const TrackOrderModal: React.FC<TrackOrderModalProps> = ({
  isOpen,
  language,
  orders,
  initialOrderId = "AA-1041",
  user,
  onSignInGoogle,
  onClose,
}) => {
  const t = TRANSLATIONS[language];
  const [query, setQuery] = useState(initialOrderId);
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(
    () =>
      orders.find(
        (o) => o.id.toUpperCase() === initialOrderId.replace(/^#/, "").toUpperCase()
      ) ?? orders[0] ?? null
  );
  const [notFound, setNotFound] = useState(false);

  if (!isOpen) return null;

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim().replace(/^#/, "").toUpperCase();
    const found = orders.find((o) => o.id.toUpperCase() === cleaned);
    if (found) {
      setSelectedOrder(found);
      setNotFound(false);
    } else {
      setSelectedOrder(null);
      setNotFound(true);
    }
  };

  const stageIndex = selectedOrder
    ? STAGES.indexOf(selectedOrder.status)
    : -1;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.trackOrderTitle}
    >
      <div className="bg-white w-full max-w-xl rounded-xl border border-[#F3C6D6] shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-[#FDF1F4] border-b border-[#F3C6D6] flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold text-[#6E1E3F]">
            {t.trackOrderTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order tracker"
            className="p-2 text-[#7A5C69] hover:text-[#6E1E3F] rounded-md hover:bg-[#FCE4EC] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="p-3 bg-[#FDF1F4] border border-[#F3C6D6] rounded-md flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 min-w-0 text-[#6E1E3F]">
              <Cloud className="w-4 h-4 text-[#C2255C] shrink-0" />
              <span className="truncate">
                {user
                  ? language === "bn"
                    ? `গুগল ক্লাউড সংযুক্ত: ${user.email}`
                    : `Synced with Google Cloud (${user.email})`
                  : language === "bn"
                  ? "ক্লাউড অর্ডার দেখতে গুগল দিয়ে সাইন ইন করুন"
                  : "Sign in with Google to load your Cloud orders"}
              </span>
            </div>
            {!user && (
              <button
                type="button"
                onClick={() => void onSignInGoogle()}
                className="px-2.5 py-1.5 bg-[#6E1E3F] text-white text-[11px] font-medium rounded whitespace-nowrap shrink-0 cursor-pointer"
              >
                Google Sign-In
              </button>
            )}
          </div>

          <form onSubmit={handleLookup} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#7A5C69] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.trackOrderPlaceholder}
                className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none font-mono"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2.5 bg-[#C2255C] text-white text-xs font-semibold rounded-md hover:bg-[#A81D4E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.trackOrderBtn}
            </button>
          </form>

          {/* Recent Orders quick buttons */}
          {orders.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#7A5C69]">Recent:</span>
              {orders.slice(0, 4).map((ord) => (
                <button
                  key={ord.id}
                  type="button"
                  onClick={() => {
                    setQuery(ord.id);
                    setSelectedOrder(ord);
                    setNotFound(false);
                  }}
                  className={`px-2.5 py-1 rounded font-mono border transition-colors cursor-pointer ${
                    selectedOrder?.id === ord.id
                      ? "bg-[#6E1E3F] text-white border-[#6E1E3F]"
                      : "bg-[#FDF1F4] text-[#6E1E3F] border-[#F3C6D6] hover:border-[#C2255C]"
                  }`}
                >
                  #{ord.id}
                </button>
              ))}
            </div>
          )}

          {notFound && (
            <div className="p-4 bg-[#FDF1F4] border border-[#F3C6D6] rounded-md text-sm text-[#4A4A4A]">
              No order matched <span className="font-mono">#{query.replace(/^#/, "")}</span>. Try{" "}
              <span className="font-mono">#AA-1041</span> or place a new order.
            </div>
          )}

          {selectedOrder && (
            <div className="bg-[#FDF1F4]/60 border border-[#F3C6D6] rounded-md p-5 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-xs text-[#C2255C] font-semibold">
                    Order #{selectedOrder.id}
                  </div>
                  <h3 className="text-base font-semibold text-[#6E1E3F] mt-0.5">
                    {selectedOrder.customerName} · {selectedOrder.city}
                  </h3>
                  <p className="text-xs text-[#7A5C69]">
                    {selectedOrder.address} · {selectedOrder.paymentMethod}
                  </p>
                </div>
                <Package className="w-5 h-5 text-[#C2255C] shrink-0" />
              </div>

              {/* Timeline */}
              <div className="grid grid-cols-4 gap-2 pt-2">
                {STAGES.map((st, idx) => {
                  const completed = idx <= stageIndex;
                  return (
                    <div key={st} className="space-y-1.5">
                      <div
                        className={`h-1.5 rounded-full ${
                          completed ? "bg-[#C2255C]" : "bg-[#F3C6D6]"
                        }`}
                      />
                      <div className="flex items-center gap-1 text-[11px] font-medium text-[#6E1E3F]">
                        {completed && (
                          <CheckCircle2 className="w-3 h-3 text-[#C2255C] shrink-0" />
                        )}
                        <span className={completed ? "text-[#6E1E3F]" : "text-[#9E7D8B]"}>
                          {st}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Itemized Receipt */}
              <div className="pt-3 border-t border-[#F3C6D6] space-y-1.5 text-xs">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-[#4A4A4A]">
                    <span>
                      {item.quantity}× {item.name} ({item.variantLabel})
                    </span>
                    <span className="tabular-nums font-medium text-[#2A1821]">
                      {formatBdt(item.unitPriceBdt * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="pt-2 border-t border-[#F3C6D6] flex justify-between font-semibold text-sm text-[#6E1E3F] tabular-nums">
                  <span>Total</span>
                  <span>{formatBdt(selectedOrder.totalBdt)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
