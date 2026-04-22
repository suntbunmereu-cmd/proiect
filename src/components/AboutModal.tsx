import React from 'react';
import { X, Youtube, Coffee, MessageSquare } from 'lucide-react';

export default function AboutModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
      <div className="overlay absolute inset-0" onClick={onClose}></div>
      <div className="bg-modal-bg border-[2px] border-modal-border text-white p-[40px] rounded-[20px] z-10 w-full max-w-[600px] shadow-[0_0_50px_rgba(0,0,0,0.8)] relative text-center">
        <button onClick={onClose} className="absolute top-[20px] right-[20px] text-[24px] cursor-pointer hover:text-gray-400">
          <X size={24} />
        </button>

        <h2 className="text-3xl font-bold mb-4">About ElstWoer</h2>

        <p className="my-[15px] text-[#aaa]">Created by David Manu</p>

        <div className="grid gap-[10px] mt-[20px]">
          <a href="https://www.youtube.com/@DJSUDEXU" target="_blank" rel="noreferrer" className="p-[12px] rounded-[8px] border-none font-bold cursor-pointer flex items-center justify-center gap-[10px] bg-[#ff0000] text-white no-underline">
            YouTube
          </a>

          <a href="https://discord.gg/UqkJ8Hj6tw" target="_blank" rel="noreferrer" className="p-[12px] rounded-[8px] border-none font-bold cursor-pointer flex items-center justify-center gap-[10px] bg-[#7289da] text-white no-underline">
            Discord
          </a>

          <a href="https://ko-fi.com/davidmanu" target="_blank" rel="noreferrer" className="p-[12px] rounded-[8px] border-none font-bold cursor-pointer flex items-center justify-center gap-[10px] bg-[#29abe0] text-white no-underline">
            Support on Ko-fi
          </a>
        </div>
      </div>
    </div>
  );
}
