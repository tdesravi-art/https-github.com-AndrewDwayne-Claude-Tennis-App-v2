/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, Trophy, Activity, MessageCircle, Star, Flame, BookOpen } from 'lucide-react';
import UploadScreen from './components/UploadScreen';
import FeedbackScreen from './components/FeedbackScreen';
import ProgressScreen from './components/ProgressScreen';
import DrillLibraryScreen from './components/DrillLibraryScreen';
import { StrokeType } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<'upload' | 'feedback' | 'progress' | 'drills'>('upload');
  const [activeStroke, setActiveStroke] = useState<StrokeType>('forehand');
  const [accumulatedPoints, setAccumulatedPoints] = useState<number>(140);

  // Initialize practice streak from localStorage, default to 2
  const [streakDays, setStreakDays] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('junior_tennis_streak_days');
      if (saved !== null) {
        return parseInt(saved, 10);
      }
    } catch (e) {
      // safe fallback
    }
    return 2;
  });

  const updateStreakValue = (newVal: number) => {
    setStreakDays(newVal);
    try {
      localStorage.setItem('junior_tennis_streak_days', newVal.toString());
    } catch (e) {}
  };

  const recordPracticeToday = () => {
    const todayStr = new Date().toDateString();
    let alreadyPracticed = false;
    try {
      alreadyPracticed = localStorage.getItem('junior_tennis_last_practice_date') === todayStr;
    } catch (e) {}

    // In a fully interactive sandbox, we want immediate gratification.
    // If they haven't practiced today, increment streak. If already done, we can keep the streak incremented.
    if (!alreadyPracticed) {
      try {
        localStorage.setItem('junior_tennis_last_practice_date', todayStr);
      } catch (e) {}
      updateStreakValue(streakDays + 1);
    } else {
      // Even if already practiced, let's bump it in real-time if they are actively testing to see immediate rewards
      updateStreakValue(streakDays + 1);
    }
  };

  const triggerUploadProcessing = (stroke: StrokeType) => {
    setActiveStroke(stroke);
    // Determine rewards dynamically
    const reward = stroke === 'serve' ? 20 : stroke === 'backhand' ? 15 : 10;
    setAccumulatedPoints((prev) => prev + reward); // Reward execution immediately
    recordPracticeToday(); // Track and increment consecutive practice day streak!
    setCurrentView('feedback');
  };

  return (
    <div className="min-h-screen bg-neutral-900/10 flex flex-col items-center justify-start sm:py-8 sm:px-4">
      {/* Premium responsive container mimicking a beautiful hand-held or desktop application panel */}
      <div className="w-full max-w-2xl bg-court-bg sm:rounded-3xl sm:shadow-2xl border border-court-border/50 min-h-screen sm:min-h-[850px] flex flex-col overflow-hidden relative">
        
        {/* Superior App Header Dashboard */}
        <header className="sticky top-0 z-50 bg-white/30 backdrop-blur-md border-b border-black/5 px-6 py-4 flex items-center justify-between select-none">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setCurrentView('upload')}>
            <div className="w-9 h-9 rounded-full bg-court-brand flex items-center justify-center text-lg shadow-sm">
              🎾
            </div>
            <div>
              <h1 className="text-sm font-black text-court-ink uppercase tracking-wider font-display leading-none">
                Junior Tennis
              </h1>
              <span className="text-[10px] font-extrabold text-court-accent uppercase tracking-widest block mt-1">
                Practice Coach App
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Practice Daily Streak Counter in Natural Tones theme */}
            <div className="bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
              <Flame className="w-4 h-4 text-court-accent fill-court-accent animate-bounce" />
              <span className="text-xs font-black text-court-accent tracking-tight">
                {streakDays} Day Practice Streak
              </span>
            </div>

            <div className="bg-white/40 backdrop-blur-sm border border-black/5 px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
              <Trophy className="w-3.5 h-3.5 text-court-accent fill-current animate-pulse" />
              <span className="text-xs font-black text-court-ink tracking-tight">
                {accumulatedPoints} XP
              </span>
            </div>
          </div>
        </header>

        {/* Viewport Frame with AnimatePresence */}
        <main className="flex-1 pb-24 overflow-y-auto">
          <AnimatePresence mode="wait">
            {currentView === 'upload' && (
              <motion.div
                key="upload-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <UploadScreen onUploadComplete={triggerUploadProcessing} />
              </motion.div>
            )}

            {currentView === 'feedback' && (
              <motion.div
                key="feedback-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <FeedbackScreen
                  strokeType={activeStroke}
                  onReturnHome={() => setCurrentView('progress')}
                />
              </motion.div>
            )}

            {currentView === 'drills' && (
              <motion.div
                key="drills-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <DrillLibraryScreen
                  onAddPoints={(pts) => setAccumulatedPoints((prev) => prev + pts)}
                  onRecordPractice={recordPracticeToday}
                />
              </motion.div>
            )}

            {currentView === 'progress' && (
              <motion.div
                key="progress-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <ProgressScreen
                  pointsState={accumulatedPoints}
                  streakDays={streakDays}
                  onIncrementStreak={() => updateStreakValue(streakDays + 1)}
                  onClearStreak={() => updateStreakValue(0)}
                  onAddPoints={(pts) => setAccumulatedPoints((prev) => prev + pts)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Persistent App Nav Bar Shell */}
        <nav className="absolute bottom-0 left-0 right-0 h-20 bg-white/40 backdrop-blur-md border-t border-black/5 px-6 flex items-center justify-around select-none">
          <button
            type="button"
            onClick={() => setCurrentView('upload')}
            className={`flex flex-col items-center justify-center gap-1 w-20 h-14 rounded-xl transition-all cursor-pointer ${
              currentView === 'upload' || currentView === 'feedback'
                ? 'text-court-accent font-black scale-105'
                : 'text-court-inkFaint font-bold hover:text-court-inkSoft'
            }`}
          >
            <Upload className={`w-5.5 h-5.5 ${currentView === 'upload' || currentView === 'feedback' ? 'stroke-[2.5px]' : ''}`} />
            <span className="text-[10px] tracking-wider uppercase select-none">Upload</span>
          </button>

          <button
            type="button"
            onClick={() => setCurrentView('drills')}
            className={`flex flex-col items-center justify-center gap-1 w-24 h-14 rounded-xl transition-all cursor-pointer ${
              currentView === 'drills'
                ? 'text-court-accent font-black scale-105'
                : 'text-court-inkFaint font-bold hover:text-court-inkSoft'
            }`}
          >
            <BookOpen className={`w-5.5 h-5.5 ${currentView === 'drills' ? 'stroke-[2.5px] fill-court-accent/10' : ''}`} />
            <span className="text-[10px] tracking-wider uppercase select-none">Drill Library</span>
          </button>

          <button
            type="button"
            onClick={() => setCurrentView('progress')}
            className={`flex flex-col items-center justify-center gap-1 w-20 h-14 rounded-xl transition-all cursor-pointer ${
              currentView === 'progress'
                ? 'text-court-accent font-black scale-105'
                : 'text-court-inkFaint font-bold hover:text-court-inkSoft'
            }`}
          >
            <Trophy className={`w-5.5 h-5.5 ${currentView === 'progress' ? 'stroke-[2.5px] fill-court-accent/10' : ''}`} />
            <span className="text-[10px] tracking-wider uppercase select-none">Scoreboard</span>
          </button>
        </nav>
      </div>
    </div>
  );
}

