import React from 'react';
import { AppProvider } from '@/context/AppContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { usePage } from '@inertiajs/react';
import BottomNav from '@/Components/topups/BottomNav';
import TopAppBar from '@/Components/topups/TopAppBar';
import PurchaseLoading from '@/Components/topups/PurchaseLoading';
import { usePurchase, type CartItem } from '@/context/AppContext';

const queryClient = new QueryClient();

function LayoutShell({ children }: { children: React.ReactNode }) {
  const { isPurchasing } = usePurchase();

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-[#f1f5f9]">
      <TopAppBar />
      <main className="max-w-4xl mx-auto pt-14 pb-20">
        {children}
      </main>
      <BottomNav />
      <PurchaseLoading visible={isPurchasing} />
    </div>
  );
}

export default function TopupsLayout({ children }: { children: React.ReactNode }) {
  const { auth, cart } = usePage().props as {
    auth?: { user?: { id: number; name: string; email: string; language?: string } | null };
    cart?: CartItem[];
  };

  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider user={auth?.user ?? null} initialCart={cart ?? []}>
        <LayoutShell>{children}</LayoutShell>
      </AppProvider>
    </QueryClientProvider>
  );
}
