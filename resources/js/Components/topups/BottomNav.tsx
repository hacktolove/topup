import { Link, usePage } from "@inertiajs/react";
import { Home, ShoppingBag, ClipboardList, Wallet, User } from "lucide-react";
import { useCart, useLanguage } from "@/context/AppContext";

export default function BottomNav() {
  const { url } = usePage();
  const { items } = useCart();
  const { t } = useLanguage();

  const links = [
    { href: "/", label: t("home"), icon: Home },
    { href: "/shop", label: t("shop"), icon: ShoppingBag },
    { href: "/orders", label: t("orders"), icon: ClipboardList },
    { href: "/wallet", label: t("wallet"), icon: Wallet },
    { href: "/account", label: t("account"), icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#0f0f1a]/95 backdrop-blur-md border-t border-white/5">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
        {links.map(({ href, label, icon: Icon }) => {
          const isActive = href === "/" ? url === "/" : url.startsWith(href);
          return (
            <Link key={href} href={href}>
              <div className="flex flex-col items-center gap-0.5 px-3 py-1 cursor-pointer">
                <div className="relative">
                  <Icon
                    size={22}
                    className={isActive ? "text-purple-400" : "text-slate-500"}
                    strokeWidth={isActive ? 2.5 : 1.8}
                  />
                  {href === "/cart" && items.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                      {items.length}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[10px] font-medium ${isActive ? "text-purple-400" : "text-slate-500"}`}
                >
                  {label}
                </span>
                {isActive && (
                  <div className="w-1 h-1 rounded-full bg-purple-400 mt-0.5" />
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
