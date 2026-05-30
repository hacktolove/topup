import { useState } from "react";
import { X, ClipboardList, Copy } from "lucide-react";
import { useOrders, useLanguage } from "@/context/AppContext";
import { Order } from "@/context/AppContext";
import TopupsLayout from "@/Layouts/TopupsLayout";

const statusConfig = {
  completed: { label: "completed" as const, color: "bg-green-500/15 text-green-400 border-green-500/20" },
  pending: { label: "pending" as const, color: "bg-yellow-500/15 text-yellow-400 border-yellow-500/20" },
  failed: { label: "failed" as const, color: "bg-red-500/15 text-red-400 border-red-500/20" },
};

const mockOrderMeta: Record<string, { product: string; package: string }> = {
  "ORD-2024-001": { product: "PUBG Mobile", package: "660 UC" },
  "ORD-2024-002": { product: "PlayStation", package: "$25 Gift Card" },
  "ORD-2024-003": { product: "ChatGPT Plus", package: "1 Month" },
  "ORD-2024-004": { product: "Free Fire", package: "100 Diamonds" },
  "ORD-2024-005": { product: "ChatGPT Plus", package: "3 Months" },
};

function OrdersPage() {
  const { orders } = useOrders();
  const { t } = useLanguage();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="pb-24 md:pb-8 max-w-lg mx-auto px-4">
      <h1 className="text-xl font-bold text-white mt-5 mb-4">{t("myOrders")}</h1>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <ClipboardList size={40} className="text-slate-700 mb-3" />
          <p className="text-slate-400 font-medium">{t("noOrders")}</p>
          <p className="text-slate-600 text-sm mt-1">{t("noOrdersSub")}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => {
            const meta = mockOrderMeta[order.id];
            const cfg = statusConfig[order.status];
            return (
              <div
                key={order.id}
                className="bg-[#1a1a2e] rounded-2xl border border-white/5 p-4 cursor-pointer hover:border-white/10 transition-colors"
                onClick={() => setSelectedOrder(order)}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white">
                      {meta?.product || order.items[0]?.product.name || "Order"}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {meta?.package || order.items[0]?.selectedPackage.label || "—"}
                    </p>
                    <p className="text-xs text-slate-600 mt-1 font-mono">{order.id}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-semibold border ${cfg.color}`}
                    >
                      {t(cfg.label)}
                    </span>
                    <p className="text-xs font-bold text-purple-400 mt-1.5">
                      ${order.total.toFixed(2)}
                    </p>
                    <p className="text-[10px] text-slate-600 mt-0.5">{order.date}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Detail Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm px-4 pb-4"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="w-full max-w-md bg-[#1a1a2e] rounded-3xl border border-white/10 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
              <h3 className="font-bold text-white">{t("orderDetails")}</h3>
              <button
                onClick={() => setSelectedOrder(null)}
                className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center"
              >
                <X size={14} className="text-slate-400" />
              </button>
            </div>
            <div className="px-5 py-4 space-y-3">
              <Row label={t("orderNumber")} value={selectedOrder.id} mono />
              <Row
                label={t("product")}
                value={
                  mockOrderMeta[selectedOrder.id]?.product ||
                  selectedOrder.items[0]?.product.name ||
                  "—"
                }
              />
              <Row
                label={t("package")}
                value={
                  mockOrderMeta[selectedOrder.id]?.package ||
                  selectedOrder.items[0]?.selectedPackage.label ||
                  "—"
                }
              />
              <Row label={t("price")} value={`$${selectedOrder.total.toFixed(2)}`} />
              <Row label={t("date")} value={selectedOrder.date} />
              <Row
                label={t("status")}
                value={t(statusConfig[selectedOrder.status].label)}
                badge={statusConfig[selectedOrder.status].color}
              />
              {selectedOrder.deliveredCode && (
                <div className="mt-3">
                  <p className="text-xs text-slate-400 mb-2">{t("deliveredCode")}</p>
                  <div className="flex items-center gap-2 bg-black/30 rounded-xl px-3 py-2.5 border border-white/5">
                    <code className="flex-1 text-sm font-mono text-green-400">
                      {selectedOrder.deliveredCode}
                    </code>
                    <button
                      onClick={() => handleCopy(selectedOrder.deliveredCode!)}
                      className="text-slate-500 hover:text-white transition-colors"
                    >
                      <Copy size={14} />
                    </button>
                  </div>
                  {copied && (
                    <p className="text-xs text-green-400 mt-1">Copied!</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Row({
  label,
  value,
  mono,
  badge,
}: {
  label: string;
  value: string;
  mono?: boolean;
  badge?: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-slate-500">{label}</span>
      {badge ? (
        <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border ${badge}`}>
          {value}
        </span>
      ) : (
        <span className={`text-sm ${mono ? "font-mono text-slate-300" : "text-white font-medium"}`}>
          {value}
        </span>
      )}
    </div>
  );
}

export default function Orders() {
  return (
    <TopupsLayout>
      <OrdersPage />
    </TopupsLayout>
  );
}
