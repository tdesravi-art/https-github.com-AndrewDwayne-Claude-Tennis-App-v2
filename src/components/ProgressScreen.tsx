/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Award, ShieldAlert, Heart, Calendar, Compass, User, Key, PenTool, CheckCircle, Flame, Plus, Send } from 'lucide-react';
import { THEME } from '../Theme';
import { MOCK_PLAYER, MOCK_PARENT_VIEW } from '../dataStore';
import { Card, ProgressBar } from './SharedComponents';

interface ProgressScreenProps {
  pointsState: number;
  streakDays: number;
  onIncrementStreak: () => void;
  onClearStreak: () => void;
  onAddPoints: (points: number) => void;
}

export default function ProgressScreen({
  pointsState,
  streakDays,
  onIncrementStreak,
  onClearStreak,
  onAddPoints,
}: ProgressScreenProps) {
  const [activeTab, setActiveTab] = useState<'player' | 'parent'>('player');

  // Interactive Physical drills list (Item 2)
  const OFFLINE_DRILLS = [
    { id: 'rebound', name: 'Wall-Rebound Target Volleys', xp: 15, icon: '🏓', desc: 'Complete 20 consecutive forehands on a brick training wall.' },
    { id: 'shadow', name: 'Mirror Shadow-Stroke Drills', xp: 10, icon: '🪞', desc: 'Audit high-elbow preparation angles in front of the mirror 15 times.' },
    { id: 'toss', name: 'Toss & Catch Release Peak Challenge', xp: 20, icon: '🎾', desc: 'Work on vertical ball-tossing consistency and target catches.' },
    { id: 'target_serve', name: 'Serving Box Target Practice', xp: 25, icon: '🎯', desc: 'Execute 10 baseline serves targeting inner service boxes.' }
  ];
  const [selectedDrillIdx, setSelectedDrillIdx] = useState<number>(0);
  
  // Custom Parent Message State for interactive enhancement!
  const [customShoutout, setCustomShoutout] = useState('');
  const [savedShoutouts, setSavedShoutouts] = useState<string[]>([MOCK_PARENT_VIEW.shoutout]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showCheckInSuccess, setShowCheckInSuccess] = useState(false);

  // Parent Gifting & Ribbons states (Item 4)
  const [parentRibbon, setParentRibbon] = useState<{ type: string; title: string; text: string } | null>(() => {
    try {
      const saved = localStorage.getItem('junior_tennis_parent_ribbon');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      type: 'spirit',
      title: 'Infinite Hustle Ribbon',
      text: 'Fabulous energy and continuous progress, future court master!'
    };
  });

  const [ribbonTypeInput, setRibbonTypeInput] = useState<string>('spirit');
  const [ribbonTextInput, setRibbonTextInput] = useState<string>('');
  const [showRibbonSuccess, setShowRibbonSuccess] = useState<boolean>(false);

  const handleAddShoutout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customShoutout.trim()) return;
    setSavedShoutouts([customShoutout, ...savedShoutouts]);
    setCustomShoutout('');
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 2000);
  };

  const handleCheckInPractice = () => {
    const drill = OFFLINE_DRILLS[selectedDrillIdx];
    onIncrementStreak();
    onAddPoints(drill.xp);
    setShowCheckInSuccess(true);
    setTimeout(() => {
      setShowCheckInSuccess(false);
    }, 2500);
  };

  const handleAwardRibbon = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanText = ribbonTextInput.trim() || 'Super proud of your dedication this week! Keep swinging!';
    let ribbonTitle = 'Infinite Hustle Ribbon';
    if (ribbonTypeInput === 'clay') ribbonTitle = 'Clay Court Master Shield';
    if (ribbonTypeInput === 'service') ribbonTitle = 'Star Service Golden Medal';

    const newRibbon = {
      type: ribbonTypeInput,
      title: ribbonTitle,
      text: cleanText
    };

    setParentRibbon(newRibbon);
    try {
      localStorage.setItem('junior_tennis_parent_ribbon', JSON.stringify(newRibbon));
    } catch (e) {}

    setRibbonTextInput('');
    setShowRibbonSuccess(true);
    setTimeout(() => {
      setShowRibbonSuccess(false);
    }, 2500);
  };

  const handleDismissRibbon = () => {
    setParentRibbon(null);
    try {
      localStorage.removeItem('junior_tennis_parent_ribbon');
    } catch (e) {}
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-6"
      >
        {/* Header Tabs */}
        <div className="bg-court-cardAlt border border-court-border rounded-xl p-1.5 flex gap-2 w-full">
          <button
            type="button"
            onClick={() => setActiveTab('player')}
            className={`flex-1 py-3 text-sm font-bold rounded-lg text-center transition-all cursor-pointer ${
              activeTab === 'player'
                ? 'bg-court-card text-court-ink shadow-sm'
                : 'text-court-inkSoft hover:bg-court-card hover:text-court-ink/80'
            }`}
          >
            🏆 Player Scoreboard
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('parent')}
            className={`flex-1 py-3 text-sm font-bold rounded-lg text-center transition-all cursor-pointer ${
              activeTab === 'parent'
                ? 'bg-court-card text-court-ink shadow-sm'
                : 'text-court-inkSoft hover:bg-court-card hover:text-court-ink/80'
            }`}
          >
            👨‍👩‍👦 Parent Link View
          </button>
        </div>

        {/* Dynamic Tab Contents */}
        {activeTab === 'player' ? (
          <div className="space-y-6">
            {/* 4. Active Gifting Ribbon Cup Case */}
            {parentRibbon && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative overflow-hidden bg-gradient-to-r from-amber-500/10 via-yellow-500/10 to-amber-500/10 border-2 border-amber-500/30 rounded-3xl p-5 text-left shadow-lg"
              >
                <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-amber-500/5 opacity-40 rounded-full blur-xl pointer-events-none" />
                <div className="absolute top-2 right-2 text-2xl select-none animate-bounce">
                  {parentRibbon.type === 'clay' ? '🛡️' : parentRibbon.type === 'service' ? '🌟' : '🎖️'}
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-yellow-400 text-white flex items-center justify-center font-black text-2xl shrink-0 shadow-md">
                    {parentRibbon.type === 'clay' ? '🛡️' : parentRibbon.type === 'service' ? '🌟' : '🎗️'}
                  </div>
                  <div className="space-y-1 pr-6 flex-1">
                    <span className="text-[9px] font-black tracking-widest text-amber-600 uppercase block select-none">
                      Parent's Special Award Giff
                    </span>
                    <h3 className="text-sm font-black text-court-ink uppercase tracking-wider font-display">
                      {parentRibbon.title}
                    </h3>
                    <p className="text-xs text-court-inkSoft leading-relaxed font-bold italic pt-0.5">
                      "{parentRibbon.text}"
                    </p>
                    <div className="pt-2 flex items-center gap-4">
                      <span className="text-[10px] text-court-accent font-extrabold uppercase">
                        ✓ Active Trophy Case
                      </span>
                      <button
                        type="button"
                        onClick={handleDismissRibbon}
                        className="text-[10px] text-court-inkFaint font-extrabold hover:text-amber-700 underline uppercase cursor-pointer"
                      >
                        Dismiss & Open Case
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Player Main Progression Card */}
            <Card className="relative overflow-hidden bg-gradient-to-br from-court-card to-court-cardAlt border border-court-border text-left">
              {/* Decorative court lines background */}
              <div className="absolute right-0 bottom-0 top-0 w-24 border-l-2 border-dashed border-court-border/30 opacity-60 pointer-events-none" />
              <div className="absolute left-0 right-0 bottom-8 h-8 border-t-2 border-dashed border-court-border/30 opacity-60 pointer-events-none" />

              <span className="text-[10px] font-black uppercase tracking-widest text-court-accent select-none">
                Player Status Base
              </span>
              <h2 className="text-3xl font-black text-court-ink tracking-tight font-display mt-1">
                {MOCK_PLAYER.level}
              </h2>
              
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-xs font-extrabold text-court-inkSoft select-none">
                  <span>EXP LEVEL PROGRESSION</span>
                  <span>{pointsState} / {MOCK_PLAYER.nextLevelPoints} XP</span>
                </div>
                <ProgressBar value={pointsState} max={MOCK_PLAYER.nextLevelPoints} />
                <p className="text-[11px] font-bold text-court-inkFaint tracking-wider uppercase pt-1">
                  💡 Earn {MOCK_PLAYER.nextLevelPoints - pointsState} more points by shooting drills to secure elite 'Court Master' status!
                </p>
              </div>
            </Card>

            {/* Quick stats grid */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-court-card border border-court-border rounded-xl p-3 text-center">
                <span className="text-[10px] font-extrabold text-court-inkFaint uppercase tracking-wider block">Age Group</span>
                <span className="text-base font-black text-court-ink tracking-tight block mt-0.5">{MOCK_PLAYER.age}U</span>
              </div>
              <div className="bg-court-card border border-court-border rounded-xl p-3 text-center">
                <span className="text-[10px] font-extrabold text-court-inkFaint uppercase tracking-wider block">Coached Grip</span>
                <span className="text-base font-black text-court-ink tracking-tight block mt-0.5">{MOCK_PLAYER.hand.split('-')[0]}</span>
              </div>
              <div className="bg-court-card border border-court-border rounded-xl p-3 text-center">
                <span className="text-[10px] font-extrabold text-court-inkFaint uppercase tracking-wider block">Skill Tier</span>
                <span className="text-base font-black text-court-ink tracking-tight block mt-0.5">{MOCK_PLAYER.skill}</span>
              </div>
            </div>

            {/* Parent Voice Overlay (Shows parent's newest verbal shoutout to encourage them) */}
            <div className="bg-court-accentSoft/30 border border-court-accent/20 rounded-2xl p-5 space-y-3 relative overflow-hidden">
              <div className="absolute right-4 top-4 text-3xl opacity-10">💬</div>
              <h4 className="text-xs font-black text-court-accent uppercase tracking-wider flex items-center gap-1.5">
                <Heart className="w-4 h-4 fill-court-accent text-court-accent" />
                <span>Encouragement From Parent Node</span>
              </h4>
              <p className="text-base font-bold text-court-ink italic tracking-tight font-body leading-relaxed">
                “{savedShoutouts[0]}”
              </p>
            </div>

            {/* Interactive Daily Practice Logs/Check-in Booster */}
            <div className="bg-court-card border border-court-border rounded-3xl p-6 shadow-sm space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-20 bg-amber-500/5 -skew-x-12 pointer-events-none" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-500/10 text-court-accent flex items-center justify-center font-bold text-lg shrink-0">
                  🔥
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-black text-court-ink uppercase tracking-wider">Log Off-Court Practice Drills</h4>
                  <p className="text-[11px] font-semibold text-court-inkSoft mt-0.5 leading-relaxed">
                    Select a physical home challenge to record your offline stamina drills and level up your XP!
                  </p>
                </div>
              </div>

              {/* Home Drills Selection list */}
              <div className="grid grid-cols-2 gap-2">
                {OFFLINE_DRILLS.map((drill, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedDrillIdx(idx)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selectedDrillIdx === idx
                        ? 'bg-court-accentSoft border-court-accent ring-2 ring-court-accent/15'
                        : 'bg-court-cardAlt border-court-border hover:bg-court-card'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 justify-between">
                      <span className="text-base select-none">{drill.icon}</span>
                      <span className="bg-court-accent text-white font-black text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                        +{drill.xp} XP
                      </span>
                    </div>
                    <span className="block text-[11px] font-black tracking-tight text-court-ink mt-2 truncate">
                      {drill.name}
                    </span>
                  </button>
                ))}
              </div>

              {/* Dynamic Drill Instruction Details */}
              <div className="bg-court-cardAlt rounded-2xl p-3.5 border border-court-border/70 text-left">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-court-accent" />
                  <span className="text-[10px] font-black text-court-accent uppercase tracking-widest">Selected Drill Playbook</span>
                </div>
                <p className="text-[11px] font-bold text-court-inkSoft mt-1.5 leading-relaxed">
                  {OFFLINE_DRILLS[selectedDrillIdx].desc}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCheckInPractice}
                className="w-full bg-court-accent hover:bg-court-accent/90 text-white py-3 rounded-xl text-xs font-black cursor-pointer shadow-sm active:scale-95 transition-all text-center uppercase tracking-wider select-none"
              >
                ⚡ Log "{OFFLINE_DRILLS[selectedDrillIdx].icon} {OFFLINE_DRILLS[selectedDrillIdx].name}" Complete
              </button>
            </div>

            {showCheckInSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-court-good/10 text-court-good text-xs font-extrabold py-3 px-4 rounded-xl border border-court-good/20 text-center flex items-center justify-center gap-2"
              >
                <span>🎾 Boom! Daily Practice recorded! Earned <strong>+{OFFLINE_DRILLS[selectedDrillIdx].xp} Junior XP</strong>. consecutive practice streak upgraded to <strong>{streakDays} days</strong>!</span>
              </motion.div>
            )}

            {/* Milestone Badges Section */}
            <div className="space-y-3">
              <h3 className="text-sm font-extrabold text-court-ink uppercase tracking-wider mb-1">
                Milestone Achievement Badges
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-court-card border border-court-border rounded-xl p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-court-accentSoft text-court-accent flex items-center justify-center text-xl shrink-0">
                    🔥
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-court-ink uppercase tracking-wide">{streakDays} Day Streak</h4>
                    <p className="text-[11px] font-semibold text-court-inkSoft mt-0.5">Continuous upload frequency</p>
                  </div>
                </div>

                <div className="bg-court-card border border-court-border rounded-xl p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-court-good/10 text-court-good flex items-center justify-center text-xl shrink-0">
                    🎾
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-court-ink uppercase tracking-wide">Form Complete</h4>
                    <p className="text-[11px] font-semibold text-court-inkSoft mt-0.5">Achieved a 70+ stroke score</p>
                  </div>
                </div>

                <div className="bg-court-card border border-court-border rounded-xl p-4 flex items-center gap-3 opacity-60">
                  <div className="w-12 h-12 rounded-full bg-court-cardAlt text-court-inkFaint flex items-center justify-center text-xl shrink-0 border border-dashed border-court-border">
                    👑
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-court-inkFaint uppercase tracking-wide">Serve Master</h4>
                    <p className="text-[11px] font-semibold text-court-inkFaint mt-0.5">Unlock with 80+ serve score</p>
                  </div>
                </div>

                <div className="bg-court-card border border-court-border rounded-xl p-4 flex items-center gap-3 opacity-60">
                  <div className="w-12 h-12 rounded-full bg-court-cardAlt text-court-inkFaint flex items-center justify-center text-xl shrink-0 border border-dashed border-court-border">
                    🏹
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-court-inkFaint uppercase tracking-wide">Heavy Topspin</h4>
                    <p className="text-[11px] font-semibold text-court-inkFaint mt-0.5">Secure 3 consecutive drills</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-court-card border border-court-border rounded-xl p-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-court-good animate-pulse" />
                <span className="text-xs font-extrabold text-court-ink uppercase tracking-wider">Linked Ward: <span className="text-court-brand">{MOCK_PLAYER.name}</span></span>
              </div>
              <span className="text-xs font-bold text-court-inkFaint">Update frequency: {MOCK_PARENT_VIEW.frequency}</span>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-extrabold text-court-ink uppercase tracking-wider mb-1">
                Parent Development Diagnostic
              </h3>

              {/* Performance insight */}
              <Card className="border-l-4 border-l-court-good py-5 text-left bg-court-card">
                <span className="text-[10px] font-black text-court-good uppercase tracking-wider block">Performance Insight</span>
                <p className="text-base font-bold text-court-ink tracking-tight leading-relaxed mt-1">
                  {MOCK_PARENT_VIEW.highlight}
                </p>
              </Card>

              {/* Technical Development Details */}
              <Card className="border-l-4 border-l-court-brand py-5 text-left bg-court-card">
                <span className="text-[10px] font-black text-court-brand uppercase tracking-wider block">Technical Development Focus</span>
                <p className="text-base font-bold text-court-ink tracking-tight leading-relaxed mt-1">
                  {MOCK_PARENT_VIEW.focus}
                </p>
              </Card>
            </div>

            {/* Verbal Shoutout Editor Form */}
            <div className="bg-court-card border border-court-border rounded-2xl p-6 space-y-4">
              <h4 className="text-sm font-extrabold text-court-ink uppercase tracking-wider">
                📢 Verbal Posture Encouragement Builder
              </h4>
              <p className="text-xs font-semibold text-court-inkSoft leading-relaxed">
                Empower your child's training with a custom message that updates instantly in their dashboard scoreboard:
              </p>

              <form onSubmit={handleAddShoutout} className="space-y-3">
                <div className="relative">
                  <textarea
                    rows={2}
                    placeholder="E.g., Phenomenal hustle today! I'm proud of those deep clay knee-bends..."
                    value={customShoutout}
                    onChange={(e) => setCustomShoutout(e.target.value)}
                    className="w-full bg-court-cardAlt border border-court-border rounded-xl px-4 py-3 text-sm font-semibold text-court-ink placeholder-court-inkFaint focus:outline-none focus:ring-2 focus:ring-court-accent/25 resize-none"
                  />
                </div>

                <div className="flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setCustomShoutout(MOCK_PARENT_VIEW.shoutout)}
                    className="text-xs font-bold text-court-accent hover:underline cursor-pointer"
                  >
                    Load template shout-out
                  </button>

                  <button
                    type="submit"
                    className="bg-court-accent text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 hover:bg-court-accent/90 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Push to Scoreboard</span>
                  </button>
                </div>
              </form>

              {showSuccess && (
                <div className="text-xs font-bold text-court-good bg-court-good/10 rounded-lg py-2 px-3 text-center animate-pulse">
                  ✓ Shoutout deployed successfully to Junior's scoreboard terminal!
                </div>
              )}
            </div>

            {/* Archive of historical shoutouts */}
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold text-court-inkFaint uppercase tracking-wider">
                Verbal Shoutout History
              </h4>
              <div className="space-y-2">
                {savedShoutouts.map((shout, idx) => (
                  <div key={idx} className="bg-court-cardAlt border border-court-border rounded-xl p-4">
                    <p className="text-sm font-bold text-court-ink italic select-none">
                      “{shout}”
                    </p>
                    <span className="text-[10px] font-bold text-court-inkFaint block mt-2 uppercase tracking-wide">
                      🎖️ Deployed {idx === 0 ? 'Just now' : 'Earlier this week'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Parent Digital Medal/Ribbon Gifter Form */}
            <div className="bg-court-card border border-court-border rounded-2xl p-6 space-y-4">
              <h4 className="text-sm font-extrabold text-court-ink uppercase tracking-wider flex items-center gap-2">
                <span>🎗️ Gifting & Trophy Cabinet Ribbons</span>
              </h4>
              <p className="text-xs font-semibold text-court-inkSoft leading-relaxed">
                Construct an official digital ribbon award with active decoration tokens to hang directly onto your child's active scoreboard!
              </p>

              <form onSubmit={handleAwardRibbon} className="space-y-4">
                {/* Ribbon Choice Selectors */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-court-inkSoft block">Choose Ribbon Design Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setRibbonTypeInput('spirit')}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        ribbonTypeInput === 'spirit'
                          ? 'bg-amber-500/10 border-amber-500 text-amber-900 font-extrabold ring-1 ring-amber-500/20'
                          : 'bg-court-cardAlt border-court-border text-court-inkSoft'
                      }`}
                    >
                      <span className="block text-lg select-none">🎗️</span>
                      <span className="block text-[10px] uppercase mt-1">Hustle Ribbon</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRibbonTypeInput('clay')}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        ribbonTypeInput === 'clay'
                          ? 'bg-amber-600/15 border-amber-600 text-amber-950 font-extrabold ring-1 ring-amber-600/20'
                          : 'bg-court-cardAlt border-court-border text-court-inkSoft'
                      }`}
                    >
                      <span className="block text-lg select-none">🛡️</span>
                      <span className="block text-[10px] uppercase mt-1">Clay Shield</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRibbonTypeInput('service')}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        ribbonTypeInput === 'service'
                          ? 'bg-yellow-500/10 border-yellow-500 text-yellow-900 font-extrabold ring-1 ring-yellow-500/20'
                          : 'bg-court-cardAlt border-court-border text-court-inkSoft'
                      }`}
                    >
                      <span className="block text-lg select-none">🌟</span>
                      <span className="block text-[10px] uppercase mt-1">Star Medal</span>
                    </button>
                  </div>
                </div>

                {/* Personal Citation Textbox */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-court-inkSoft block">Citation / Gifting Memo</label>
                  <input
                    type="text"
                    placeholder="E.g., Phenomenal backswing practice! Keep up the brilliant progress!"
                    value={ribbonTextInput}
                    onChange={(e) => setRibbonTextInput(e.target.value)}
                    className="w-full bg-court-cardAlt border border-court-border rounded-xl px-4 py-2.5 text-xs font-bold text-court-ink placeholder-court-inkFaint focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white py-3 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer shadow-sm active:scale-95 transition-all text-center select-none"
                >
                  🏆 Deploy Virtual Trophy Ribbon
                </button>
              </form>

              {showRibbonSuccess && (
                <div className="text-xs font-extrabold text-amber-700 bg-amber-500/10 rounded-lg py-2.5 px-3 text-center animate-pulse border border-amber-500/20">
                  🎉 Special Medal custom ribbon successfully minted and hung on Junior's scoreboard page!
                </div>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
