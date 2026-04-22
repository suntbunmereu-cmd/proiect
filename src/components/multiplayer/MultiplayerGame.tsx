import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, User, AlertCircle } from 'lucide-react';

interface MultiplayerGameProps {
  partyCode: string;
  isHost: boolean;
  onLeave: () => void;
}

type Phase = 'lobby' | 'typing' | 'guessing' | 'results';

export default function MultiplayerGame({ partyCode, isHost, onLeave }: MultiplayerGameProps) {
  const [phase, setPhase] = useState<Phase>('lobby');
  const [players, setPlayers] = useState([
    { id: '1', name: 'You', isBot: false, score: 0 },
    { id: '2', name: 'Bot_Dave', isBot: true, score: 0 }
  ]);
  const [timeLeft, setTimeLeft] = useState(10);
  const [wordToGuess, setWordToGuess] = useState('');
  const [currentInput, setCurrentInput] = useState('');
  const [winner, setWinner] = useState<string | null>(null);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if ((phase === 'typing' || phase === 'guessing') && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0) {
      if (phase === 'typing') {
        if (!currentInput) {
          // Auto-assign a word if user didn't type one
          const fallbackWords = ['MERE', 'CARTE', 'COPIL', 'JOC'];
          setWordToGuess(fallbackWords[Math.floor(Math.random() * fallbackWords.length)]);
        } else {
          setWordToGuess(currentInput);
        }
        setPhase('guessing');
        setTimeLeft(10);
        setCurrentInput('');
      } else if (phase === 'guessing') {
        handleTimeOut();
      }
    }
    return () => clearTimeout(timer);
  }, [phase, timeLeft, currentInput]);

  const startGame = () => {
    setPhase('typing');
    setTimeLeft(10);
  };

  const handleTimeOut = () => {
    setPhase('results');
    setWinner('Bot_Dave (Timeout)'); // Simplistic mock logic for timeout
  };

  const submitGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentInput.toUpperCase() === wordToGuess.toUpperCase()) {
      setPhase('results');
      setWinner('You');
    }
    setCurrentInput('');
  };

  const renderLobby = () => (
    <div className="flex flex-col items-center gap-6">
      <h2 className="text-3xl font-bold text-white">Party: <span className="text-brand-purple">{partyCode}</span></h2>
      <div className="bg-modal-bg border border-modal-border p-6 rounded-xl w-full max-w-md">
        <h3 className="text-xl mb-4 font-bold border-b border-gray-700 pb-2">Players (2/4)</h3>
        {players.map(p => (
          <div key={p.id} className="flex items-center gap-3 mb-3 bg-gray-800 p-3 rounded">
            <User size={20} className={p.isBot ? "text-gray-400" : "text-brand-green"} />
            <span className="font-bold">{p.name} {p.isBot && '(BOT)'}</span>
          </div>
        ))}
      </div>
      {isHost ? (
        <button onClick={startGame} className="bg-brand-green hover:bg-green-600 w-full max-w-md py-4 rounded-xl font-bold text-xl uppercase transition">
          Start Game
        </button>
      ) : (
        <div className="text-yellow-500 font-bold animate-pulse">Waiting for host to start...</div>
      )}
    </div>
  );

  const renderTyping = () => (
    <div className="flex flex-col items-center gap-6 w-full max-w-md">
      <h2 className="text-2xl font-bold text-blue-400">Write a word for your opponent!</h2>
      <div className="text-6xl font-black text-red-500 flex items-center gap-2">
        <Clock /> {timeLeft}s
      </div>
      <input
        type="text"
        value={currentInput}
        onChange={e => setCurrentInput(e.target.value.toUpperCase())}
        className="w-full bg-gray-800 border-2 border-brand-purple p-4 rounded-xl text-3xl text-center uppercase outline-none"
        placeholder="ENTER WORD..."
        maxLength={5}
        autoFocus
      />
      <p className="text-gray-400 text-sm"><AlertCircle className="inline w-4 h-4 mr-1"/> Must be 3-5 letters.</p>
    </div>
  );

  const renderGuessing = () => (
    <div className="flex flex-col items-center gap-6 w-full max-w-md">
      <h2 className="text-2xl font-bold text-yellow-400">Guess the opponent's word!</h2>
      <div className="text-6xl font-black text-red-500 flex items-center gap-2">
        <Clock /> {timeLeft}s
      </div>
      <div className="flex gap-2 mb-4">
         {Array.from({length: wordToGuess.length}).map((_, i) => (
           <div key={i} className="w-12 h-14 bg-gray-800 border-2 border-gray-600 rounded flex items-center justify-center text-2xl font-bold">
             ?
           </div>
         ))}
      </div>
      <form onSubmit={submitGuess} className="w-full flex gap-2">
        <input
          type="text"
          value={currentInput}
          onChange={e => setCurrentInput(e.target.value.toUpperCase())}
          className="flex-1 bg-gray-800 border-2 border-brand-blue p-4 rounded-xl text-2xl text-center uppercase outline-none"
          placeholder="YOUR GUESS"
          autoFocus
        />
        <button type="submit" className="bg-brand-blue p-4 rounded-xl font-bold">SUBMIT</button>
      </form>
    </div>
  );

  const renderResults = () => (
    <div className="flex flex-col items-center gap-6 w-full max-w-md bg-modal-bg p-8 rounded-2xl border-2 border-brand-purple">
      <h2 className="text-4xl font-black text-white">Round Over!</h2>
      <p className="text-2xl text-yellow-400 font-bold mb-4">Winner: {winner}</p>
      <p className="text-lg text-gray-300">The word was: <span className="font-black text-white tracking-widest">{wordToGuess}</span></p>
      <button onClick={() => {setPhase('lobby'); setWinner(null);}} className="mt-6 w-full bg-brand-green hover:bg-green-600 py-4 rounded-xl font-bold text-xl uppercase transition">
        Back to Lobby
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-brand-bg text-white relative flex flex-col items-center justify-center p-4">
      <button onClick={onLeave} className="absolute top-6 left-6 p-3 bg-gray-800 hover:bg-red-600 rounded-full transition flex items-center gap-2 font-bold text-sm">
        <ArrowLeft size={20} /> Leave Party
      </button>

      {phase === 'lobby' && renderLobby()}
      {phase === 'typing' && renderTyping()}
      {phase === 'guessing' && renderGuessing()}
      {phase === 'results' && renderResults()}
    </div>
  );
}
