import React, { useState, useEffect } from 'react';
import { ViewState, CollectionData, LevelData, UserProgress, UserSettings } from './types';
import { MOCK_COLLECTIONS } from './constants';
import { getProgress, completeLevel, updateSettings } from './services/storageService';
import { WelcomeScreen } from './components/WelcomeScreen';
import { CollectionSelect } from './components/CollectionSelect';
import { LevelSelect } from './components/LevelSelect';
import { GameCanvas } from './components/GameCanvas';

export default function App() {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [progress, setProgress] = useState<UserProgress>(getProgress());
  const [activeCollection, setActiveCollection] = useState<CollectionData | null>(null);
  const [activeLevel, setActiveLevel] = useState<LevelData | null>(null);

  // Refresh progress from storage on mount
  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const handleLevelComplete = (time: number, stars: number) => {
    if (activeLevel) {
      // Only save progress if it's not a custom level (collectionId 'custom')
      if (activeLevel.collectionId !== 'custom') {
          const newProgress = completeLevel(activeLevel.id, time, stars);
          setProgress(newProgress);
      }
    }
  };

  const handleUpdateSettings = (newSettings: Partial<UserSettings>) => {
    const newProgress = updateSettings(newSettings);
    setProgress(newProgress);
  };

  const renderContent = () => {
    switch (view) {
      case ViewState.HOME:
        return (
          <WelcomeScreen 
            onPlay={() => setView(ViewState.COLLECTIONS)} 
            progress={progress}
          />
        );
      
      case ViewState.COLLECTIONS:
        return (
          <CollectionSelect
            collections={MOCK_COLLECTIONS}
            progress={progress}
            onSelect={(collection) => {
              setActiveCollection(collection);
              setView(ViewState.LEVELS);
            }}
            onPlayCustom={(level) => {
              setActiveLevel(level);
              setView(ViewState.GAME);
            }}
            onBack={() => setView(ViewState.HOME)}
          />
        );

      case ViewState.LEVELS:
        if (!activeCollection) return null;
        return (
          <LevelSelect
            collection={activeCollection}
            progress={progress}
            onSelectLevel={(level) => {
              setActiveLevel(level);
              setView(ViewState.GAME);
            }}
            onBack={() => setView(ViewState.COLLECTIONS)}
          />
        );

      case ViewState.GAME:
        if (!activeLevel) return null;
        return (
          <GameCanvas
            level={activeLevel}
            settings={progress.settings}
            onComplete={handleLevelComplete}
            onExit={() => {
               setProgress(getProgress()); 
               // If it was a custom level, go back to Collections, otherwise Levels
               if (activeLevel.collectionId === 'custom') {
                   setView(ViewState.COLLECTIONS);
               } else {
                   setView(ViewState.LEVELS);
               }
            }}
            onUpdateSettings={handleUpdateSettings}
          />
        );

      default:
        return <div>Error: Unknown state</div>;
    }
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-slate-100 text-slate-900 font-sans">
      {renderContent()}
    </div>
  );
}
