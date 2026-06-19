import React from 'react';
import { ExhibitStage } from '@/components/ExhibitStage';
import { ExhibitCard } from '@/components/ExhibitCard';
import { ExhibitList } from '@/components/ExhibitList';
import { Scroll, Sparkles } from 'lucide-react';

export const ExhibitTourPage: React.FC = () => {
  return (
    <div
      className="min-h-screen w-full flex flex-col"
      style={{
        background: `
          radial-gradient(ellipse at 20% 0%, rgba(201, 169, 97, 0.12) 0%, transparent 50%),
          radial-gradient(ellipse at 80% 100%, rgba(139, 69, 19, 0.08) 0%, transparent 50%),
          linear-gradient(180deg, #faf6ed 0%, #f0e6d2 100%)
        `,
      }}
    >
      <header className="pt-8 pb-4 px-8 text-center relative">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(139, 105, 20, 0.4) 50%, transparent 100%)',
            }}
          />
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-px"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(139, 105, 20, 0.3) 50%, transparent 100%)',
            }}
          />
        </div>

        <div className="inline-flex items-center gap-3 mb-2">
          <Sparkles className="text-amber-600/60" size={20} />
          <span className="text-amber-700/60 text-sm tracking-widest uppercase">
            线上陈列室
          </span>
          <Sparkles className="text-amber-600/60" size={20} />
        </div>

        <h1
          className="text-4xl font-bold text-amber-950 mb-2 tracking-wide"
          style={{ fontFamily: 'serif' }}
        >
          县农具陈列室
        </h1>
        <p className="text-amber-800/60 text-sm">
          传统农耕文化 · 老物件的故事
        </p>

        <div className="flex items-center justify-center gap-2 mt-4">
          <div className="w-16 h-px bg-amber-800/20" />
          <Scroll size={16} className="text-amber-700/40" />
          <div className="w-16 h-px bg-amber-800/20" />
        </div>
      </header>

      <main className="flex-1 flex items-stretch px-8 pb-8 gap-6">
        <div className="flex-1 relative">
          <ExhibitStage />
          <ExhibitCard />
        </div>

        <div className="py-4">
          <div className="h-full w-px bg-amber-900/10" />
        </div>

        <div className="py-4">
          <ExhibitList />
        </div>
      </main>

      <footer className="pb-6 text-center">
        <p className="text-amber-800/40 text-xs">
          © 2024 县农具陈列室 · 传承农耕文化 · 留住乡村记忆
        </p>
      </footer>
    </div>
  );
};
