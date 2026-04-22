import React, { useState } from 'react';
import { ArrowLeft, Volume2, Sun, Target, Globe, Monitor } from 'lucide-react';

export default function OptionsMenu({ onBack }: { onBack: () => void }) {
  const [graphics, setGraphics] = useState('High');

  const handleGraphicsChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setGraphics(val);
    if (val === 'Low') {
      document.body.classList.add('low-graphics');
    } else {
      document.body.classList.remove('low-graphics');
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8 relative flex justify-center">
      <button onClick={onBack} className="absolute top-6 left-6 p-3 bg-gray-800 hover:bg-gray-700 rounded-full transition shadow-lg">
        <ArrowLeft size={24} />
      </button>

      <div className="max-w-2xl w-full mt-16">
        <h2 className="text-5xl font-bold mb-12 text-center text-gray-300">Settings</h2>

        <div className="space-y-8 bg-gray-900/50 p-8 rounded-3xl border border-gray-800 shadow-xl">
          {/* Language */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <Globe className="text-blue-400" />
              <label className="text-xl font-semibold">Language</label>
            </div>
            <select className="bg-gray-800 border border-gray-700 p-3 rounded-lg text-lg outline-none focus:border-blue-500 w-full">
              <option value="en">English (Default)</option>
              <option value="ro">Română</option>
              <option value="ar">Arabă</option>
              <option value="zh">Chineză</option>
              <option value="ru">Rusă</option>
              <option value="pt">Portugheză</option>
            </select>
            <p className="text-sm text-gray-500 mt-1 italic">Cuvintele din joc rămân în Română.</p>
          </div>

          <hr className="border-gray-800" />

          {/* Sliders */}
          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <div className="flex justify-between">
                <span className="flex items-center gap-3 font-semibold"><Volume2 className="text-purple-400"/> Music Volume</span>
                <span className="text-gray-400">75%</span>
              </div>
              <input type="range" className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500" defaultValue="75" />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between">
                <span className="flex items-center gap-3 font-semibold"><Volume2 className="text-purple-400"/> SFX Volume</span>
                <span className="text-gray-400">80%</span>
              </div>
              <input type="range" className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500" defaultValue="80" />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between">
                <span className="flex items-center gap-3 font-semibold"><Sun className="text-yellow-400"/> Brightness</span>
                <span className="text-gray-400">100%</span>
              </div>
              <input type="range" className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-yellow-500" defaultValue="100" />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between">
                <span className="flex items-center gap-3 font-semibold"><Target className="text-red-400"/> Mouse Sensitivity</span>
                <span className="text-gray-400">50%</span>
              </div>
              <input type="range" className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-red-500" defaultValue="50" />
            </div>
          </div>

          <hr className="border-gray-800" />

          {/* Graphics */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <Monitor className="text-emerald-400" />
              <label className="text-xl font-semibold">Graphics</label>
            </div>
            <select
              value={graphics}
              onChange={handleGraphicsChange}
              className="bg-gray-800 border border-gray-700 p-3 rounded-lg text-lg outline-none focus:border-emerald-500 w-full"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

        </div>
      </div>
    </div>
  );
}
