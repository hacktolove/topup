import { Package } from "lucide-react";

interface EmptyStateProps {
  message?: string;
}

export default function EmptyState({ message }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <Package size={64} className="text-slate-600 mb-4" />
      <p className="text-slate-400 text-center text-sm">
        {message || "No products found"}
      </p>
    </div>
  );
}
