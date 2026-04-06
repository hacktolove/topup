import { useState } from "react";
import { Search } from "lucide-react";
import ProductCard from "@/Components/topups/ProductCard";
import { useLanguage } from "@/context/AppContext";
import TopupsLayout from "@/Layouts/TopupsLayout";
import EmptyState from "@/Components/topups/EmptyState";
import type { Product } from "@/types/product";

const categories = ["all", "games", "giftcards", "subscriptions"] as const;

function ShopPage({ products, activeCategory: initialCategory }: {
  products: Product[];
  activeCategory?: string;
}) {
  const { t } = useLanguage();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<(typeof categories)[number]>(
    (initialCategory as (typeof categories)[number]) || "all"
  );

  const categoryLabels: Record<(typeof categories)[number], string> = {
    all: t("all"),
    games: t("games"),
    giftcards: t("giftCards"),
    subscriptions: t("subscriptions"),
  };

  const filtered = products.filter((p) => {
    const matchesTab = activeTab === "all" || p.category === activeTab;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="px-4 pb-24 md:pb-8">
      <h1 className="text-xl font-bold text-white mt-5 mb-4">{t("shop")}</h1>

      {/* Search */}
      <div className="relative mb-4">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="w-full bg-[#1a1a2e] border border-white/10 rounded-2xl pl-9 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/60 transition-colors"
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 mb-5 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              activeTab === cat
                ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white border-transparent"
                : "bg-[#1a1a2e] text-slate-400 border-white/10 hover:border-purple-500/40"
            }`}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center text-slate-500 py-16">
          <span className="text-4xl">🔍</span>
          <p className="mt-3 text-sm">No products found</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Shop({ products, activeCategory }: {
  products: Product[];
  activeCategory?: string;
}) {
  return (
    <TopupsLayout>
      <ShopPage products={products} activeCategory={activeCategory} />
    </TopupsLayout>
  );
}
