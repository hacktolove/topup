import { useState } from "react";
import { Link } from "@inertiajs/react";
import { Menu, ShoppingCart } from "lucide-react";
import { useCart, useAuth, useLanguage } from "@/context/AppContext";
import { Avatar, AvatarFallback } from "@/Components/ui/avatar";
import AppDrawer from "./AppDrawer";

export default function TopAppBar() {
  const { items } = useCart();
  const { user } = useAuth();
  const { t } = useLanguage();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0f0f1a]/95 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center justify-between h-14 max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/5 text-slate-300 transition-colors"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
            <span className="text-lg font-bold text-white tracking-tight truncate">
              {t("appName")}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <Link href="/cart" className="relative w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors">
              <ShoppingCart size={20} className="text-slate-300" />
              {items.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-pink-500 text-white text-[9px] font-bold rounded-full min-w-[16px] h-4 flex items-center justify-center px-1">
                  {items.length}
                </span>
              )}
            </Link>
            <Link href="/account">
              <Avatar className="w-9 h-9 border border-purple-500/30">
                <AvatarFallback className="bg-gradient-to-br from-purple-600 to-pink-500 text-white text-xs font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
            </Link>
          </div>
        </div>
      </header>

      <AppDrawer open={drawerOpen} onOpenChange={setDrawerOpen} />
    </>
  );
}
