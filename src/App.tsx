import React, { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import MainMenu from './components/MainMenu';
import PlayMenu from './components/PlayMenu';
import ShopMenu from './components/ShopMenu';
import OptionsMenu from './components/OptionsMenu';
import MultiplayerMenu from './components/MultiplayerMenu';
import AuthModal from './components/AuthModal';
import AboutModal from './components/AboutModal';
import ProfilePage from './components/profile/ProfilePage';
import { auth } from './firebase';
import { GameStateProvider } from './context/GameStateContext';

type Screen = 'loading' | 'main' | 'play' | 'shop' | 'options' | 'multiplayer' | 'about' | 'profile';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('loading');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [intendedScreen, setIntendedScreen] = useState<Screen | null>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  const handleLoadingComplete = () => {
    setCurrentScreen('main');
  };

  const handleRequireAuth = (nextScreen: Screen) => {
    if (user) {
      if (nextScreen !== 'main') setCurrentScreen(nextScreen);
    } else {
      setIntendedScreen(nextScreen);
      setShowAuthModal(true);
    }
  };

  const handleAuthSuccess = (u: any) => {
    setUser(u);
    setShowAuthModal(false);
    if (intendedScreen && intendedScreen !== 'main') {
      setCurrentScreen(intendedScreen);
    }
  };

  const handleNavigate = (screen: Screen) => {
    if (screen === 'about') {
      setShowAboutModal(true);
      return;
    }
    setCurrentScreen(screen);
  };

  return (
    <GameStateProvider>
      {currentScreen === 'loading' && <LoadingScreen onComplete={handleLoadingComplete} />}
      {currentScreen === 'main' && (
        <MainMenu
          onNavigate={handleNavigate}
          onRequireAuth={handleRequireAuth}
          user={user}
        />
      )}
      {currentScreen === 'play' && <PlayMenu onBack={() => setCurrentScreen('main')} />}
      {currentScreen === 'shop' && <ShopMenu onBack={() => setCurrentScreen('main')} />}
      {currentScreen === 'options' && <OptionsMenu onBack={() => setCurrentScreen('main')} />}
      {currentScreen === 'multiplayer' && <MultiplayerMenu onBack={() => setCurrentScreen('main')} />}
      {currentScreen === 'profile' && <ProfilePage onBack={() => setCurrentScreen('main')} user={user} />}

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
        />
      )}

      {showAboutModal && (
        <AboutModal onClose={() => setShowAboutModal(false)} />
      )}
    </GameStateProvider>
  );
}
