import { useState } from "react";
import { TrendingUp, TrendingDown, Plus, Upload } from "lucide-react";
import { useWallet, useLanguage } from "@/context/AppContext";
import TopupsLayout from "@/Layouts/TopupsLayout";

const mockTransactions = [
  { id: 1, type: "credit" as const, label: "Funds Added", amount: 50, date: "2025-01-20" },
  { id: 2, type: "debit" as const, label: "PUBG Mobile — 660 UC", amount: -9.99, date: "2025-01-18" },
  { id: 3, type: "credit" as const, label: "Funds Added", amount: 20, date: "2025-01-15" },
  { id: 4, type: "debit" as const, label: "ChatGPT Plus — 1 Month", amount: -20, date: "2025-01-10" },
  { id: 5, type: "debit" as const, label: "PlayStation — $25 Gift Card", amount: -25, date: "2024-12-20" },
];

function WalletContent() {
  const { balance, addFunds } = useWallet();
  const { t } = useLanguage();
  const [showModal, setShowModal] = useState(false);
  const [amount, setAmount] = useState("");
  const [uploadName, setUploadName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    const num = parseFloat(amount);
    if (!isNaN(num) && num > 0) {
      addFunds(num);
      setSubmitted(true);
      setTimeout(() => {
        setShowModal(false);
        setSubmitted(false);
        setAmount("");
        setUploadName("");
      }, 1800);
    }
  };

  return (
    <div className="pb-24 md:pb-8 max-w-lg mx-auto px-4">
      <h1 className="text-xl font-bold text-white mt-5 mb-4">{t("myWallet")}</h1>

      {/* Balance card */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-purple-600 via-violet-700 to-pink-600 p-6 mb-5">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.5),transparent_50%)]" />
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 -translate-y-8 translate-x-8" />
        <p className="text-sm text-white/70 font-medium relative z-10">{t("balance")}</p>
        <p className="text-4xl font-black text-white mt-1 relative z-10">
          ${balance.toFixed(2)}
        </p>
        <button
          onClick={() => setShowModal(true)}
          className="mt-4 flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors relative z-10"
        >
          <Plus size={14} /> {t("addFunds")}
        </button>
      </div>

      {/* Transaction history */}
      <h2 className="text-sm font-semibold text-slate-400 mb-3">{t("transactionHistory")}</h2>
      <div className="space-y-2">
        {mockTransactions.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center gap-3 bg-[#1a1a2e] rounded-2xl p-3.5 border border-white/5"
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                tx.type === "credit" ? "bg-green-500/10" : "bg-red-500/10"
              }`}
            >
              {tx.type === "credit" ? (
                <TrendingUp size={18} className="text-green-400" />
              ) : (
                <TrendingDown size={18} className="text-red-400" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{tx.label}</p>
              <p className="text-xs text-slate-500">{tx.date}</p>
            </div>
            <span
              className={`text-sm font-bold ${
                tx.type === "credit" ? "text-green-400" : "text-red-400"
              }`}
            >
              {tx.type === "credit" ? "+" : ""}
              ${Math.abs(tx.amount).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      {/* Add Funds Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm px-4 pb-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="w-full max-w-md bg-[#1a1a2e] rounded-3xl border border-white/10 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
              <h3 className="font-bold text-white">{t("addFunds")}</h3>
              <button
                onClick={() => setShowModal(false)}
                className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center"
              >
                <X size={14} className="text-slate-400" />
              </button>
            </div>
            <div className="px-5 py-5 space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-2">
                  {t("amount")}
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">
                    $
                  </span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-black/20 border border-white/10 rounded-xl pl-8 pr-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500/60"
                  />
                  <div className="flex gap-2 mt-2">
                    {[10, 25, 50, 100].map((v) => (
                      <button
                        key={v}
                        onClick={() => setAmount(String(v))}
                        className="flex-1 py-1.5 rounded-xl border border-white/10 text-xs text-slate-300 hover:border-purple-500/40 hover:text-white transition-colors"
                      >
                        ${v}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-400 mb-2">{t("bankDetails")}</p>
                <div className="bg-black/20 border border-white/5 rounded-xl p-3 text-xs text-slate-400 space-y-1">
                  <p>Bank: National Bank</p>
                  <p>Account: 1234-5678-9012</p>
                  <p>Name: TopUp Zone LLC</p>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-2">
                  {t("uploadReceipt")}
                </label>
                <label className="flex items-center gap-2 cursor-pointer bg-black/20 border border-dashed border-white/10 hover:border-purple-500/40 rounded-xl p-3 transition-colors">
                  <Upload size={16} className="text-slate-400" />
                  <span className="text-xs text-slate-400">
                    {uploadName || "Click to upload receipt"}
                  </span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => setUploadName(e.target.files?.[0]?.name || "")}
                  />
                </label>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold hover:from-purple-500 hover:to-pink-400 transition-all"
              >
                {t("submit")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Wallet() {
  return (
    <TopupsLayout>
      <WalletContent />
    </TopupsLayout>
  );
}
