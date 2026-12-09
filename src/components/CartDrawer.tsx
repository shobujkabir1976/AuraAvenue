import React, { useEffect, useState } from "react";
import { User } from "firebase/auth";
import { X, Minus, Plus, Trash2, CheckCircle2, ArrowRight, Cloud } from "lucide-react";
import { CartItem, Language, OrderRecord, Product } from "../types/store";
import { formatBdt } from "../data/catalog";
import { TRANSLATIONS } from "../i18n/translations";
import { ProductMedia } from "./ProductMedia";

interface CartDrawerProps {
  isOpen: boolean;
  initialStep?: "bag" | "checkout";
  language: Language;
  cart: CartItem[];
  products: Product[];
  user: User | null;
  onSignInGoogle: () => Promise<void>;
  onClose: () => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onPlaceOrder: (order: Omit<OrderRecord, "id" | "createdAt" | "status">) => Promise<OrderRecord> | OrderRecord;
  onTrackCreatedOrder: (orderId: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  initialStep = "bag",
  language,
  cart,
  products,
  user,
  onSignInGoogle,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onTrackCreatedOrder,
}) => {
  const t = TRANSLATIONS[language];
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");
  const [step, setStep] = useState<"bag" | "checkout" | "confirmed">(initialStep);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Dhaka Metro");
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "bKash / Nagad" | "Card">("COD");

  useEffect(() => {
    if (isOpen) {
      setStep(initialStep);
      setConfirmedOrder(null);
    }
  }, [isOpen, initialStep]);

  if (!isOpen) return null;

  const resolvedItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant =
        product.variants.find((v) => v.id === item.variantId) ??
        product.variants[0];
      const unitPrice = product.priceBdt + (variant?.priceDelta ?? 0);
      return { item, product, variant, unitPrice };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = resolvedItems.reduce(
    (sum, entry) => sum + entry.unitPrice * entry.item.quantity,
    0
  );
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const discountedSubtotal = subtotal - discount;
  const shipping =
    subtotal === 0
      ? 0
      : city === "Dhaka Metro" && discountedSubtotal >= 5000
      ? 0
      : city === "Dhaka Metro"
      ? 120
      : 180;
  const total = discountedSubtotal + shipping;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === "AURA10") {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoApplied(false);
      setPromoError("Invalid code. Try AURA10 for 10% welcome privilege.");
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (resolvedItems.length === 0 || isSubmitting) return;
    setIsSubmitting(true);
    try {
      const created = await onPlaceOrder({
        customerName: customerName.trim(),
        phone: phone.trim(),
        city,
        address: address.trim(),
        postalCode: postalCode.trim() || "1212",
        paymentMethod,
        subtotalBdt: subtotal,
        shippingBdt: shipping,
        discountBdt: discount,
        totalBdt: total,
        items: resolvedItems.map((entry) => ({
          productId: entry.product.id,
          name: entry.product.name,
          variantLabel: entry.variant.label,
          quantity: entry.item.quantity,
          unitPriceBdt: entry.unitPrice,
        })),
      });

      setConfirmedOrder(created);
      setStep("confirmed");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setStep("bag");
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={t.cartTitle}
    >
      <div className="w-full max-w-lg bg-white h-full flex flex-col border-l border-[#E8A9C3] shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 bg-[#FFEAF2] border-b border-[#F2BDD2] flex items-center justify-between shrink-0">
          <h2 className="font-serif text-xl font-semibold text-[#5C0A2B]">
            {step === "confirmed"
              ? t.orderConfirmed
              : step === "checkout"
              ? t.checkoutHeading
              : t.cartTitle}
          </h2>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close bag"
            className="p-2 text-[#7A5163] hover:text-[#5C0A2B] rounded-md hover:bg-[#FFD6E5] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === "confirmed" && confirmedOrder ? (
            <div className="space-y-6 py-4">
              <div className="p-6 bg-[#FFF5F8] border border-[#E8B1C7] rounded-xl space-y-4">
                <div className="flex items-center gap-3 text-[#5C0A2B]">
                  <CheckCircle2 className="w-6 h-6 text-[#C81D5E] shrink-0" />
                  <div>
                    <div className="text-xs uppercase tracking-[0.16em] text-[#A8721A] font-semibold">
                      Order #{confirmedOrder.id} Confirmed
                    </div>
                    <h3 className="font-serif text-xl font-semibold">
                      Preparing Shipment for {confirmedOrder.customerName}
                    </h3>
                  </div>
                </div>

                <div className="text-xs text-[#4A4A4A] space-y-1 pt-2 border-t border-[#F3C6D6]">
                  <p>
                    <strong className="text-[#6E1E3F]">Destination:</strong>{" "}
                    {confirmedOrder.address}, {confirmedOrder.city}{" "}
                    {confirmedOrder.postalCode}
                  </p>
                  <p>
                    <strong className="text-[#6E1E3F]">Phone:</strong>{" "}
                    {confirmedOrder.phone}
                  </p>
                  <p>
                    <strong className="text-[#6E1E3F]">Payment:</strong>{" "}
                    {confirmedOrder.paymentMethod}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F3C6D6] space-y-2 text-sm">
                  {confirmedOrder.items.map((line, i) => (
                    <div
                      key={i}
                      className="flex justify-between gap-2 text-xs text-[#4A4A4A]"
                    >
                      <span>
                        {line.quantity}× {line.name} ({line.variantLabel})
                      </span>
                      <span className="tabular-nums font-medium text-[#2A1821]">
                        {formatBdt(line.unitPriceBdt * line.quantity)}
                      </span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-[#F3C6D6] flex justify-between font-semibold text-[#6E1E3F] tabular-nums">
                    <span>Total Payable</span>
                    <span>{formatBdt(confirmedOrder.totalBdt)}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const id = confirmedOrder.id;
                    resetAndClose();
                    onTrackCreatedOrder(id);
                  }}
                  className="btn-luxury-primary px-4 py-3 text-xs"
                >
                  Track Order #{confirmedOrder.id}
                </button>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="btn-luxury-secondary px-4 py-3 text-xs"
                >
                  {t.continueShopping}
                </button>
              </div>
            </div>
          ) : resolvedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <p className="text-sm text-[#7A5C69] mb-4">{t.cartEmpty}</p>
              <button
                type="button"
                onClick={resetAndClose}
                className="btn-luxury-primary px-5 py-2.5 text-xs"
              >
                {t.continueShopping}
              </button>
            </div>
          ) : step === "bag" ? (
            <div className="space-y-4">
              {resolvedItems.map(({ item, product, variant, unitPrice }) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="flex gap-4 p-3.5 bg-[#FFF5F8] border border-[#E8B1C7] rounded-lg"
                >
                  <div className="w-20 h-16 rounded overflow-hidden bg-[#FFEAF2] shrink-0 border border-[#F2BDD2]">
                    <ProductMedia
                      image={variant?.image || product.image}
                      svgKind={product.svgKind}
                      alt={product.name}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#2D0A18] truncate">
                        {language === "bn" ? product.nameBn : product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          onRemoveItem(item.productId, item.variantId)
                        }
                        aria-label="Remove item"
                        className="text-[#9E7D8B] hover:text-[#991B1B] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-[#7A5163]">
                      {variant.label} ·{" "}
                      <span className="text-[#065F46] font-medium">
                        {language === "bn"
                          ? `স্টক: ${product.stock}টি`
                          : `${product.stock} in stock`}
                      </span>
                    </p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#E8B1C7] bg-white rounded">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.productId, item.variantId, -1)
                          }
                          aria-label="Decrease quantity"
                          className="p-1.5 text-[#7A5163] hover:text-[#5C0A2B] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-medium tabular-nums text-[#2D0A18]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          disabled={item.quantity >= product.stock}
                          onClick={() =>
                            onUpdateQty(item.productId, item.variantId, 1)
                          }
                          aria-label="Increase quantity"
                          className="p-1.5 text-[#7A5163] hover:text-[#5C0A2B] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold tabular-nums text-[#5C0A2B]">
                        {formatBdt(unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Code */}
              <form onSubmit={handleApplyPromo} className="pt-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder={t.promoPlaceholder}
                    className="flex-1 px-3 py-2 text-xs bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="btn-luxury-secondary px-4 py-2 text-xs"
                  >
                    {t.applyPromo}
                  </button>
                </div>
                {promoApplied && (
                  <p className="mt-1.5 text-xs text-[#C2255C]">
                    Privilege code AURA10 applied (10% off).
                  </p>
                )}
                {promoError && (
                  <p className="mt-1.5 text-xs text-[#991B1B]">{promoError}</p>
                )}
              </form>
            </div>
          ) : (
            <form
              id="checkout-form"
              onSubmit={handleCheckoutSubmit}
              className="space-y-4"
            >
              {/* Google Cloud Order Backup Banner */}
              <div className="p-3 bg-[#FDF1F4] border border-[#F3C6D6] rounded-md flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 min-w-0 text-[#6E1E3F]">
                  <Cloud className="w-4 h-4 text-[#C2255C] shrink-0" />
                  <span className="truncate">
                    {user
                      ? language === "bn"
                        ? `গুগল ক্লাউড সিঙ্ক: ${user.email}`
                        : `Cloud Backup: ${user.email}`
                      : language === "bn"
                      ? "অর্ডার গুগল ক্লাউডে সেভ করতে সাইন ইন করুন"
                      : "Sign in with Google to save order to Cloud"}
                  </span>
                </div>
                {!user && (
                  <button
                    type="button"
                    disabled={isSigningIn}
                    onClick={async () => {
                      setIsSigningIn(true);
                      try {
                        await onSignInGoogle();
                      } finally {
                        setIsSigningIn(false);
                      }
                    }}
                    className="px-2.5 py-1.5 bg-[#6E1E3F] text-white text-[11px] font-medium rounded whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    {isSigningIn ? "..." : "Google Sign-In"}
                  </button>
                )}
              </div>

              <div className="space-y-3 bg-[#FDF1F4]/60 border border-[#F3C6D6] rounded-md p-4">
                <div>
                  <label className="block text-xs font-medium text-[#6E1E3F] mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Tariq Mahmud"
                    className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#6E1E3F] mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 1XXX-XXXXXX"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#6E1E3F] mb-1">
                      Delivery Zone
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                    >
                      <option value="Dhaka Metro">Dhaka Metro</option>
                      <option value="Chattogram">Chattogram</option>
                      <option value="Sylhet">Sylhet</option>
                      <option value="Rajshahi">Rajshahi</option>
                      <option value="Khulna">Khulna</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#6E1E3F] mb-1">
                    Street Address
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House, Road, Area"
                    className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#6E1E3F] mb-1">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="1212"
                    className="w-full px-3 py-2 text-sm bg-white border border-[#F3C6D6] rounded-md focus:border-[#C2255C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2 bg-[#FDF1F4]/60 border border-[#F3C6D6] rounded-md p-4">
                <div className="text-xs font-medium text-[#6E1E3F] mb-2">
                  Payment Method
                </div>
                {(["COD", "bKash / Nagad", "Card"] as const).map((method) => (
                  <label
                    key={method}
                    className={`flex items-center justify-between p-3 border rounded-md cursor-pointer text-xs ${
                      paymentMethod === method
                        ? "border-[#C2255C] bg-white font-medium text-[#6E1E3F]"
                        : "border-[#F3C6D6] bg-white/70"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === method}
                        onChange={() => setPaymentMethod(method)}
                        className="accent-[#C2255C]"
                      />
                      <span>
                        {method === "COD"
                          ? "Cash on Delivery (Inspect on Arrival)"
                          : method}
                      </span>
                    </span>
                    <span className="text-[#7A5C69]">
                      {method === "COD" ? "Pay at Doorstep" : "Instant"}
                    </span>
                  </label>
                ))}
              </div>
            </form>
          )}
        </div>

        {/* Footer Totals */}
        {resolvedItems.length > 0 && step !== "confirmed" && (
          <div className="p-6 bg-[#FFEAF2] border-t border-[#F2BDD2] space-y-3 shrink-0">
            <div className="space-y-1.5 text-xs text-[#4A2535] tabular-nums">
              <div className="flex justify-between">
                <span>{t.subtotal}</span>
                <span>{formatBdt(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#C81D5E]">
                  <span>{t.discount}</span>
                  <span>- {formatBdt(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>{t.shipping}</span>
                <span>{shipping === 0 ? t.free : formatBdt(shipping)}</span>
              </div>
              <div className="pt-2 border-t border-[#F2BDD2] flex justify-between text-base font-semibold text-[#5C0A2B]">
                <span>{t.total}</span>
                <span>{formatBdt(total)}</span>
              </div>
            </div>

            {step === "bag" ? (
              <button
                type="button"
                onClick={() => setStep("checkout")}
                className="w-full btn-luxury-primary px-5 py-3 text-sm min-h-[46px]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep("bag")}
                  className="btn-luxury-secondary px-4 py-3 text-xs"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={isSubmitting}
                  className="flex-1 btn-luxury-primary px-5 py-3 text-sm min-h-[46px]"
                >
                  {isSubmitting
                    ? language === "bn"
                      ? "সংরক্ষণ হচ্ছে..."
                      : "Confirming..."
                    : `${t.placeOrder} · ${formatBdt(total)}`}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
