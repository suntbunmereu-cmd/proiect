import React from 'react';
import { Mail, Lock } from 'lucide-react';
import { signInWithGoogle } from '../firebase';

export default function AuthModal({ onClose, onSuccess }: { onClose: () => void, onSuccess: (user: any) => void }) {
  const handleGoogleLogin = async () => {
    try {
      const user = await signInWithGoogle();
      if (user) {
        onSuccess(user);
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
      <div className="overlay absolute inset-0" onClick={onClose}></div>
      <div className="bg-modal-bg border-2 border-modal-border text-white p-[40px] rounded-[20px] z-10 w-full max-w-[600px] shadow-[0_0_50px_rgba(0,0,0,0.8)] transform scale-100 transition-all">
        <h2 className="text-3xl font-bold mb-5 text-center">Authentication</h2>

        <div className="flex flex-col gap-[10px] mt-5">
          <button
            onClick={handleGoogleLogin}
            className="w-full bg-white text-black font-bold p-3 rounded-lg flex items-center justify-center gap-[10px] cursor-pointer"
          >
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-[20px] h-[20px]"/>
            Google Login
          </button>

          <button className="w-full bg-[#db4437] text-white font-bold p-3 rounded-lg flex items-center justify-center gap-[10px] cursor-pointer">
             <Mail size={18} />
             Gmail Sync
          </button>

          <input type="email" id="email-input" placeholder="Email" className="w-full bg-[#222] border border-[#444] p-3 rounded-lg outline-none text-white focus:border-brand-purple" />
          <input type="password" id="password-input" placeholder="Password" className="w-full bg-[#222] border border-[#444] p-3 rounded-lg outline-none text-white focus:border-brand-purple" />

          <button type="button" id="email-auth-btn" className="w-full bg-brand-purple text-white p-3 rounded-lg font-bold cursor-pointer transition">
            Sign In
          </button>
        </div>

        <button onClick={onClose} className="mt-[10px] w-full text-[#888] font-bold p-3 bg-transparent border border-[#444] rounded-lg cursor-pointer">
          Later
        </button>
      </div>
    </div>
  );
}
