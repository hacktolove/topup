import { useState } from "react";
import { Search } from "lucide-react";
import ProductCard from "@/Components/topups/ProductCard";
import { useLanguage } from "@/context/AppContext";
import TopupsLayout from "@/Layouts/TopupsLayout";
import EmptyState from "@/Components/topups/EmptyState";
import type { Product } from "@/types/product";

interface AvailableCategory {
  slug: string;
  name: string;
}

const defaultCategories = ["all", "games", "giftcards", "subscriptions"] as const;

function ShopPage({ products, availableCategories, activeCategory: initialCategory }: {
  products: Product[];
  availableCategories?: AvailableCategory[];
  activeCategory?: string;
}) {
  const { t } = useLanguage();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<string>(
    initialCategory || "all"
  );

  // Build categories list from available categories + "all"
  const categories = ["all", ...(availableCategories?.map(c => c.slug) || defaultCategories.slice(1))] as const;

  const categoryLabels: Record<string, string> = {
    all: t("all"),
    ...(availableCategories?.reduce((acc, cat) => ({
      ...acc,
      [cat.slug]: cat.name
    }), {}) || {})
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

export default function Shop({ products, availableCategories, activeCategory }: {
  products: Product[];
  availableCategories?: AvailableCategory[];
  activeCategory?: string;
}) {
  return (
    <TopupsLayout>
      <ShopPage products={products} availableCategories={availableCategories} activeCategory={activeCategory} />
    </TopupsLayout>
  );
}
