import React, { useState } from 'react';
import { ArrowLeft, User, Globe2, PlusCircle, Key, Search } from 'lucide-react';
import MultiplayerGame from './multiplayer/MultiplayerGame';

export default function MultiplayerMenu({ onBack }: { onBack: () => void }) {
  const [showWorldList, setShowWorldList] = useState(false);
  const [activeGame, setActiveGame] = useState<{ code: string, isHost: boolean } | null>(null);
  const [joinCode, setJoinCode] = useState('');

  const handleCreate = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setActiveGame({ code, isHost: true });
  };

  const handleJoin = (code: string) => {
    if (!code) return;
    setActiveGame({ code: code.toUpperCase(), isHost: false });
  };

  if (activeGame) {
    return (
      <MultiplayerGame
        partyCode={activeGame.code}
        isHost={activeGame.isHost}
        onLeave={() => setActiveGame(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg text-white p-8 relative flex flex-col items-center justify-center font-main">
      {/* Top Left Profile */}
      <div className="absolute top-6 left-6 flex items-center gap-4">
        <button onClick={onBack} className="p-[10px] bg-transparent hover:bg-white/10 rounded-full transition shadow-lg cursor-pointer">
          <ArrowLeft size={24} />
        </button>
        <div className="flex items-center gap-3 bg-brand-glass border border-brand-glass-border px-[15px] py-[10px] rounded-[30px] cursor-pointer hover:bg-brand-purple/20 transition">
          <div className="w-[30px] h-[30px] bg-[#333] rounded-full flex items-center justify-center overflow-hidden border border-brand-purple">
            <User size={16} className="text-white" />
          </div>
          <span className="font-bold">Player Name</span>
        </div>
      </div>

      <div className="bg-modal-bg border-2 border-modal-border p-[40px] rounded-[20px] w-full max-w-[600px] shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col items-center z-10">
        <h2 className="text-[32px] font-accent text-shop-gold mb-[30px] border-b-2 border-shop-border pb-2 flex items-center gap-3">
          <Globe2 size={32} className="animate-spin-slow" /> Multiplayer
        </h2>

        <div className="flex flex-col gap-[15px] w-full">
          <button
            onClick={() => setShowWorldList(true)}
            className="flex items-center gap-[15px] bg-brand-glass border border-brand-glass-border p-[16px] rounded-[12px] hover:bg-brand-blue transition-all group cursor-pointer"
          >
            <div className="p-3 bg-brand-blue rounded-lg group-hover:scale-110 transition shadow-lg"><Globe2 size={24} /></div>
            <div className="text-left flex-1">
              <span className="text-[18px] font-bold uppercase block">World Party Search</span>
              <span className="text-[12px] text-[#888]">Play with randoms</span>
            </div>
            <Search size={20} className="opacity-50" />
          </button>

          <div className="bg-[#2b2d42] border border-[#3d405b] p-[20px] rounded-[12px] shadow-lg flex flex-col gap-[15px]">
            <div className="flex items-center gap-3 mb-2 border-b border-[#3d405b] pb-2">
              <PlusCircle className="text-brand-green" size={24}/>
              <span className="text-xl font-bold uppercase text-white">Create Party</span>
            </div>
            <div className="flex gap-[10px]">
              <label className="flex items-center gap-2 cursor-pointer bg-[#1a1a1a] px-[15px] py-[10px] rounded-[8px] flex-1 border border-[#333] hover:border-brand-green transition">
                <input type="radio" name="partyType" defaultChecked className="accent-brand-green w-4 h-4"/>
                <span className="font-bold text-sm uppercase">Public</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer bg-[#1a1a1a] px-[15px] py-[10px] rounded-[8px] flex-1 border border-[#333] hover:border-brand-green transition">
                <input type="radio" name="partyType" className="accent-brand-green w-4 h-4"/>
                <span className="font-bold text-sm uppercase">Private</span>
              </label>
            </div>
            <button onClick={handleCreate} className="w-full bg-brand-green hover:bg-opacity-80 text-white font-bold py-[12px] justify-center rounded-[8px] transition uppercase cursor-pointer">
              Create
            </button>
          </div>

          <div className="bg-[#2b2d42] border border-[#3d405b] p-[20px] rounded-[12px] shadow-lg flex flex-col gap-[15px]">
             <div className="flex items-center gap-3 mb-2 border-b border-[#3d405b] pb-2">
              <Key className="text-shop-gold" size={24}/>
              <span className="text-xl font-bold uppercase text-white">Join a Party</span>
              <span className="text-xs text-[#888] ml-auto">(Private)</span>
            </div>
            <input
              type="text"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value)}
              placeholder="Enter party code..."
              className="w-full bg-[#1a1a1a] border border-[#333] p-[12px] rounded-[8px] text-lg font-mono text-center outline-none focus:border-brand-purple transition-colors text-white uppercase"
            />
            <button onClick={() => handleJoin(joinCode)} className="w-full bg-brand-purple hover:bg-brand-purple-light text-white font-bold py-[12px] justify-center rounded-[8px] transition uppercase shadow-lg cursor-pointer">
              Join Game
            </button>
          </div>
        </div>
      </div>

      {showWorldList && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="overlay absolute inset-0" onClick={() => setShowWorldList(false)}></div>
          <div className="bg-modal-bg border-2 border-modal-border text-white p-[30px] rounded-[20px] shadow-[0_0_50px_rgba(0,0,0,0.8)] relative z-10 w-full max-w-[600px] flex flex-col max-h-[80vh]">
            <h3 className="text-2xl font-bold mb-[20px] flex items-center gap-3 border-b border-[#333] pb-4 text-brand-blue">
              <Globe2/> Live Parties
              <span className="ml-auto text-sm bg-blue-900/50 px-3 py-1 border border-blue-800 rounded-[10px] text-blue-200">
                4 Online
              </span>
            </h3>

            <div className="flex-1 overflow-y-auto pr-2 flex flex-col gap-[10px]">
              {[
                { name: "John's Lobby", players: "3/4" },
                { name: "Speedrun 100", players: "1/4", bot: true },
                { name: "Chill Game", players: "2/4" },
                { name: "Pro Lobby only", players: "3/4", bot: true },
              ].map((p, i) => (
                <div key={i} className="flex justify-between items-center bg-shop-item p-[15px] rounded-[10px] border border-shop-item-border hover:border-brand-blue transition">
                  <div>
                    <span className="font-bold text-lg">{p.name} {p.bot && <span className="ml-2 text-[10px] bg-red-900/80 px-2 py-0.5 rounded text-red-100 border border-red-700 shadow-sm align-middle">BOT</span>}</span>
                    <div className="text-xs text-[#888] mt-1">Status: <span className="text-brand-green">In Lobby</span></div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-white font-mono text-sm bg-[#111] px-3 py-1 rounded-full border border-[#333]">{p.players}</span>
                    <button onClick={() => handleJoin(`LOBBY-${i}`)} className="bg-brand-blue hover:bg-blue-500 px-[20px] py-[8px] rounded-[8px] font-bold cursor-pointer transition">Join</button>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => setShowWorldList(false)} className="mt-[20px] w-full py-[12px] bg-transparent border border-[#444] text-[#888] hover:bg-[#222] hover:text-white rounded-[8px] font-bold transition cursor-pointer">
              CLOSE LIST
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
