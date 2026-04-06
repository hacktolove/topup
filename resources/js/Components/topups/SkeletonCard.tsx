export default function SkeletonCard() {
  return (
    <div className="bg-[#1a1a2e] rounded-2xl overflow-hidden border border-white/5 animate-pulse">
      <div className="h-28 bg-white/5" />
      <div className="p-3 space-y-2">
        <div className="h-3 bg-white/10 rounded-full w-3/4" />
        <div className="h-3 bg-white/5 rounded-full w-1/2" />
        <div className="h-7 bg-white/10 rounded-xl mt-3" />
      </div>
    </div>
  );
}
