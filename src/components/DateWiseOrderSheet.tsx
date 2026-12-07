import React, { useMemo, useState } from "react";
import { Calendar, Download, RotateCcw, Search, Table2 } from "lucide-react";
import { Language, OrderRecord } from "../types/store";
import { formatBdt } from "../data/catalog";

interface DateWiseOrderSheetProps {
  language: Language;
  orders: OrderRecord[];
  updatingOrderId: string | null;
  onUpdateOrderStatus: (orderId: string, status: OrderRecord["status"]) => Promise<void>;
}

type QuickRange = "all" | "today" | "7days" | "month" | "custom";

function toLocalDateKey(isoOrDate: string): string {
  const parsed = new Date(isoOrDate);
  if (Number.isNaN(parsed.getTime())) {
    const match = isoOrDate.match(/^\d{4}-\d{2}-\d{2}/);
    return match ? match[0] : "Unknown";
  }
  const y = parsed.getFullYear();
  const m = String(parsed.getMonth() + 1).padStart(2, "0");
  const d = String(parsed.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getOffsetDateKey(daysAgo: number): string {
  const now = new Date();
  now.setDate(now.getDate() - daysAgo);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getMonthStartKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}-01`;
}

function formatDateHeading(dateKey: string, language: Language): string {
  if (dateKey === "Unknown") {
    return language === "bn" ? "অনির্ধারিত তারিখ" : "Unspecified Date";
  }
  const parts = dateKey.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateKey;
  const dt = new Date(parts[0], parts[1] - 1, parts[2]);
  return dt.toLocaleDateString(language === "bn" ? "bn-BD" : "en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatOrderTime(isoOrDate: string, language: Language): string {
  const parsed = new Date(isoOrDate);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleTimeString(language === "bn" ? "bn-BD" : "en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? "");
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export const DateWiseOrderSheet: React.FC<DateWiseOrderSheetProps> = ({
  language,
  orders,
  updatingOrderId,
  onUpdateOrderStatus,
}) => {
  const isBn = language === "bn";

  const [quickRange, setQuickRange] = useState<QuickRange>("all");
  const [fromDate, setFromDate] = useState<string>("");
  const [toDate, setToDate] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<"all" | OrderRecord["status"]>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const applyQuickRange = (range: Exclude<QuickRange, "custom">) => {
    setQuickRange(range);
    const today = getOffsetDateKey(0);
    if (range === "all") {
      setFromDate("");
      setToDate("");
    } else if (range === "today") {
      setFromDate(today);
      setToDate(today);
    } else if (range === "7days") {
      setFromDate(getOffsetDateKey(6));
      setToDate(today);
    } else if (range === "month") {
      setFromDate(getMonthStartKey());
      setToDate(today);
    }
  };

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...orders]
      .filter((ord) => {
        const dateKey = toLocalDateKey(ord.createdAt);
        if (fromDate && dateKey !== "Unknown" && dateKey < fromDate) return false;
        if (toDate && dateKey !== "Unknown" && dateKey > toDate) return false;
        if (statusFilter !== "all" && ord.status !== statusFilter) return false;
        if (q) {
          const itemMatch = ord.items.some(
            (it) =>
              it.name.toLowerCase().includes(q) ||
              it.variantLabel.toLowerCase().includes(q)
          );
          const textMatch =
            ord.id.toLowerCase().includes(q) ||
            ord.customerName.toLowerCase().includes(q) ||
            ord.phone.toLowerCase().includes(q) ||
            ord.city.toLowerCase().includes(q) ||
            ord.address.toLowerCase().includes(q);
          if (!textMatch && !itemMatch) return false;
        }
        return true;
      })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [orders, fromDate, toDate, statusFilter, searchQuery]);

  const groupedByDate = useMemo(() => {
    const map = new Map<
      string,
      {
        dateKey: string;
        orders: OrderRecord[];
        totalBdt: number;
        totalItems: number;
      }
    >();

    for (const ord of filteredOrders) {
      const key = toLocalDateKey(ord.createdAt);
      const existing = map.get(key);
      const qtySum = ord.items.reduce((s, it) => s + (it.quantity || 1), 0);
      if (existing) {
        existing.orders.push(ord);
        existing.totalBdt += ord.totalBdt || 0;
        existing.totalItems += qtySum;
      } else {
        map.set(key, {
          dateKey: key,
          orders: [ord],
          totalBdt: ord.totalBdt || 0,
          totalItems: qtySum,
        });
      }
    }

    return Array.from(map.values()).sort((a, b) =>
      b.dateKey.localeCompare(a.dateKey)
    );
  }, [filteredOrders]);

  const sheetTotals = useMemo(() => {
    let totalSales = 0;
    let totalUnits = 0;
    let deliveredCount = 0;
    for (const ord of filteredOrders) {
      totalSales += ord.totalBdt || 0;
      totalUnits += ord.items.reduce((s, it) => s + (it.quantity || 1), 0);
      if (ord.status === "Delivered") deliveredCount += 1;
    }
    return {
      orderCount: filteredOrders.length,
      dateCount: groupedByDate.length,
      totalSales,
      totalUnits,
      deliveredCount,
    };
  }, [filteredOrders, groupedByDate.length]);

  const handleDownloadCsv = () => {
    if (filteredOrders.length === 0) return;

    const headers = [
      "Date",
      "Time",
      "Order ID",
      "Customer Name",
      "Phone",
      "City",
      "Address",
      "Postal Code",
      "Items",
      "Qty",
      "Payment Method",
      "Subtotal (BDT)",
      "Shipping (BDT)",
      "Discount (BDT)",
      "Total (BDT)",
      "Status",
    ];

    const rows = filteredOrders.map((ord) => {
      const dateKey = toLocalDateKey(ord.createdAt);
      const timeStr = formatOrderTime(ord.createdAt, "en");
      const itemsText = ord.items
        .map((it) => `${it.name} (${it.variantLabel}) x ${it.quantity}`)
        .join(" | ");
      const qtyTotal = ord.items.reduce((s, it) => s + (it.quantity || 1), 0);
      return [
        dateKey,
        timeStr,
        ord.id,
        ord.customerName,
        ord.phone,
        ord.city,
        ord.address,
        ord.postalCode,
        itemsText,
        qtyTotal,
        ord.paymentMethod,
        ord.subtotalBdt,
        ord.shippingBdt,
        ord.discountBdt,
        ord.totalBdt,
        ord.status,
      ].map(escapeCsvCell);
    });

    const csvContent =
      "\uFEFF" +
      [headers.map(escapeCsvCell).join(","), ...rows.map((r) => r.join(","))].join(
        "\r\n"
      );

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const stamp = fromDate || toDate ? `${fromDate || "start"}-to-${toDate || "now"}` : getOffsetDateKey(0);
    a.href = url;
    a.download = `aura-avenue-order-sheet-${stamp}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {/* Filter Toolbar */}
      <div className="bg-white border border-[#F3C6D6] rounded-lg p-4 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "all", labelEn: "All Dates", labelBn: "সব তারিখ" },
                { id: "today", labelEn: "Today", labelBn: "আজ" },
                { id: "7days", labelEn: "Last 7 Days", labelBn: "গত ৭ দিন" },
                { id: "month", labelEn: "This Month", labelBn: "এই মাস" },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => applyQuickRange(btn.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                  quickRange === btn.id
                    ? "bg-[#6E1E3F] text-white border-[#6E1E3F]"
                    : "bg-[#FDF1F4] text-[#6E1E3F] border-[#F3C6D6] hover:border-[#C2255C]"
                }`}
              >
                {isBn ? btn.labelBn : btn.labelEn}
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={filteredOrders.length === 0}
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#C2255C] text-white text-xs font-semibold rounded-md hover:bg-[#A81D4E] transition-colors cursor-pointer disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>
              {isBn ? "অর্ডার শীট ডাউনলোড (CSV)" : "Export Order Sheet (CSV)"}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 items-end">
          <div className="lg:col-span-3">
            <label className="block text-[11px] font-medium text-[#7A5C69] mb-1">
              {isBn ? "শুরুর তারিখ (From)" : "From Date"}
            </label>
            <div className="relative">
              <Calendar className="w-3.5 h-3.5 text-[#7A5C69] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="date"
                value={fromDate}
                onChange={(e) => {
                  setFromDate(e.target.value);
                  setQuickRange("custom");
                }}
                className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-[#FDF1F4] border border-[#F3C6D6] rounded-md text-[#2A1821] focus:border-[#C2255C] focus:outline-none"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <label className="block text-[11px] font-medium text-[#7A5C69] mb-1">
              {isBn ? "শেষ তারিখ (To)" : "To Date"}
            </label>
            <div className="relative">
              <Calendar className="w-3.5 h-3.5 text-[#7A5C69] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="date"
                value={toDate}
                onChange={(e) => {
                  setToDate(e.target.value);
                  setQuickRange("custom");
                }}
                className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-[#FDF1F4] border border-[#F3C6D6] rounded-md text-[#2A1821] focus:border-[#C2255C] focus:outline-none"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <label className="block text-[11px] font-medium text-[#7A5C69] mb-1">
              {isBn ? "অর্ডার স্ট্যাটাস" : "Status"}
            </label>
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "all" | OrderRecord["status"])
              }
              className="w-full px-2.5 py-1.5 text-xs bg-[#FDF1F4] border border-[#F3C6D6] rounded-md text-[#2A1821] focus:border-[#C2255C] focus:outline-none cursor-pointer"
            >
              <option value="all">{isBn ? "সব স্ট্যাটাস" : "All Statuses"}</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Quality Inspected">Quality Inspected</option>
              <option value="Dispatched">Dispatched</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>

          <div className="lg:col-span-3">
            <label className="block text-[11px] font-medium text-[#7A5C69] mb-1">
              {isBn ? "খুঁজুন (ID / নাম / ফোন)" : "Search (ID / Name / Phone)"}
            </label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#7A5C69] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isBn ? "নাম, ফোন বা অর্ডার আইডি..." : "Search order, customer..."}
                className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-[#FDF1F4] border border-[#F3C6D6] rounded-md text-[#2A1821] focus:border-[#C2255C] focus:outline-none"
              />
            </div>
          </div>

          <div className="lg:col-span-1 flex justify-end">
            <button
              type="button"
              onClick={() => {
                applyQuickRange("all");
                setStatusFilter("all");
                setSearchQuery("");
              }}
              title={isBn ? "ফিল্টার রিসেট" : "Reset filters"}
              className="w-full inline-flex items-center justify-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-white border border-[#F3C6D6] text-[#6E1E3F] rounded-md hover:border-[#C2255C] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Unboxed Sheet Totals Bar */}
        <div className="pt-3 border-t border-[#F3C6D6] flex flex-wrap items-center justify-between gap-3 text-xs text-[#4A4A4A]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold text-[#6E1E3F] inline-flex items-center gap-1.5">
              <Table2 className="w-3.5 h-3.5 text-[#C2255C]" />
              <span>
                {isBn
                  ? `মোট ${sheetTotals.dateCount} দিন · ${sheetTotals.orderCount}টি অর্ডার`
                  : `${sheetTotals.dateCount} Dates · ${sheetTotals.orderCount} Orders`}
              </span>
            </span>
            <span aria-hidden="true" className="text-[#E6A9BE]">
              ·
            </span>
            <span>
              {isBn
                ? `মোট পণ্য: ${sheetTotals.totalUnits}টি`
                : `Total Qty: ${sheetTotals.totalUnits}`}
            </span>
            <span aria-hidden="true" className="text-[#E6A9BE]">
              ·
            </span>
            <span>
              {isBn
                ? `ডেলিভারড: ${sheetTotals.deliveredCount}টি`
                : `Delivered: ${sheetTotals.deliveredCount}`}
            </span>
          </div>

          <div className="font-semibold text-[#6E1E3F] tabular-nums">
            {isBn ? "শীটের মোট বিক্রয়: " : "Sheet Total: "}
            <span className="text-sm font-serif">{formatBdt(sheetTotals.totalSales)}</span>
          </div>
        </div>
      </div>

      {/* Date-Wise Grouped Order Sheet Tables */}
      {groupedByDate.length === 0 ? (
        <div className="bg-white border border-[#F3C6D6] rounded-lg p-8 text-center space-y-1.5">
          <p className="text-xs font-medium text-[#6E1E3F]">
            {isBn
              ? "নির্বাচিত তারিখে কোনো অর্ডার পাওয়া যায়নি।"
              : "No orders match the selected date range or filters."}
          </p>
          <p className="text-[11px] text-[#7A5C69]">
            {isBn
              ? "সব তারিখ দেখতে উপরের 'সব তারিখ' বাটনে ক্লিক করুন।"
              : "Click 'All Dates' above to view all recorded orders."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {groupedByDate.map((group) => (
            <div
              key={group.dateKey}
              className="bg-white border border-[#F3C6D6] rounded-lg overflow-hidden"
            >
              {/* Date Group Header */}
              <div className="px-4 py-2.5 bg-[#6E1E3F] text-white flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <Calendar className="w-3.5 h-3.5 text-[#F9A8C6]" />
                  <span>{formatDateHeading(group.dateKey, language)}</span>
                  <span className="text-[#F9A8C6] font-mono text-[11px]">
                    ({group.dateKey})
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-[#FCE4EC] tabular-nums">
                  <span>
                    {isBn
                      ? `${group.orders.length}টি অর্ডার`
                      : `${group.orders.length} ${group.orders.length === 1 ? "order" : "orders"}`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {isBn ? `${group.totalItems} পিস` : `${group.totalItems} pcs`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-white">
                    {formatBdt(group.totalBdt)}
                  </span>
                </div>
              </div>

              {/* Order Sheet Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#FDF1F4] border-b border-[#F3C6D6] text-[11px] uppercase tracking-wider text-[#6E1E3F]">
                      <th className="py-2.5 px-3 font-semibold whitespace-nowrap">
                        {isBn ? "অর্ডার ও সময়" : "Order & Time"}
                      </th>
                      <th className="py-2.5 px-3 font-semibold whitespace-nowrap">
                        {isBn ? "ক্রেতা ও ফোন" : "Customer & Phone"}
                      </th>
                      <th className="py-2.5 px-3 font-semibold whitespace-nowrap">
                        {isBn ? "ডেলিভারি ঠিকানা" : "Delivery Address"}
                      </th>
                      <th className="py-2.5 px-3 font-semibold whitespace-nowrap">
                        {isBn ? "পণ্য ও পরিমাণ" : "Items & Qty"}
                      </th>
                      <th className="py-2.5 px-3 font-semibold whitespace-nowrap">
                        {isBn ? "পেমেন্ট" : "Payment"}
                      </th>
                      <th className="py-2.5 px-3 font-semibold text-right whitespace-nowrap">
                        {isBn ? "মোট বিল" : "Total"}
                      </th>
                      <th className="py-2.5 px-3 font-semibold whitespace-nowrap">
                        {isBn ? "স্ট্যাটাস" : "Status"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3C6D6]/70">
                    {group.orders.map((ord) => (
                      <tr
                        key={ord.id}
                        className="hover:bg-[#FFF9FB] transition-colors align-top"
                      >
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <div className="font-mono font-semibold text-[#6E1E3F]">
                            #{ord.id}
                          </div>
                          <div className="text-[11px] text-[#7A5C69]">
                            {formatOrderTime(ord.createdAt, language)}
                          </div>
                        </td>

                        <td className="py-2.5 px-3 min-w-[140px]">
                          <div className="font-semibold text-[#2A1821]">
                            {ord.customerName}
                          </div>
                          <div className="text-[11px] text-[#7A5C69] font-mono">
                            {ord.phone}
                          </div>
                        </td>

                        <td className="py-2.5 px-3 min-w-[170px] max-w-[230px]">
                          <div className="font-medium text-[#2A1821]">
                            {ord.city}
                            {ord.postalCode ? ` (${ord.postalCode})` : ""}
                          </div>
                          <div className="text-[11px] text-[#7A5C69] leading-snug">
                            {ord.address}
                          </div>
                        </td>

                        <td className="py-2.5 px-3 min-w-[180px] max-w-[260px]">
                          <ul className="space-y-0.5 text-[11px] text-[#2A1821]">
                            {ord.items.map((it, idx) => (
                              <li key={`${ord.id}-item-${idx}`}>
                                <span className="font-medium">{it.name}</span>{" "}
                                <span className="text-[#7A5C69]">
                                  ({it.variantLabel}) × {it.quantity}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </td>

                        <td className="py-2.5 px-3 whitespace-nowrap text-[11px] font-medium text-[#6E1E3F]">
                          {ord.paymentMethod}
                        </td>

                        <td className="py-2.5 px-3 text-right whitespace-nowrap tabular-nums">
                          <div className="font-semibold text-[#6E1E3F]">
                            {formatBdt(ord.totalBdt)}
                          </div>
                          {(ord.shippingBdt > 0 || ord.discountBdt > 0) && (
                            <div className="text-[10px] text-[#7A5C69]">
                              {ord.shippingBdt > 0 ? `+৳${ord.shippingBdt}` : ""}
                              {ord.discountBdt > 0 ? ` -৳${ord.discountBdt}` : ""}
                            </div>
                          )}
                        </td>

                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <select
                            value={ord.status}
                            disabled={updatingOrderId === ord.id}
                            aria-label={`Order status for ${ord.id}`}
                            onChange={(e) => {
                              const nextStatus = e.target.value as OrderRecord["status"];
                              void onUpdateOrderStatus(ord.id, nextStatus);
                            }}
                            className="px-2 py-1 text-[11px] font-medium bg-[#FDF1F4] border border-[#E6A9BE] rounded text-[#6E1E3F] focus:outline-none cursor-pointer disabled:opacity-60"
                          >
                            <option value="Confirmed">
                              {isBn ? "কনফার্মড" : "Confirmed"}
                            </option>
                            <option value="Quality Inspected">
                              {isBn ? "কোয়ালিটি চেকড" : "Quality Inspected"}
                            </option>
                            <option value="Dispatched">
                              {isBn ? "ডিসপ্যাচড" : "Dispatched"}
                            </option>
                            <option value="Delivered">
                              {isBn ? "ডেলিভারড" : "Delivered"}
                            </option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
