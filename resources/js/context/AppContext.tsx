import React, { createContext, useContext, useState, useCallback } from "react";
import { Product, PackageOption } from "../types/product";
import { Locale, translations, TranslationKey } from "../i18n/translations";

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

type CartContextType = {
  items: CartItem[];
  addItem: (item: CartItem) => void;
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
  user: { name: string; email: string };
};

const CartContext = createContext<CartContextType | null>(null);
const WalletContext = createContext<WalletContextType | null>(null);
const OrdersContext = createContext<OrdersContextType | null>(null);
const LanguageContext = createContext<LanguageContextType | null>(null);
const AuthContext = createContext<AuthContextType | null>(null);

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

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [balance, setBalance] = useState(24.5);
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [locale, setLocale] = useState<Locale>("en");

  const addItem = useCallback((item: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) return prev;
      return [...prev, item];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const cartTotal = cartItems.reduce((sum, i) => sum + i.selectedPackage.price, 0);

  const addFunds = useCallback((amount: number) => setBalance((b) => b + amount), []);
  const deduct = useCallback((amount: number) => setBalance((b) => Math.max(0, b - amount)), []);

  const addOrder = useCallback((order: Order) => setOrders((prev) => [order, ...prev]), []);

  const t = useCallback(
    (key: TranslationKey): string => translations[locale][key] as string,
    [locale]
  );

  const isRTL = locale === "ar";

  return (
    <AuthContext.Provider value={{ user: { name: "Ahmed Hassan", email: "ahmed@example.com" } }}>
      <LanguageContext.Provider value={{ locale, setLocale, t, isRTL }}>
        <WalletContext.Provider value={{ balance, addFunds, deduct }}>
          <OrdersContext.Provider value={{ orders, addOrder }}>
            <CartContext.Provider
              value={{ items: cartItems, addItem, removeItem, clearCart, total: cartTotal }}
            >
              {children}
            </CartContext.Provider>
          </OrdersContext.Provider>
        </WalletContext.Provider>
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
