import React, { useState } from 'react';
import { ArrowLeft, PlayCircle, Layers, Trophy, Book, Clock } from 'lucide-react';
import WordleGame from './game/WordleGame';

export default function PlayMenu({ onBack }: { onBack: () => void }) {
  const [categoryView, setCategoryView] = useState(false);
  const [activeGame, setActiveGame] = useState<string | null>(null);

  if (activeGame) {
    return <WordleGame mode={activeGame} onBack={() => setActiveGame(null)} />;
  }

  if (categoryView) {
    return (
      <div className="min-h-screen bg-brand-bg p-8 text-white relative">
        <button onClick={() => setCategoryView(false)} className="absolute top-6 left-6 p-2 bg-transparent hover:bg-white/10 rounded-full transition text-white">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-3xl font-bold text-center mb-12 pt-8">Choose Mode</h2>

        <div className="max-w-[600px] mx-auto grid grid-cols-1 gap-[10px]">
          <div className="bg-[#444] border hover:border-brand-purple p-[12px] rounded-[8px] cursor-pointer text-center font-bold">
            1 - 100 (Easy)
          </div>
          <div className="bg-[#444] border hover:border-brand-purple p-[12px] rounded-[8px] cursor-pointer text-center font-bold">
            100 - 300 (Normal / Hard)
          </div>
          <div className="bg-[#444] border hover:border-brand-purple p-[12px] rounded-[8px] cursor-pointer text-center font-bold">
            300 - 700 (Hard / Very Hard)
          </div>
          <div className="bg-[#444] border hover:border-brand-purple p-[12px] rounded-[8px] cursor-pointer text-center font-bold">
            700 - 1000 (Extreme / Impossible)
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col items-center justify-center text-white relative">
      <button onClick={onBack} className="absolute top-6 left-6 p-3 bg-transparent hover:bg-white/10 rounded-full transition">
        <ArrowLeft size={24} />
      </button>

      <div className="bg-modal-bg border-2 border-modal-border p-[40px] rounded-[20px] w-full max-w-[600px] shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col items-center">
        <h2 className="text-3xl font-bold mb-[20px]">Choose Mode</h2>

        <div className="flex flex-col gap-[10px] w-full">
          <button onClick={() => setActiveGame('Basic Mode')} className="flex items-center justify-center p-[16px] rounded-[8px] font-bold uppercase transition bg-brand-purple hover:bg-brand-purple-light border-none cursor-pointer">
            Basic
          </button>

          <button onClick={() => setCategoryView(true)} className="flex items-center justify-center p-[16px] rounded-[8px] font-bold uppercase transition bg-[#444] hover:bg-[#555] border-none cursor-pointer">
            Levels (1-1000)
          </button>

          <button className="flex items-center justify-center p-[16px] rounded-[8px] font-bold uppercase transition bg-[#d4af37] hover:bg-yellow-500 text-black border-none cursor-pointer">
            Top Leaderboard
          </button>

          <button onClick={() => setActiveGame('English Wordl')} className="flex items-center justify-center p-[16px] rounded-[8px] font-bold uppercase transition bg-brand-blue hover:bg-blue-500 border-none cursor-pointer">
            English Wordl
          </button>

          <button onClick={() => setActiveGame('Timer Mode')} className="flex items-center justify-center p-[16px] rounded-[8px] font-bold uppercase transition bg-brand-red hover:bg-red-500 border-none cursor-pointer">
            Timer Mode
          </button>
        </div>
      </div>
    </div>
  );
}
