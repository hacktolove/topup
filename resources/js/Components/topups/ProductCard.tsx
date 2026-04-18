import { Link } from "@inertiajs/react";
import { Product } from "@/types/product";
import { useLanguage } from "@/context/AppContext";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { t } = useLanguage();
  const packagePrices = product.packages
    ? product.packages.map((p) => p.price).filter((p): p is number => p !== undefined && p !== null)
    : [];
  
  const minPrice = packagePrices.length > 0
    ? Math.min(...packagePrices)
    : (product.price ?? 0);
  
  // Ensure minPrice is always a number
  const displayPrice = typeof minPrice === 'number' && !isNaN(minPrice) ? minPrice : 0;

  return (
    <Link href={`/product/${product.id}`}>
      <div className="group relative bg-[#1a1a2e] rounded-2xl overflow-hidden border border-white/5 hover:border-purple-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 cursor-pointer hover:-translate-y-0.5">
        <div className="h-28 flex items-center justify-center relative overflow-hidden">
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
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.3),transparent_50%)]" />
              <span className="text-4xl drop-shadow-lg relative z-10">{product.emoji}</span>
            </div>
          )}
        </div>
        <div className="p-3">
          <h3 className="text-sm font-semibold text-white truncate">{product.name}</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {t("priceFrom")} <span className="text-purple-400 font-bold">${displayPrice.toFixed(2)}</span>
          </p>
          <button className="mt-2.5 w-full py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:from-purple-500 hover:to-pink-400 transition-all duration-200 active:scale-95">
            {t("buyNow")}
          </button>
        </div>
      </div>
    </Link>
  );
}
