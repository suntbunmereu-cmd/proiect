import React, { useState, useEffect } from 'react';
import { Settings, Play, ShoppingCart, Users, Info, LogIn } from 'lucide-react';

export default function MainMenu({
  onNavigate,
  onRequireAuth,
  user
}: {
  onNavigate: (screen: string) => void,
  onRequireAuth: (next: string) => void,
  user: any
}) {
  // Inactivity feature
  useEffect(() => {
    if (user) return; // Don't show auth if already signed in

    let timer = setTimeout(() => {
      onRequireAuth('main');
    }, 5000);

    const resetTimer = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        onRequireAuth('main');
      }, 5000);
    };

    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('keydown', resetTimer);
    window.addEventListener('click', resetTimer);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('keydown', resetTimer);
      window.removeEventListener('click', resetTimer);
    };
  }, [onRequireAuth, user]);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-sky-400 via-sky-200 to-green-600 overflow-hidden flex flex-col items-center justify-center font-main">
      {/* Realistic Animated Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Sky Elements - Clouds */}
        <div className="absolute top-10 left-10 w-32 h-10 bg-white/40 rounded-full blur-xl mix-blend-overlay animate-[float_20s_ease-in-out_infinite]"></div>
        <div className="absolute top-24 right-20 w-48 h-14 bg-white/40 rounded-full blur-xl mix-blend-overlay animate-[float_25s_ease-in-out_infinite_reverse]"></div>

        {/* Sun */}
        <div className="absolute top-12 right-1/4 w-24 h-24 bg-yellow-200 rounded-full blur-2xl opacity-70"></div>

        {/* Realistic Field/Ground */}
        <div className="absolute bottom-0 left-0 right-0 h-[45%] bg-gradient-to-b from-green-600 via-green-700 to-green-900 shadow-[0_-20px_50px_rgba(0,0,0,0.3)]">
           {/* Grass texture overlay */}
           <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAiLz4KPHBhdGggZD0iTTAgMEwyIDJNMCAyTDIgMCIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjAuNSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')]"></div>
        </div>

        {/* Realistic Tree */}
        <div className="absolute bottom-[20%] right-[10%] md:right-[20%] w-[300px] h-[400px] pointer-events-none origin-bottom animate-[sway_8s_ease-in-out_infinite]">
          {/* Trunk */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-48 bg-gradient-to-r from-amber-900 via-amber-800 to-amber-950 rounded-lg shadow-2xl">
             {/* Bark texture */}
             <div className="absolute inset-0 opacity-30 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyIiBoZWlnaHQ9IjEwIj4KPHJlY3Qgd2lkdGg9IjIiIGhlaWdodD0iMTAiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMCIvPgo8cGF0aCBkPSJNMCAwTDAgMTAiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIwLjUiIHN0cm9rZS1vcGFjaXR5PSIwLjMiLz4KPC9zdmc+')]"></div>
          </div>
          {/* Leaves/Canopy */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[250px] h-[250px] bg-gradient-to-br from-green-500 via-green-700 to-green-900 rounded-full blur-[2px] shadow-[0_10px_30px_rgba(0,0,0,0.5)]"></div>
          <div className="absolute top-10 left-1/4 -translate-x-1/2 w-[180px] h-[180px] bg-gradient-to-bl from-green-400 via-green-600 to-green-800 rounded-full blur-[2px] shadow-lg"></div>
          <div className="absolute top-16 right-1/4 translate-x-1/4 w-[200px] h-[200px] bg-gradient-to-tr from-green-500 via-green-700 to-green-900 rounded-full blur-[2px] shadow-lg"></div>
        </div>
      </div>

      {/* Wind effect: Falling Leaves / Letters */}
      {Array.from({ length: 40 }).map((_, i) => (
        <div
          key={i}
          className="falling-element text-green-200/40 font-mono font-bold drop-shadow-md z-0 pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${Math.random() * 4 + 4}s`,
            animationDelay: `${Math.random() * 5}s`,
            fontSize: `${Math.random() * 15 + 10}px`,
            transform: `rotate(${Math.random() * 360}deg)`
          }}
        >
          {Math.random() > 0.5 ? '🍃' : String.fromCharCode(65 + Math.floor(Math.random() * 26))}
        </div>
      ))}

      {/* Top UI */}
      <div className="absolute top-[20px] left-[20px] z-20">
        {!user ? (
          <button
            onClick={() => onRequireAuth('main')}
            className="flex items-center gap-2 px-[20px] py-[10px] bg-brand-purple rounded-[30px] text-white font-bold transition shadow-lg cursor-pointer"
          >
            <LogIn size={18} /> Sign In / Up
          </button>
        ) : (
          <div
            onClick={() => onNavigate('profile')}
            className="flex items-center gap-3 px-[20px] py-[10px] bg-modal-bg/80 rounded-[30px] border border-modal-border cursor-pointer hover:bg-modal-bg transition"
          >
            <img src={user.photoURL || 'https://via.placeholder.com/32'} alt="Profile" className="w-[40px] h-[40px] rounded-full border-2 border-brand-purple" />
            <span className="font-bold text-white">{user.displayName || 'Player'}</span>
          </div>
        )}
      </div>

      {/* Title */}
      <h1 className="text-6xl font-accent italic text-white z-10 mb-12 drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]">ElstWoer</h1>

      {/* Main Buttons */}
      <div className="z-10 flex flex-col gap-[15px]">
        <button
          onClick={() => onNavigate('play')}
          className="btn-play w-[280px] p-[16px] bg-brand-glass border border-brand-glass-border rounded-[12px] text-[18px] font-bold uppercase text-white flex justify-center items-center gap-[10px] transition cursor-pointer"
        >
          <Play size={20} /> PLAY
        </button>

        <button
          onClick={() => onRequireAuth('shop')}
          className="btn-shop w-[280px] p-[16px] bg-brand-glass border border-brand-glass-border rounded-[12px] text-[18px] font-bold uppercase text-white flex justify-center items-center gap-[10px] transition cursor-pointer"
        >
          <ShoppingCart size={20} /> SHOP
        </button>

        <button
          onClick={() => onNavigate('options')}
          className="btn-options w-[280px] p-[16px] bg-brand-glass border border-brand-glass-border rounded-[12px] text-[18px] font-bold uppercase text-white flex justify-center items-center gap-[10px] transition cursor-pointer"
        >
          OPTIONS <Settings className="btn-options-icon" size={18} />
        </button>

        <button
          onClick={() => onRequireAuth('multiplayer')}
          className="btn-multi w-[280px] p-[16px] border border-brand-glass-border rounded-[12px] text-[18px] font-bold uppercase text-white flex justify-center items-center gap-[10px] transition cursor-pointer"
        >
          <span className="btn-multi-icon-left drop-shadow-md">⚔️</span>
          MULTIPLAYER
          <span className="btn-multi-icon-right drop-shadow-md">🥷</span>
        </button>

        <button
          onClick={() => onNavigate('about')}
          className="btn-about w-[280px] p-[16px] bg-brand-glass border border-brand-glass-border rounded-[12px] text-[18px] font-bold uppercase text-white flex justify-center items-center gap-[10px] transition cursor-pointer"
        >
          <Info size={20} /> <span className="about-text">ABOUT</span>
        </button>
      </div>
    </div>
  );
}
