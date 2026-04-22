import React, { useState } from 'react';
import { ArrowLeft, User, Trophy, Activity, Camera, Settings as SettingsIcon } from 'lucide-react';
import { auth } from '../../firebase';

export default function ProfilePage({ onBack, user }: { onBack: () => void, user: any }) {
  const [activeTab, setActiveTab] = useState<'stats' | 'friends'>('stats');

  return (
    <div className="min-h-screen bg-brand-bg text-white p-8 relative flex justify-center overflow-y-auto">
      <button onClick={onBack} className="absolute top-6 left-6 p-3 bg-gray-800 hover:bg-gray-700 rounded-full transition shadow-lg z-10">
        <ArrowLeft size={24} />
      </button>

      <div className="max-w-4xl w-full mt-16 flex flex-col gap-8">

        {/* Banner & Avatar */}
        <div className="relative bg-gradient-to-r from-brand-purple to-brand-blue h-48 rounded-3xl shadow-xl flex items-end p-8 border border-brand-glass-border">
          <div className="absolute top-4 right-4 bg-black/50 px-3 py-1 rounded-full text-xs font-bold border border-white/20">
            Rank: Bronze
          </div>
          <div className="absolute -bottom-12 left-8">
            <div className="relative">
              <img
                src={user?.photoURL || 'https://via.placeholder.com/150'}
                alt="Profile"
                className="w-24 h-24 rounded-full border-4 border-brand-bg bg-gray-800"
              />
              <button className="absolute bottom-0 right-0 p-1.5 bg-brand-green rounded-full border-2 border-brand-bg hover:scale-110 transition">
                <Camera size={14} />
              </button>
            </div>
          </div>
          <div className="ml-32 pb-2 flex-1">
            <h1 className="text-3xl font-bold flex items-center gap-2 drop-shadow-md">
              {user?.displayName || 'Player Name'}
            </h1>
            <p className="text-white/80 text-sm drop-shadow-md">{user?.email}</p>
          </div>
          <button className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg font-bold backdrop-blur-sm border border-white/20 transition flex items-center gap-2">
            <SettingsIcon size={18} /> Edit Profile
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-4 border-b border-gray-800 pb-2 mt-4">
          <button
            onClick={() => setActiveTab('stats')}
            className={`font-bold text-lg px-4 py-2 rounded-t-lg transition ${activeTab === 'stats' ? 'text-brand-purple border-b-2 border-brand-purple' : 'text-gray-500 hover:text-white'}`}
          >
            Statistics
          </button>
          <button
            onClick={() => setActiveTab('friends')}
            className={`font-bold text-lg px-4 py-2 rounded-t-lg transition ${activeTab === 'friends' ? 'text-brand-purple border-b-2 border-brand-purple' : 'text-gray-500 hover:text-white'}`}
          >
            Friends
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'stats' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 flex items-center gap-4">
              <div className="p-4 bg-blue-500/20 text-blue-400 rounded-xl"><Trophy size={32} /></div>
              <div>
                <p className="text-gray-400 text-sm uppercase font-bold">Games Played</p>
                <p className="text-3xl font-black">142</p>
              </div>
            </div>
            <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 flex items-center gap-4">
              <div className="p-4 bg-green-500/20 text-green-400 rounded-xl"><Activity size={32} /></div>
              <div>
                <p className="text-gray-400 text-sm uppercase font-bold">Win Rate</p>
                <p className="text-3xl font-black">68%</p>
              </div>
            </div>
            <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 flex items-center gap-4">
              <div className="p-4 bg-purple-500/20 text-purple-400 rounded-xl"><User size={32} /></div>
              <div>
                <p className="text-gray-400 text-sm uppercase font-bold">Multiplayer Wins</p>
                <p className="text-3xl font-black">45</p>
              </div>
            </div>
            <div className="col-span-1 md:col-span-3 bg-gray-900/50 p-6 rounded-2xl border border-gray-800">
               <h3 className="text-xl font-bold mb-4 border-b border-gray-700 pb-2">Recent Matches</h3>
               <div className="space-y-3">
                 <div className="flex justify-between items-center bg-gray-800/50 p-3 rounded-lg border border-gray-700">
                   <span className="font-bold">Multiplayer 1v1</span>
                   <span className="text-green-400 font-bold">WIN</span>
                   <span className="text-gray-500 text-sm">2 mins ago</span>
                 </div>
                 <div className="flex justify-between items-center bg-gray-800/50 p-3 rounded-lg border border-gray-700">
                   <span className="font-bold">Timer Mode</span>
                   <span className="text-red-400 font-bold">LOSS</span>
                   <span className="text-gray-500 text-sm">1 hour ago</span>
                 </div>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'friends' && (
          <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 min-h-[300px]">
             <div className="flex justify-between items-center mb-6">
               <h3 className="text-xl font-bold">Friends List</h3>
               <button className="bg-brand-purple hover:bg-brand-purple-light px-4 py-2 rounded-lg font-bold text-sm transition">
                 + Add Friend
               </button>
             </div>
             <div className="flex flex-col gap-3">
               {[1, 2, 3].map(i => (
                 <div key={i} className="flex items-center gap-4 bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                   <div className="relative">
                     <img src={`https://via.placeholder.com/40`} className="w-10 h-10 rounded-full" alt="Friend" />
                     <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-gray-800 ${i === 1 ? 'bg-green-500' : 'bg-gray-500'}`}></div>
                   </div>
                   <div className="flex-1">
                     <p className="font-bold">Friend {i}</p>
                     <p className="text-xs text-gray-400">{i === 1 ? 'Online' : 'Offline'}</p>
                   </div>
                   <button className="bg-gray-700 hover:bg-gray-600 px-3 py-1.5 rounded font-bold text-xs transition">Invite</button>
                 </div>
               ))}
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
