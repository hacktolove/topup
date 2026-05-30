import { useState, useEffect } from "react";
import { Link, router } from "@inertiajs/react";
import { ChevronLeft, ChevronRight, MessageCircle, ArrowRight } from "lucide-react";
import ProductCard from "@/Components/topups/ProductCard";
import SectionAdCard, { type SectionAd } from "@/Components/topups/SectionAdCard";
import { useLanguage } from "@/context/AppContext";
import TopupsLayout from "@/Layouts/TopupsLayout";
import type { Product } from "@/types/product";

interface Slide {
  id: number;
  title: string;
  subtitle: string | null;
  background: string;
  order: number;
}

interface AvailableCategory {
  slug: string;
  name: string;
}

const defaultCategories = ["all", "games", "giftcards", "subscriptions"] as const;

function HomePage({ products, groupedProducts, sectionAds, availableCategories, activeCategory: initialCategory }: {
  products: Product[];
  groupedProducts: Record<string, Product[]>;
  sectionAds?: Record<string, SectionAd[]>;
  availableCategories?: AvailableCategory[];
  activeCategory?: string;
}) {
  const { t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string>(
    initialCategory || "all"
  );

  // Build categories list from available categories + "all"
  const categories = ["all", ...(availableCategories?.map(c => c.slug) || defaultCategories.slice(1))] as const;
  const [slides, setSlides] = useState<Slide[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const response = await fetch('/api/slides');
        const data = await response.json();
        setSlides(data.slides);
      } catch (error) {
        console.error('Failed to fetch slides:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSlides();
  }, []);

  useEffect(() => {
    if (slides.length === 0) return;
    const interval = setInterval(() => {
      setActiveSlide((s) => (s + 1) % slides.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [slides.length]);

  const categoryLabels: Record<string, string> = {
    all: t("all"),
    ...(availableCategories?.reduce((acc, cat) => ({
      ...acc,
      [cat.slug]: cat.name
    }), {}) || {})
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
        {loading ? (
          <div className="absolute inset-0 bg-gradient-to-br from-[#4a1580] via-[#7c3aed] to-[#5b21b6] flex items-center justify-center">
            <div className="text-white text-sm">Loading...</div>
          </div>
        ) : slides.length === 0 ? (
          <div className="absolute inset-0 bg-gradient-to-br from-[#4a1580] via-[#7c3aed] to-[#5b21b6] flex flex-col justify-center px-6">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_70%_50%,white,transparent_60%)]" />
            <h2 className="text-xl md:text-2xl font-bold text-white">{t("promoTitle1")}</h2>
            <p className="text-sm text-white/80 mt-1">{t("promoSub1")}</p>
            <Link href="/shop">
              <button className="mt-3 flex items-center gap-1.5 bg-white/20 hover:bg-white/30 backdrop-blur text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors w-fit">
                {t("shop")} <ArrowRight size={12} />
              </button>
            </Link>
          </div>
        ) : (
          slides.map((slide, i) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 bg-cover bg-center flex flex-col justify-center px-6 ${
                i === activeSlide ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
              style={{ backgroundImage: `url(${slide.background})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />
              <div className="relative z-10">
                <h2 className="text-xl md:text-2xl font-bold text-white">{slide.title}</h2>
                {slide.subtitle && (
                  <p className="text-sm text-white/80 mt-1">{slide.subtitle}</p>
                )}
                <Link href="/shop">
                  <button className="mt-3 flex items-center gap-1.5 bg-white/20 hover:bg-white/30 backdrop-blur text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors w-fit">
                    {t("shop")} <ArrowRight size={12} />
                  </button>
                </Link>
              </div>
            </div>
          ))
        )}
        {!loading && slides.length > 1 && (
          <>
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
          </>
        )}
      </div>

      {/* Category chips */}
      <div className="flex gap-2 overflow-x-auto px-4 mt-5 pb-1 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              router.visit(`/?category=${cat}`, { preserveState: true });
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
            href="/shop?category=games"
            t={t}
            ad={sectionAds?.games?.[0]}
          />
          <Section
            title={t("giftCards")}
            products={giftProducts}
            href="/shop?category=giftcards"
            t={t}
            ad={sectionAds?.giftcards?.[0]}
          />
          <Section
            title={t("subscriptions")}
            products={subProducts}
            href="/shop?category=subscriptions"
            t={t}
            ad={sectionAds?.subscriptions?.[0]}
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
  ad,
}: {
  title: string;
  products: Product[];
  href: string;
  t: (k: any) => string;
  ad?: SectionAd;
}) {

  return (
    <section className="px-4 mt-7">
      {ad && (
        <div className="mb-4">
          <SectionAdCard ad={ad} />
        </div>
      )}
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

export default function Index({ products, groupedProducts, sectionAds, availableCategories, activeCategory }: {
  products: Product[] | { data: Product[] };
  groupedProducts: Record<string, Product[]>;
  sectionAds?: Record<string, SectionAd[]>;
  availableCategories?: AvailableCategory[];
  activeCategory?: string;
}) {
  const productList = Array.isArray(products) ? products : (products?.data ?? []);

  return (
    <TopupsLayout>
      <HomePage
        products={productList}
        groupedProducts={groupedProducts}
        sectionAds={sectionAds}
        availableCategories={availableCategories}
        activeCategory={activeCategory}
      />
    </TopupsLayout>
  );
}
