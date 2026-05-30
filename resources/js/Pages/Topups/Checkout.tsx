import { useState } from "react";
import { router } from "@inertiajs/react";
import { CheckCircle, Wallet, Building2 } from "lucide-react";
import { useCart, useOrders, useWallet, useLanguage, usePurchase } from "@/context/AppContext";
import TopupsLayout from "@/Layouts/TopupsLayout";

function CheckoutContent() {
  const { items, total, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { balance, deduct } = useWallet();
  const { t } = useLanguage();
  const { runPurchase } = usePurchase();
  const [paymentMethod, setPaymentMethod] = useState<"wallet" | "bank">("wallet");
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");

  const handlePlaceOrder = () => {
    void runPurchase(() => {
      const id = `ORD-${Date.now()}`;
      addOrder({
        id,
        items: [...items],
        total,
        date: new Date().toISOString().split("T")[0],
        status: "completed",
        deliveredCode: `CODE-${Math.random().toString(36).toUpperCase().slice(2, 10)}`,
      });
      if (paymentMethod === "wallet") deduct(total);
      clearCart();
      setOrderId(id);
      setShowSuccess(true);
    });
  };

  if (showSuccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
        <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mb-4 border border-green-500/30">
          <CheckCircle size={40} className="text-green-400" />
        </div>
        <h2 className="text-2xl font-bold text-white">{t("orderPlaced")}</h2>
        <p className="text-slate-400 text-sm mt-2">
          {t("orderNumber")}:{" "}
          <span className="text-purple-400 font-mono font-semibold">{orderId}</span>
        </p>
        <p className="text-slate-500 text-xs mt-3 max-w-xs">
          Your items will be delivered instantly to your account.
        </p>
        <button
          onClick={() => router.visit("/")}
          className="mt-6 px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 text-white text-sm font-semibold"
        >
          {t("continueShopping")}
        </button>
        <button
          onClick={() => router.visit("/orders")}
          className="mt-2 px-6 py-3 rounded-2xl text-purple-400 text-sm font-semibold hover:bg-purple-500/10 transition-colors"
        >
          {t("myOrders")}
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    router.visit("/cart");
    return null;
  }

  return (
    <div className="pb-24 md:pb-8 max-w-lg mx-auto px-4">
      <h1 className="text-xl font-bold text-white mt-5 mb-4">Checkout</h1>

      {/* Order review */}
      <div className="bg-[#1a1a2e] rounded-2xl border border-white/5 overflow-hidden mb-4">
        <div className="px-4 py-3 border-b border-white/5">
          <h2 className="text-sm font-semibold text-slate-400">{t("reviewOrder")}</h2>
        </div>
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-3 px-4 py-3 border-b border-white/5 last:border-0">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: `linear-gradient(135deg, ${item.product.gradientFrom}, ${item.product.gradientTo})`,
              }}
            >
              <span className="text-lg">{item.product.emoji}</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-white">{item.product.name}</p>
              <p className="text-xs text-slate-500">{item.selectedPackage.label}</p>
            </div>
            <span className="text-sm font-bold text-purple-400">
              ${item.selectedPackage.price.toFixed(2)}
            </span>
          </div>
        ))}
        <div className="px-4 py-3 bg-white/2">
          <div className="flex justify-between text-base font-bold text-white">
            <span>{t("total")}</span>
            <span className="text-purple-400">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Payment method */}
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-slate-400 mb-3">{t("paymentMethod")}</h2>
        <div className="space-y-2">
          <button
            onClick={() => setPaymentMethod("wallet")}
            className={`w-full flex items-center gap-3 p-4 rounded-2xl border transition-all text-left ${
              paymentMethod === "wallet"
                ? "border-purple-500 bg-purple-500/10"
                : "border-white/10 bg-[#1a1a2e] hover:border-white/20"
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              paymentMethod === "wallet" ? "bg-purple-500/20" : "bg-white/5"
            }`}>
              <Wallet size={18} className={paymentMethod === "wallet" ? "text-purple-400" : "text-slate-400"} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">{t("walletBalance")}</p>
              <p className={`text-xs ${balance >= total ? "text-green-400" : "text-red-400"}`}>
                Available: ${balance.toFixed(2)}
              </p>
            </div>
            {paymentMethod === "wallet" && (
              <div className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white" />
              </div>
            )}
          </button>

          <button
            onClick={() => setPaymentMethod("bank")}
            className={`w-full flex items-center gap-3 p-4 rounded-2xl border transition-all text-left ${
              paymentMethod === "bank"
                ? "border-purple-500 bg-purple-500/10"
                : "border-white/10 bg-[#1a1a2e] hover:border-white/20"
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              paymentMethod === "bank" ? "bg-purple-500/20" : "bg-white/5"
            }`}>
              <Building2 size={18} className={paymentMethod === "bank" ? "text-purple-400" : "text-slate-400"} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">{t("bankTransfer")}</p>
              <p className="text-xs text-slate-500">Manual transfer — reviewed within 1 hour</p>
            </div>
            {paymentMethod === "bank" && (
              <div className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white" />
              </div>
            )}
          </button>
        </div>

        {paymentMethod === "bank" && (
          <div className="mt-3 bg-[#1a1a2e] border border-white/5 rounded-xl p-4 text-xs text-slate-400 space-y-1">
            <p className="font-semibold text-slate-300 mb-2">{t("bankDetails")}</p>
            <p>Bank: National Bank of Sudan</p>
            <p>Account: 1234-5678-9012</p>
            <p>Name: TopUp Zone LLC</p>
          </div>
        )}
      </div>

      <button
        onClick={handlePlaceOrder}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold text-base hover:from-purple-500 hover:to-pink-400 transition-all active:scale-95 shadow-lg shadow-purple-500/20"
      >
        {t("placeOrder")} — ${total.toFixed(2)}
      </button>
    </div>
  );
}

export default function Checkout() {
  return (
    <TopupsLayout>
      <CheckoutContent />
    </TopupsLayout>
  );
}
