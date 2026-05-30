import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/AppContext";

export type SectionAd = {
  id: number;
  sectionKey: string;
  title: string;
  subtitle?: string;
  background: string;
  emoji?: string;
  linkUrl?: string;
};

export default function SectionAdCard({ ad }: { ad: SectionAd }) {
  const { t } = useLanguage();

  const content = (
    <div
      className="relative rounded-2xl overflow-hidden p-4 min-h-[88px] flex items-center gap-3 border border-white/10 hover:border-purple-500/30 transition-colors"
      style={{ background: ad.background }}
    >
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_80%_50%,white,transparent_60%)]" />
      {ad.emoji && <span className="text-3xl relative z-10 flex-shrink-0">{ad.emoji}</span>}
      <div className="flex-1 relative z-10 min-w-0">
        <h3 className="text-sm font-bold text-white truncate">{ad.title}</h3>
        {ad.subtitle && (
          <p className="text-xs text-white/80 mt-0.5 line-clamp-2">{ad.subtitle}</p>
        )}
      </div>
      {ad.linkUrl && (
        <span className="relative z-10 flex items-center gap-1 text-xs font-semibold text-white/90 flex-shrink-0">
          {t("shop")} <ArrowRight size={12} />
        </span>
      )}
    </div>
  );

  if (ad.linkUrl) {
    return <Link href={ad.linkUrl}>{content}</Link>;
  }

  return content;
}
