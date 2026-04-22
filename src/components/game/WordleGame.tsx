import React, { useState, useEffect } from 'react';
import Keyboard from './Keyboard';
import GameModal from '../GameModal';

// Mock simple Wordle Logic for demo purposes
export default function WordleGame({ mode, onBack }: { mode: string, onBack: () => void }) {
  const WORD = "TESTS"; // Mock target word
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [gameStatus, setGameStatus] = useState<'playing' | 'win' | 'lose'>('playing');

  // Prevent default mobile keyboard from popping up
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      e.preventDefault();
    };
    document.addEventListener('touchstart', handleTouchStart, { passive: false });
    return () => document.removeEventListener('touchstart', handleTouchStart);
  }, []);

  const handleKeyPress = (key: string) => {
    if (gameStatus !== 'playing') return;
    if (currentGuess.length < 5) setCurrentGuess(prev => prev + key);
  };

  const handleDelete = () => {
    if (gameStatus !== 'playing') return;
    setCurrentGuess(prev => prev.slice(0, -1));
  };

  const handleEnter = () => {
    if (gameStatus !== 'playing') return;
    if (currentGuess.length !== 5) return;

    const newGuesses = [...guesses, currentGuess];
    setGuesses(newGuesses);
    setCurrentGuess('');

    if (currentGuess === WORD) {
      setGameStatus('win');
    } else if (newGuesses.length >= 6) {
      setGameStatus('lose');
    }
  };

  // Build KeyStates
  const keyStates: Record<string, 'correct' | 'present' | 'absent' | 'idle'> = {};
  guesses.forEach(guess => {
    for (let i = 0; i < 5; i++) {
      const letter = guess[i];
      if (WORD[i] === letter) keyStates[letter] = 'correct';
      else if (WORD.includes(letter) && keyStates[letter] !== 'correct') keyStates[letter] = 'present';
      else if (!keyStates[letter]) keyStates[letter] = 'absent';
    }
  });

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col items-center pt-8 pb-4 relative">
       <button onClick={onBack} className="absolute top-4 left-4 text-white p-2">Back</button>
       <h2 className="text-2xl font-bold text-white mb-8">{mode}</h2>

       <div className="flex flex-col gap-2 mb-8">
         {Array.from({ length: 6 }).map((_, i) => {
           const guess = guesses[i] || (i === guesses.length ? currentGuess : '');
           return (
             <div key={i} className="flex gap-2">
               {Array.from({ length: 5 }).map((_, j) => {
                 const letter = guess[j] || '';
                 let bgClass = "bg-gray-800 border-gray-600";
                 if (guesses[i]) {
                   if (WORD[j] === letter) bgClass = "bg-green-600 border-green-600";
                   else if (WORD.includes(letter)) bgClass = "bg-yellow-500 border-yellow-500";
                   else bgClass = "bg-gray-900 border-gray-900";
                 }
                 return (
                   <div key={j} className={`w-14 h-14 border-2 flex items-center justify-center text-3xl font-bold text-white uppercase ${bgClass}`}>
                     {letter}
                   </div>
                 );
               })}
             </div>
           );
         })}
       </div>

       <Keyboard
         onKeyPress={handleKeyPress}
         onDelete={handleDelete}
         onEnter={handleEnter}
         keyStates={keyStates}
       />

       {gameStatus !== 'playing' && (
         <GameModal
           status={gameStatus}
           word={WORD}
           onContinue={() => {
             setGuesses([]);
             setCurrentGuess('');
             setGameStatus('playing');
           }}
           onBack={onBack}
         />
       )}
    </div>
  );
}
