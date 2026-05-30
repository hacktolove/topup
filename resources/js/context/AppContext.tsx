import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { router } from "@inertiajs/react";
import { Product, PackageOption } from "../types/product";
import { Locale, translations, TranslationKey } from "../i18n/translations";

const LOCALE_STORAGE_KEY = "topup_locale";

export type CartItem = {
  id: string;
  product: Product;
  selectedPackage: PackageOption;
  userInput?: { gameId?: string; serverId?: string; email?: string };
};

export type OrderStatus = "pending" | "completed" | "failed";

export type Order = {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  status: OrderStatus;
  deliveredCode?: string;
};

type AuthUser = {
  id?: number;
  name: string;
  email: string;
  language?: string;
};

type CartContextType = {
  items: CartItem[];
  addItem: (item: CartItem, options?: { onSuccess?: () => void }) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  total: number;
};

type WalletContextType = {
  balance: number;
  addFunds: (amount: number) => void;
  deduct: (amount: number) => void;
};

type OrdersContextType = {
  orders: Order[];
  addOrder: (order: Order) => void;
};

type LanguageContextType = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey) => string;
  isRTL: boolean;
};

type AuthContextType = {
  user: AuthUser;
};

type PurchaseContextType = {
  isPurchasing: boolean;
  runPurchase: (action: () => void | Promise<void>) => Promise<void>;
};

const CartContext = createContext<CartContextType | null>(null);
const WalletContext = createContext<WalletContextType | null>(null);
const OrdersContext = createContext<OrdersContextType | null>(null);
const LanguageContext = createContext<LanguageContextType | null>(null);
const AuthContext = createContext<AuthContextType | null>(null);
const PurchaseContext = createContext<PurchaseContextType | null>(null);

const mockOrders: Order[] = [
  {
    id: "ORD-2024-001",
    items: [],
    total: 9.99,
    date: "2024-12-15",
    status: "completed",
    deliveredCode: "PUBG-XXXX-1234-ABCD",
  },
  {
    id: "ORD-2024-002",
    items: [],
    total: 25.0,
    date: "2024-12-20",
    status: "completed",
    deliveredCode: "PS4-GIFT-5678-EFGH",
  },
  {
    id: "ORD-2024-003",
    items: [],
    total: 20.0,
    date: "2025-01-03",
    status: "pending",
  },
  {
    id: "ORD-2024-004",
    items: [],
    total: 4.99,
    date: "2025-01-10",
    status: "failed",
  },
  {
    id: "ORD-2024-005",
    items: [],
    total: 57.0,
    date: "2025-01-20",
    status: "completed",
    deliveredCode: "CGPT-PLUS-9012-IJKL",
  },
];

function readStoredLocale(fallback: Locale): Locale {
  if (typeof window === "undefined") return fallback;
  const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
  if (stored === "en" || stored === "ar") return stored;
  return fallback;
}

function applyDocumentLocale(locale: Locale) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
}

export function AppProvider({
  children,
  user: authUser,
  initialCart = [],
}: {
  children: React.ReactNode;
  user?: AuthUser | null;
  initialCart?: CartItem[];
}) {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCart);
  const [balance, setBalance] = useState(24.5);
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [isPurchasing, setIsPurchasing] = useState(false);

  const user: AuthUser = authUser ?? {
    name: "Demo User",
    email: "demo@topup.com",
  };

  const initialLocale = readStoredLocale(
    (user.language === "ar" ? "ar" : user.language === "en" ? "en" : "en") as Locale
  );

  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    applyDocumentLocale(locale);
  }, [locale]);

  useEffect(() => {
    setCartItems(initialCart);
  }, [initialCart]);

  const setLocale = useCallback(
    (next: Locale) => {
      setLocaleState(next);
      localStorage.setItem(LOCALE_STORAGE_KEY, next);
      applyDocumentLocale(next);

      if (authUser?.id) {
        router.patch(
          "/preferences/language",
          { language: next },
          { preserveScroll: true, preserveState: true }
        );
      }
    },
    [authUser?.id]
  );

  const addItem = useCallback(
    (item: CartItem, options?: { onSuccess?: () => void }) => {
      if (!authUser?.id) return;

      router.post(
        "/cart/items",
        {
          product_id: item.product.id,
          package_id: item.selectedPackage.id,
          package_label: item.selectedPackage.label,
          package_price: item.selectedPackage.price,
          user_input: item.userInput ?? null,
        },
        { preserveScroll: true, onSuccess: options?.onSuccess }
      );
    },
    [authUser?.id]
  );

  const removeItem = useCallback(
    (id: string) => {
      if (!authUser?.id) return;

      router.delete(`/cart/items/${id}`, { preserveScroll: true });
    },
    [authUser?.id]
  );

  const clearCart = useCallback(() => {
    if (!authUser?.id) return;

    router.delete("/cart/items", { preserveScroll: true });
  }, [authUser?.id]);

  const cartTotal = cartItems.reduce((sum, i) => sum + i.selectedPackage.price, 0);

  const addFunds = useCallback((amount: number) => setBalance((b) => b + amount), []);
  const deduct = useCallback((amount: number) => setBalance((b) => Math.max(0, b - amount)), []);

  const addOrder = useCallback((order: Order) => setOrders((prev) => [order, ...prev]), []);

  const runPurchase = useCallback(async (action: () => void | Promise<void>) => {
    setIsPurchasing(true);
    await new Promise((resolve) => setTimeout(resolve, 2200));
    await action();
    setIsPurchasing(false);
  }, []);

  const t = useCallback(
    (key: TranslationKey): string => translations[locale][key] as string,
    [locale]
  );

  const isRTL = locale === "ar";

  return (
    <AuthContext.Provider value={{ user }}>
      <LanguageContext.Provider value={{ locale, setLocale, t, isRTL }}>
        <PurchaseContext.Provider value={{ isPurchasing, runPurchase }}>
          <WalletContext.Provider value={{ balance, addFunds, deduct }}>
            <OrdersContext.Provider value={{ orders, addOrder }}>
              <CartContext.Provider
                value={{ items: cartItems, addItem, removeItem, clearCart, total: cartTotal }}
              >
                {children}
              </CartContext.Provider>
            </OrdersContext.Provider>
          </WalletContext.Provider>
        </PurchaseContext.Provider>
      </LanguageContext.Provider>
    </AuthContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within AppProvider");
  return ctx;
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error("useWallet must be used within AppProvider");
  return ctx;
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders must be used within AppProvider");
  return ctx;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within AppProvider");
  return ctx;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AppProvider");
  return ctx;
}

export function usePurchase() {
  const ctx = useContext(PurchaseContext);
  if (!ctx) throw new Error("usePurchase must be used within AppProvider");
  return ctx;
}
