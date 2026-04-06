import { Link } from "@inertiajs/react";
import { Trash2, ShoppingBag } from "lucide-react";
import { useCart, useLanguage } from "@/context/AppContext";
import TopupsLayout from "@/Layouts/TopupsLayout";

function CartContent() {
  const { items, removeItem, total } = useCart();
  const { t } = useLanguage();
  
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
        <div className="w-20 h-20 rounded-3xl bg-[#1a1a2e] flex items-center justify-center mb-4">
          <ShoppingBag size={36} className="text-slate-600" />
        </div>
        <h2 className="text-lg font-bold text-white">{t("emptyCart")}</h2>
        <p className="text-sm text-slate-500 mt-1.5 max-w-xs">{t("emptyCartSub")}</p>
        <Link href="/shop">
          <button className="mt-6 px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 text-white text-sm font-semibold hover:from-purple-500 hover:to-pink-400 transition-all">
            {t("startShopping")}
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-24 md:pb-8 max-w-lg mx-auto px-4">
      <h1 className="text-xl font-bold text-white mt-5 mb-4">{t("cart")}</h1>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 bg-[#1a1a2e] rounded-2xl p-3 border border-white/5"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: `linear-gradient(135deg, ${item.product.gradientFrom}, ${item.product.gradientTo})`,
              }}
            >
              <span className="text-xl">{item.product.emoji}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{item.product.name}</p>
              <p className="text-xs text-slate-400">{item.selectedPackage.label}</p>
              {item.userInput?.gameId && (
                <p className="text-xs text-slate-500 truncate">ID: {item.userInput.gameId}</p>
              )}
              {item.userInput?.email && (
                <p className="text-xs text-slate-500 truncate">{item.userInput.email}</p>
              )}
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-sm font-bold text-purple-400">
                ${item.selectedPackage.price.toFixed(2)}
              </p>
              <button
                onClick={() => removeItem(item.id)}
                className="mt-1 text-slate-600 hover:text-red-400 transition-colors"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-4 bg-[#1a1a2e] rounded-2xl p-4 border border-white/5">
        <div className="flex justify-between text-sm text-slate-400">
          <span>{t("subtotal")}</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-base font-bold text-white mt-2 pt-2 border-t border-white/5">
          <span>{t("total")}</span>
          <span className="text-purple-400">${total.toFixed(2)}</span>
        </div>
      </div>

      <Link href="/checkout">
        <button className="mt-4 w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold hover:from-purple-500 hover:to-pink-400 transition-all active:scale-95">
          {t("proceedToCheckout")} — ${total.toFixed(2)}
        </button>
      </Link>
    </div>
  );
}

export default function Cart() {
  return (
    <TopupsLayout>
      <CartContent />
    </TopupsLayout>
  );
}
