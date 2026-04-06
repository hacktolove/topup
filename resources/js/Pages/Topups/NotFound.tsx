import { Link } from "@inertiajs/react";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0f0f1a]">
      <div className="w-full max-w-md mx-4 bg-[#1a1a2e] rounded-2xl border border-white/5 p-6">
        <div className="flex mb-4 gap-2">
          <AlertCircle className="h-8 w-8 text-red-400" />
          <h1 className="text-2xl font-bold text-white">404 Page Not Found</h1>
        </div>

        <p className="mt-4 text-sm text-slate-400">
          Did you forget to add page to router?
        </p>

        <Link href="/">
          <button className="mt-6 w-full py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 text-white text-sm font-semibold hover:from-purple-500 hover:to-pink-400 transition-all">
            Go to Topups Home
          </button>
        </Link>
      </div>
    </div>
  );
}
