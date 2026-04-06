import React from 'react';
import { AppProvider } from '@/context/AppContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { usePage } from '@inertiajs/react';
import BottomNav from '@/Components/topups/BottomNav';

const queryClient = new QueryClient();

export default function TopupsLayout({ children }: { children: React.ReactNode }) {
  const { auth } = usePage().props as any;
  
  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <div className="min-h-screen bg-[#0f0f1a] text-[#f1f5f9]">
          <main className="max-w-4xl mx-auto pb-20">
            {children}
          </main>
          <BottomNav />
        </div>
      </AppProvider>
    </QueryClientProvider>
  );
}
