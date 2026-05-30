import { Link } from "@inertiajs/react";
import {
  Home,
  ClipboardList,
  Wallet,
  User,
  Globe,
  LogOut,
  Settings,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/Components/ui/sheet";
import { useAuth, useLanguage } from "@/context/AppContext";
import type { Locale } from "@/i18n/translations";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function AppDrawer({ open, onOpenChange }: Props) {
  const { t, locale, setLocale, isRTL } = useLanguage();
  const { user } = useAuth();

  const links = [
    { href: "/", label: t("home"), icon: Home },
    { href: "/orders", label: t("orders"), icon: ClipboardList },
    { href: "/wallet", label: t("wallet"), icon: Wallet },
    { href: "/account", label: t("account"), icon: User },
    { href: "#", label: t("settings"), icon: Settings },
  ];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side={isRTL ? "right" : "left"}
        className="w-[280px] bg-[#0f0f1a] border-white/10 text-white p-0"
      >
        <SheetHeader className="p-5 border-b border-white/5 text-left">
          <SheetTitle className="text-white text-lg font-bold">Topup</SheetTitle>
          {user && (
            <p className="text-xs text-slate-400 font-normal mt-1 truncate">{user.email}</p>
          )}
        </SheetHeader>

        <nav className="p-3 space-y-1">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              onClick={() => onOpenChange(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-200 hover:bg-white/5 transition-colors"
            >
              <Icon size={18} className="text-purple-400" />
              <span className="text-sm font-medium">{label}</span>
            </Link>
          ))}
        </nav>

        <div className="px-5 py-4 mt-2 border-t border-white/5">
          <div className="flex items-center gap-2 mb-3">
            <Globe size={16} className="text-slate-400" />
            <span className="text-sm text-slate-300">{t("language")}</span>
          </div>
          <div className="flex bg-black/30 rounded-lg p-0.5 gap-0.5">
            {(["en", "ar"] as Locale[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setLocale(lang)}
                className={`flex-1 px-3 py-2 rounded-md text-xs font-semibold transition-all ${
                  locale === lang
                    ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {lang === "en" ? t("english") : t("arabic")}
              </button>
            ))}
          </div>
        </div>

        <div className="px-5 pb-6">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors">
            <LogOut size={18} />
            <span className="text-sm font-medium">{t("logout")}</span>
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
