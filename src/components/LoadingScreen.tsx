import React, { useState, useEffect } from 'react';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [loadingText, setLoadingText] = useState('ElstWoer');
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // 5 second fake loading phase
    const timer1 = setTimeout(() => {
      setIsDone(true);
      setLoadingText('ElstWoer');
    }, 5000);

    // After animation, move to main menu
    const timer2 = setTimeout(() => {
      onComplete();
    }, 7000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-brand-bg flex-col align-center justify-center z-50 w-full h-full relative" style={{ background: 'radial-gradient(circle at center, #1a0b2e 0%, #050505 100%)' }}>
      <div id="main-logo" className="w-[150px] h-[150px] bg-brand-purple rounded-[24px] shadow-[0_0_50px_rgba(123,44,191,0.5)] flex items-center justify-center mb-5">
        <span className="text-[80px] font-black text-white">E</span>
      </div>

      <h1 className={`text-[32px] text-white tracking-[4px] transition-all duration-1000 mb-[30px] font-main ${isDone ? 'font-accent italic tracking-normal drop-shadow-[0_0_15px_rgba(157,78,221,0.8)]' : ''}`}>
        {loadingText}
      </h1>

      {!isDone && (
        <div className="w-[300px] h-[8px] bg-white/10 rounded-[10px] overflow-hidden relative">
          <div className="h-full bg-brand-purple animate-load-bar shadow-[0_0_15px_var(--color-brand-purple)] transition-all"></div>
        </div>
      )}
    </div>
  );
}
