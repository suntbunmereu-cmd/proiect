import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface GameState {
  coins: number;
  addCoins: (amount: number) => void;
  removeCoins: (amount: number) => boolean;
  redeemedCodes: string[];
  addRedeemedCode: (code: string) => void;
}

const defaultState: GameState = {
  coins: 500,
  addCoins: () => {},
  removeCoins: () => false,
  redeemedCodes: [],
  addRedeemedCode: () => {},
};

const GameStateContext = createContext<GameState>(defaultState);

export const useGameState = () => useContext(GameStateContext);

export const GameStateProvider = ({ children }: { children: ReactNode }) => {
  const [coins, setCoins] = useState(500);
  const [redeemedCodes, setRedeemedCodes] = useState<string[]>([]);

  useEffect(() => {
    const savedCoins = localStorage.getItem('elstwoer_coins');
    const savedCodes = localStorage.getItem('elstwoer_codes');

    if (savedCoins) setCoins(parseInt(savedCoins, 10));
    if (savedCodes) setRedeemedCodes(JSON.parse(savedCodes));
  }, []);

  const addCoins = (amount: number) => {
    setCoins(prev => {
      const newAmount = prev + amount;
      localStorage.setItem('elstwoer_coins', newAmount.toString());
      return newAmount;
    });
  };

  const removeCoins = (amount: number) => {
    if (coins >= amount) {
      setCoins(prev => {
        const newAmount = prev - amount;
        localStorage.setItem('elstwoer_coins', newAmount.toString());
        return newAmount;
      });
      return true;
    }
    return false;
  };

  const addRedeemedCode = (code: string) => {
    setRedeemedCodes(prev => {
      const newCodes = [...prev, code];
      localStorage.setItem('elstwoer_codes', JSON.stringify(newCodes));
      return newCodes;
    });
  };

  return (
    <GameStateContext.Provider value={{ coins, addCoins, removeCoins, redeemedCodes, addRedeemedCode }}>
      {children}
    </GameStateContext.Provider>
  );
};
