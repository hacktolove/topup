import { Link } from "@inertiajs/react";
import { ClipboardList, Wallet, Settings, LogOut, ChevronRight, Globe } from "lucide-react";
import { useAuth, useLanguage } from "@/context/AppContext";
import TopupsLayout from "@/Layouts/TopupsLayout";

function AccountPage() {
  const { user } = useAuth();
  const { t, locale, setLocale } = useLanguage();

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const menuItems = [
    { icon: ClipboardList, label: t("myOrders"), href: "/orders" },
    { icon: Wallet, label: t("myWallet"), href: "/wallet" },
    { icon: Settings, label: t("settings"), href: "#" },
  ];

  return (
    <div className="pb-24 md:pb-8 max-w-lg mx-auto px-4">
      <h1 className="text-xl font-bold text-white mt-5 mb-5">{t("myAccount")}</h1>

      {/* User card */}
      <div className="bg-[#1a1a2e] rounded-2xl border border-white/5 p-5 mb-5 flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center flex-shrink-0">
          <span className="text-white font-bold text-lg">{initials}</span>
        </div>
        <div>
          <p className="text-base font-bold text-white">
            {t("hi")}, {user.name.split(" ")[0]}
          </p>
          <p className="text-sm text-slate-400">{user.email}</p>
        </div>
      </div>

      {/* Menu */}
      <div className="bg-[#1a1a2e] rounded-2xl border border-white/5 overflow-hidden mb-4">
        {menuItems.map(({ icon: Icon, label, href }, i) => (
          <Link key={label} href={href}>
            <div
              className={`flex items-center gap-3 px-4 py-4 cursor-pointer hover:bg-white/3 transition-colors ${
                i < menuItems.length - 1 ? "border-b border-white/5" : ""
              }`}
            >
              <Icon size={18} className="text-slate-400" />
              <span className="flex-1 text-sm font-medium text-slate-200">{label}</span>
              <ChevronRight size={14} className="text-slate-600" />
            </div>
          </Link>
        ))}
      </div>

      {/* Language toggle */}
      <div className="bg-[#1a1a2e] rounded-2xl border border-white/5 overflow-hidden mb-4">
        <div className="flex items-center gap-3 px-4 py-4">
          <Globe size={18} className="text-slate-400" />
          <span className="flex-1 text-sm font-medium text-slate-200">{t("language")}</span>
          <div className="flex bg-black/30 rounded-xl p-0.5 gap-0.5">
            <button
              onClick={() => setLocale("en")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                locale === "en"
                  ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {t("english")}
            </button>
            <button
              onClick={() => setLocale("ar")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                locale === "ar"
                  ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {t("arabic")}
            </button>
          </div>
        </div>
      </div>

      {/* Logout */}
      <button className="w-full flex items-center gap-3 px-4 py-4 bg-[#1a1a2e] rounded-2xl border border-white/5 hover:border-red-500/20 transition-colors">
        <LogOut size={18} className="text-red-400" />
        <span className="text-sm font-medium text-red-400">{t("logout")}</span>
      </button>
    </div>
  );
}

export default function Account() {
  return (
    <TopupsLayout>
      <AccountPage />
    </TopupsLayout>
  );
}
