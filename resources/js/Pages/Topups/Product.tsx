import { useState } from "react";
import { ArrowLeft, ShoppingCart, Zap } from "lucide-react";
import { router } from "@inertiajs/react";
import { useCart, useLanguage, usePurchase } from "@/context/AppContext";
import TopupsLayout from "@/Layouts/TopupsLayout";
import type { Product, PackageOption } from "@/types/product";

function ProductDetailPage({ product }: { product: Product | null }) {
  const { t } = useLanguage();
  const { addItem } = useCart();
  const { runPurchase } = usePurchase();

  const [selectedPkg, setSelectedPkg] = useState<PackageOption | null>(
    product?.packages?.[0] ?? null
  );
  const [gameId, setGameId] = useState("");
  const [serverId, setServerId] = useState("");
  const [email, setEmail] = useState("");
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen text-slate-400">
        Product not found
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedPkg) return;
    const userInput =
      product.inputType === "game"
        ? { gameId, serverId }
        : product.inputType === "subscription"
        ? { email }
        : undefined;

      addItem({
      id: `${product.id}-${selectedPkg.id}`,
      product,
      selectedPackage: selectedPkg,
      userInput,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    if (!selectedPkg) return;
    const userInput =
      product.inputType === "game"
        ? { gameId, serverId }
        : product.inputType === "subscription"
        ? { email }
        : undefined;

    void runPurchase(
      () =>
        new Promise<void>((resolve) => {
          addItem(
            {
              id: `${product.id}-${selectedPkg.id}`,
              product,
              selectedPackage: selectedPkg,
              userInput,
            },
            {
              onSuccess: () => router.visit("/checkout", { onFinish: () => resolve() }),
            }
          );
        })
    );
  };

  return (
    <div className="pb-24 md:pb-8 max-w-lg mx-auto">
      {/* Back btn */}
      <div className="px-4 pt-4">
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
        >
          <ArrowLeft size={16} /> Back
        </button>
      </div>

      {/* Banner */}
      <div className="mx-4 mt-3 h-48 rounded-2xl flex items-center justify-center relative overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${product.gradientFrom}, ${product.gradientTo})`,
            }}
          >
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.4),transparent_50%)]" />
            <span className="text-7xl drop-shadow-2xl relative z-10">{product.emoji}</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="px-4 mt-4">
        <h1 className="text-2xl font-bold text-white">{product.name}</h1>
        <p className="text-slate-400 text-sm mt-1.5">{product.description}</p>
      </div>

      {/* Package selector */}
      <div className="px-4 mt-5">
        <h2 className="text-sm font-semibold text-slate-300 mb-3">{t("selectPackage")}</h2>
        <div className="grid grid-cols-2 gap-2">
          {(product.packages ?? []).map((pkg) => (
            <button
              key={pkg.id}
              onClick={() => setSelectedPkg(pkg)}
              className={`relative p-3 rounded-xl border text-left transition-all ${
                selectedPkg?.id === pkg.id
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-white/10 bg-[#1a1a2e] hover:border-white/20"
              }`}
            >
              {selectedPkg?.id === pkg.id && (
                <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-purple-500 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>
              )}
              <div className="text-xs text-slate-400">{pkg.label}</div>
              <div className="text-lg font-bold text-white mt-1">${pkg.price.toFixed(2)}</div>
            </button>
          ))}
        </div>
      </div>

      {/* User input fields */}
      {product.inputType === "game" && (
        <div className="px-4 mt-5 space-y-3">
          <div>
            <label className="text-xs text-slate-400">{t("gameId")}</label>
            <input
              type="text"
              value={gameId}
              onChange={(e) => setGameId(e.target.value)}
              className="w-full mt-1 bg-[#1a1a2e] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500/60"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400">{t("serverId")} (optional)</label>
            <input
              type="text"
              value={serverId}
              onChange={(e) => setServerId(e.target.value)}
              className="w-full mt-1 bg-[#1a1a2e] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500/60"
            />
          </div>
        </div>
      )}

      {product.inputType === "subscription" && (
        <div className="px-4 mt-5">
          <label className="text-xs text-slate-400">{t("email")}</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mt-1 bg-[#1a1a2e] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500/60"
          />
          <p className="text-xs text-slate-500 mt-2">{t("giftCardNote")}</p>
        </div>
      )}

      {/* Actions */}
      <div className="px-4 mt-6 space-y-3">
        <button
          onClick={handleAddToCart}
          disabled={added}
          className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:from-purple-500 hover:to-pink-400 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <ShoppingCart size={18} />
          {added ? "Added!" : t("addToCart")}
        </button>
        <button
          onClick={handleBuyNow}
          className="w-full py-3 rounded-xl font-semibold border border-purple-500 text-purple-400 hover:bg-purple-500/10 transition-all flex items-center justify-center gap-2"
        >
          <Zap size={18} />
          {t("buyNow")}
        </button>
      </div>
    </div>
  );
}

export default function Product({ product }: { product: Product | null }) {
  return (
    <TopupsLayout>
      <ProductDetailPage product={product} />
    </TopupsLayout>
  );
}
