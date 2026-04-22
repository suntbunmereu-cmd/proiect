import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useGameState } from '../context/GameStateContext';
import { Coins, Heart, ArrowLeft, RefreshCw } from 'lucide-react';

interface GameModalProps {
  status: 'win' | 'lose';
  word: string;
  onContinue: () => void;
  onBack: () => void;
}

export default function GameModal({ status, word, onContinue, onBack }: GameModalProps) {
  const { addCoins } = useGameState();

  useEffect(() => {
    if (status === 'win') {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      addCoins(5);
    }
  }, [status, addCoins]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-modal-bg border-2 border-modal-border p-8 rounded-2xl w-full max-w-md text-center shadow-2xl animate-in zoom-in duration-300">
        <h2 className={`text-4xl font-black mb-4 ${status === 'win' ? 'text-green-500' : 'text-red-500'}`}>
          {status === 'win' ? 'Good job!' : 'Game Over'}
        </h2>

        <p className="text-xl mb-6 text-white/80">
          The word was: <strong className="text-white uppercase tracking-wider">{word}</strong>
        </p>

        {status === 'win' && (
          <div className="flex items-center justify-center gap-2 text-2xl font-bold text-yellow-400 mb-8">
            <Coins size={28} /> +5 Coins
          </div>
        )}

        <div className="flex flex-col gap-3">
          <button
            onClick={onContinue}
            className="w-full py-4 rounded-xl font-bold uppercase flex items-center justify-center gap-2 transition cursor-pointer bg-brand-purple hover:bg-brand-purple-light"
          >
            <RefreshCw size={20} /> Continue
          </button>

          <button
            onClick={onBack}
            className="w-full py-4 rounded-xl font-bold uppercase flex items-center justify-center gap-2 transition cursor-pointer bg-brand-gray hover:bg-gray-600"
          >
            <ArrowLeft size={20} /> Back
          </button>

          <button
            onClick={() => window.open('https://ko-fi.com/daq4viq', '_blank')}
            className="w-full py-4 rounded-xl font-bold uppercase flex items-center justify-center gap-2 transition cursor-pointer bg-pink-600 hover:bg-pink-500 mt-2"
          >
            <Heart size={20} /> Support Dev
          </button>
        </div>
      </div>
    </div>
  );
}
