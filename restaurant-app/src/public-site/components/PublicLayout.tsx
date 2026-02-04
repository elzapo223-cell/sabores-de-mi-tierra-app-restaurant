import React from 'react';
import PublicHeader from './PublicHeader';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FDFCFB] text-slate-900 font-sans selection:bg-orange-100 selection:text-orange-900 overflow-x-hidden">
      <PublicHeader />
      <main className="pt-32 pb-20 px-6">
        {children}
      </main>
    </div>
  );
}
