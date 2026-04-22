import React from 'react';
import { Delete } from 'lucide-react';

interface KeyboardProps {
  onKeyPress: (key: string) => void;
  onDelete: () => void;
  onEnter: () => void;
  keyStates: Record<string, 'correct' | 'present' | 'absent' | 'idle'>;
}

export default function Keyboard({ onKeyPress, onDelete, onEnter, keyStates }: KeyboardProps) {
  const rows = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'DELETE']
  ];

  const getKeyClass = (key: string, state: string) => {
    let baseClass = "flex items-center justify-center font-bold rounded cursor-pointer select-none transition-colors ";
    baseClass += key === 'ENTER' || key === 'DELETE' ? "px-2 py-3 md:px-4 text-xs md:text-sm bg-gray-600 hover:bg-gray-500" : "w-8 md:w-10 h-12 bg-gray-700 hover:bg-gray-600";

    if (state === 'correct') return baseClass + " bg-green-600 hover:bg-green-500 text-white";
    if (state === 'present') return baseClass + " bg-yellow-500 hover:bg-yellow-400 text-white";
    if (state === 'absent') return baseClass + " bg-gray-800 text-gray-500";

    return baseClass + " text-white";
  };

  return (
    <div className="flex flex-col items-center gap-2 mt-8 w-full max-w-lg px-2" onPointerDown={(e) => e.preventDefault()}>
      {rows.map((row, i) => (
        <div key={i} className="flex justify-center gap-1.5 md:gap-2 w-full">
          {row.map(key => (
            <button
              key={key}
              onClick={() => {
                if (key === 'ENTER') onEnter();
                else if (key === 'DELETE') onDelete();
                else onKeyPress(key);
              }}
              className={getKeyClass(key, keyStates[key] || 'idle')}
            >
              {key === 'DELETE' ? <Delete size={20} /> : key}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
