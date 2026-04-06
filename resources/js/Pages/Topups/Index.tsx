import { useState, useEffect } from "react";
import { Link, router } from "@inertiajs/react";
import { ChevronLeft, ChevronRight, MessageCircle, ArrowRight } from "lucide-react";
import ProductCard from "@/Components/topups/ProductCard";
import { useLanguage } from "@/context/AppContext";
import TopupsLayout from "@/Layouts/TopupsLayout";
import type { Product } from "@/types/product";

const slides = [
  {
    title: "promoTitle1" as const,
    sub: "promoSub1" as const,
    gradient: "from-[#4a1580] via-[#7c3aed] to-[#5b21b6]",
    emoji: "⚡",
  },
  {
    title: "promoTitle2" as const,
    sub: "promoSub2" as const,
    gradient: "from-[#003087] via-[#0070cc] to-[#00b4d8]",
    emoji: "🎁",
  },
  {
    title: "promoTitle3" as const,
    sub: "promoSub3" as const,
    gradient: "from-[#0a4d2f] via-[#059669] to-[#10b981]",
    emoji: "🔐",
  },
];

const categories = ["all", "games", "giftcards", "subscriptions"] as const;

function HomePage({ products, groupedProducts, activeCategory: initialCategory }: {
  products: Product[];
  groupedProducts: Record<string, Product[]>;
  activeCategory?: string;
}) {
  const { t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>(
    (initialCategory as (typeof categories)[number]) || "all"
  );


  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((s) => (s + 1) % slides.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const categoryLabels: Record<(typeof categories)[number], string> = {
    all: t("all"),
    games: t("games"),
    giftcards: t("giftCards"),
    subscriptions: t("subscriptions"),
  };

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const gameProducts = groupedProducts["games"] || [];
  const giftProducts = groupedProducts["giftcards"] || [];
  const subProducts = groupedProducts["subscriptions"] || [];

  return (
    <div className="pb-24 md:pb-8">
      {/* Hero Carousel */}
      <div className="relative mx-4 mt-4 rounded-2xl overflow-hidden h-44 md:h-56">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-700 bg-gradient-to-br ${slide.gradient} flex flex-col justify-center px-6 ${
              i === activeSlide ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_70%_50%,white,transparent_60%)]" />
            <span className="text-5xl mb-2">{slide.emoji}</span>
            <h2 className="text-xl md:text-2xl font-bold text-white">{t(slide.title)}</h2>
            <p className="text-sm text-white/80 mt-1">{t(slide.sub)}</p>
            <Link href="/shop">
              <button className="mt-3 flex items-center gap-1.5 bg-white/20 hover:bg-white/30 backdrop-blur text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors w-fit">
                {t("shop")} <ArrowRight size={12} />
              </button>
            </Link>
          </div>
        ))}
        <button
          className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/30 flex items-center justify-center text-white"
          onClick={() => setActiveSlide((s) => (s - 1 + slides.length) % slides.length)}
        >
          <ChevronLeft size={14} />
        </button>
        <button
          className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/30 flex items-center justify-center text-white"
          onClick={() => setActiveSlide((s) => (s + 1) % slides.length)}
        >
          <ChevronRight size={14} />
        </button>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(i)}
              className={`transition-all rounded-full ${
                i === activeSlide ? "w-5 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Category chips */}
      <div className="flex gap-2 overflow-x-auto px-4 mt-5 pb-1 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              router.visit(`/topups?category=${cat}`, { preserveState: true });
            }}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              activeCategory === cat
                ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white border-transparent"
                : "bg-[#1a1a2e] text-slate-400 border-white/10 hover:border-purple-500/40"
            }`}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>

      {activeCategory !== "all" ? (
        <section className="px-4 mt-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {filteredProducts.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      ) : (
        <>
          <Section
            title={t("gameTopUps")}
            products={gameProducts}
            href="/shop"
            t={t}
          />
          <Section
            title={t("giftCards")}
            products={giftProducts}
            href="/shop"
            t={t}
          />
          <Section
            title={t("subscriptions")}
            products={subProducts}
            href="/shop"
            t={t}
          />
        </>
      )}

      {/* WhatsApp FAB */}
      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 right-4 md:bottom-6 z-40 w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      >
        <MessageCircle size={22} className="text-white" fill="white" />
      </a>
    </div>
  );
}

function Section({
  title,
  products,
  href,
  t,
}: {
  title: string;
  products: Product[];
  href: string;
  t: (k: any) => string;
}) {

  return (
    <section className="px-4 mt-7">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-bold text-white">{title}</h2>
        <Link href={href}>
          <span className="text-xs text-purple-400 hover:text-purple-300 cursor-pointer flex items-center gap-1">
            {t("shopAll")} <ArrowRight size={12} />
          </span>
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}

export default function Index({ products, groupedProducts, activeCategory }: {
  products: Product[];
  groupedProducts: Record<string, Product[]>;
  activeCategory?: string;
}) {

  return (
    <TopupsLayout>
      <HomePage products={products.data} groupedProducts={groupedProducts} activeCategory={activeCategory} />
    </TopupsLayout>
  );
}
