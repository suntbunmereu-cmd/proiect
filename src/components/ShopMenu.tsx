import React, { useState } from 'react';
import { ArrowLeft, Coins, Gem, Lock } from 'lucide-react';
import { useGameState } from '../context/GameStateContext';

export default function ShopMenu({ onBack }: { onBack: () => void }) {
  const { coins, addCoins, redeemedCodes, addRedeemedCode } = useGameState();
  const [spinCount, setSpinCount] = useState(1);
  const [isSpinning, setIsSpinning] = useState(false);
  const [redeemCode, setRedeemCode] = useState('');
  const [redeemState, setRedeemState] = useState<'idle' | 'success' | 'error' | 'already_redeemed'>('idle');

  const validCodes: Record<string, number> = {
    'FREE': 100,
    'Daq4viq': 500,
    'WINTER10OFF': 200,
    'CHRISTAMSOHO17-': 300,
    'JKSDkjdakjh37882khjshadhja-': 1000,
    'JDV16EW-': 150,
    'hjgsn213mbN233BnsnjhJDskjajh342bshjb453shdbcjk-': 2500,
    'AKTIV-': 400
  };

  const handleSpin = () => {
    if (spinCount > 0 && !isSpinning) {
      setIsSpinning(true);
      setTimeout(() => {
        setIsSpinning(false);
        setSpinCount(0);
        addCoins(50); // Give 50 coins as a mock prize
        alert("You won 50 coins!");
      }, 4000);
    }
  };

  const handleRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    if (redeemCode === '67') {
      window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ', '_blank');
      setRedeemCode('');
      return;
    }

    if (redeemedCodes.includes(redeemCode)) {
      setRedeemState('already_redeemed');
    } else if (validCodes[redeemCode]) {
      setRedeemState('success');
      addCoins(validCodes[redeemCode]);
      addRedeemedCode(redeemCode);
    } else {
      setRedeemState('error');
    }

    setTimeout(() => {
      setRedeemState('idle');
      setRedeemCode('');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-brand-bg text-white relative overflow-y-auto pb-20 font-main">
      <div className="sticky top-0 bg-brand-bg/80 backdrop-blur-md z-40 p-4 border-b border-shop-border flex items-center justify-between">
        <button onClick={onBack} className="p-2 bg-transparent hover:bg-white/10 rounded-full transition text-white">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-[32px] font-accent text-shop-gold text-center">Shop EW</h2>
        <div className="flex bg-shop-item px-4 py-2 border border-shop-item-border rounded-full font-bold">
          <Coins className="text-yellow-400 mr-2" /> {coins}
        </div>
      </div>

      <div className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[15px] mt-8">
        {/* Cat 1: Buy with Coins */}
        <div className="bg-modal-bg border-2 border-modal-border p-6 rounded-[20px] relative">
          <h3 className="text-xl font-bold mb-4 text-white uppercase opacity-70 border-b border-[#3d405b] pb-2">Advantages</h3>
          <ul className="grid gap-[10px]">
            {['Reveal a letter (Max 3)', 'Skip word (Keep streak)', '-20 Seconds at timer', 'Delete 3 incorrect letters'].map((item, idx) => (
              <li key={idx} className="flex justify-between items-center bg-shop-item p-[15px] rounded-[10px] border border-shop-item-border hover:border-shop-gold transition-colors">
                <span>{item}</span>
                <button className="bg-transparent text-shop-gold font-bold flex items-center text-sm shadow-none">
                  {150 + idx * 50}c
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Cat 2: Keyboard Skins */}
        <div className="bg-modal-bg border-2 border-modal-border p-6 rounded-[20px] relative">
          <h3 className="text-xl font-bold mb-4 text-white uppercase opacity-70 border-b border-[#3d405b] pb-2">Keyboard Skins</h3>
          <div className="grid grid-cols-2 gap-[15px]">
            {[
              {n: "White/Black", p: 50}, {n: "Yin Yang", p: 200}, {n: "Purple Lightning", p: 350},
              {n: "Pink Cat", p: 350}, {n: "Blue Clouds", p: 400}, {n: "Minecraft", p: 500},
              {n: "Ton 618", p: 650}, {n: "RGB Ani", p: 800}
            ].map(skin => (
              <div key={skin.n} className="bg-shop-item p-[15px] rounded-[10px] border border-shop-item-border flex flex-col items-center justify-between gap-2 hover:border-shop-gold transition-colors cursor-pointer">
                <span className="text-sm font-bold text-center">{skin.n}</span>
                <span className="text-shop-gold font-bold text-sm">
                  {skin.p}c
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Real Money Items (Locked) */}
        <div className="bg-modal-bg border-2 border-modal-border p-6 rounded-[20px] relative col-span-1 md:col-span-2 lg:col-span-3">
           <h3 className="text-xl font-bold mb-4 text-white uppercase opacity-70 border-b border-[#3d405b] pb-2">Premium (Real Money)</h3>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 opacity-50 pointer-events-none">
              {[
                {n: "No Ads", p: "$2.99"},
                {n: "2000 Coins", p: "$4.99"},
                {n: "Exclusive Banner", p: "$1.99"},
                {n: "Developer Support Tier", p: "$9.99"}
              ].map((item, idx) => (
                <div key={idx} className="bg-shop-item p-4 rounded-xl border border-shop-item-border flex flex-col items-center justify-center gap-2 relative overflow-hidden">
                   <Lock className="absolute opacity-20 w-16 h-16 text-white" />
                   <span className="z-10 font-bold">{item.n}</span>
                   <span className="z-10 text-brand-purple font-bold">{item.p}</span>
                   <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-20 backdrop-blur-[1px]">
                     <span className="text-white font-bold tracking-widest uppercase bg-black/60 px-4 py-1 rounded">Soon</span>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Free Stuff & Redeem */}
        <div className="bg-modal-bg border-2 border-modal-border p-6 rounded-[20px] flex flex-col gap-[20px]">
          <h3 className="text-xl font-bold text-white uppercase opacity-70 border-b border-[#3d405b] pb-2">Daily & Codes</h3>

          <div className="wheel-container text-center py-[20px] flex flex-col items-center">
            <div
              id="wheel-spin"
              className={`w-[180px] h-[180px] rounded-full border-[5px] border-white mb-[15px] ${isSpinning ? 'spin-anim' : ''}`}
              style={{
                background: `conic-gradient(
                  #7b2cbf 0deg 45deg,
                  #2d6a4f 45deg 90deg,
                  #d90429 90deg 135deg,
                  #0077b6 135deg 180deg,
                  #7b2cbf 180deg 225deg,
                  #2d6a4f 225deg 270deg,
                  #d90429 270deg 315deg,
                  #0077b6 315deg 360deg
                )`,
                transition: 'transform 3s cubic-bezier(0.1, 0, 0, 1)'
              }}
            ></div>

            {spinCount > 0 ? (
              <button onClick={handleSpin} className="bg-brand-purple hover:bg-brand-purple-light text-white uppercase font-bold py-[10px] px-[20px] rounded-[8px] transition-colors cursor-pointer w-full text-center">
                SPIN (1 Left)
              </button>
            ) : (
              <button disabled className="bg-[#444] text-[#888] font-bold py-[10px] px-[20px] rounded-[8px] cursor-not-allowed w-full text-center">
                NO SPINS LEFT
              </button>
            )}
          </div>

          <form onSubmit={handleRedeem} className="flex gap-2 relative">
            <input
              type="text"
              value={redeemCode}
              onChange={e => setRedeemCode(e.target.value)}
              placeholder="Redeem Code..."
              className={`flex-1 bg-shop-item border p-[10px] rounded-[8px] outline-none text-white ${redeemState === 'success' ? 'redeem-success border-brand-green' : redeemState === 'error' ? 'redeem-error border-brand-red' : redeemState === 'already_redeemed' ? 'redeem-error border-yellow-500' : 'border-shop-item-border focus:border-brand-purple'}`}
            />
            <button type="submit" className="bg-brand-green py-[10px] px-[20px] rounded-[8px] text-white font-bold cursor-pointer hover:bg-opacity-80 transition-opacity">
              Apply
            </button>
            {redeemState === 'already_redeemed' && (
              <span className="absolute -bottom-6 left-0 text-yellow-500 text-xs font-bold">Code already redeemed!</span>
            )}
            {redeemState === 'success' && (
              <span className="absolute -bottom-6 left-0 text-brand-green text-xs font-bold">Success! Coins added.</span>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
