/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, Filter, CheckCircle2, Play, ChevronRight, Award, Trophy, Timer, Flame, Check } from 'lucide-react';
import { Card } from './SharedComponents';

interface DrillItem {
  id: string;
  name: string;
  category: 'groundstrokes' | 'serves' | 'footwork' | 'coordination';
  categoryLabel: string;
  icon: string;
  ageGroup: string;
  why: string;
  experienceReward: number;
  steps: string[];
  tips: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Champion';
  duration: string;
}

const KIDS_DRILLS_LIBRARY: DrillItem[] = [
  {
    id: 'high-five-forehand',
    name: 'High-Five Forehand finishing arc',
    category: 'groundstrokes',
    categoryLabel: 'Groundstrokes',
    icon: '🤚',
    ageGroup: 'Kid-Friendly (6-14 years)',
    why: 'Helps kids naturally master a complete follow-through. Instead of pulling down the arm too early, they finish high enough that they could high-five a friend over their shoulder.',
    experienceReward: 15,
    steps: [
      'Stand ready. Hold your racquet out in front of you with two hands.',
      'Turn your shoulders sideways as the imaginary tennis ball comes closer.',
      'Swing your racquet from low to high in a soft, giant arc.',
      'At the finish line, catch your racquet handle right above your left shoulder.',
      'Your right elbow should point straight forward at the target like a laser! Can you high-five parents or coaches with it?'
    ],
    tips: '🎯 Try telling a joke to your parent and high-fiving them with your elbow for extra laughs!',
    difficulty: 'Beginner',
    duration: '5 Mins'
  },
  {
    id: 'dribble-balloon',
    name: 'Dribble-Up Balloon Volley Challenge',
    category: 'coordination',
    categoryLabel: 'Coordination',
    icon: '🎈',
    ageGroup: 'Toddlers & Juniors (All Ages)',
    why: 'Keeps ball control ultra-friendly even if you are indoors or in a limited room. Kids improve spatial awareness and centering.',
    experienceReward: 10,
    steps: [
      'Grab a tennis ball (or soft balloon if you are in the living room!).',
      'Put your racquet flat like a tray of delicious snacks 🥪.',
      'Try to tap the ball up smoothly into the air without letting it fall to the floor.',
      'Advanced booster: Try turning your wrist over to hit one on the front, and one on the back! Like flipping a pancake!'
    ],
    tips: '🎈 If using a balloon, try to see if you can do 5 taps with your eyes closed!',
    difficulty: 'Beginner',
    duration: '4 Mins'
  },
  {
    id: 'target-bucket',
    name: 'Bucket Target Sharp-Shooter',
    category: 'serves',
    categoryLabel: 'Serves / Control',
    icon: '🪣',
    ageGroup: 'Rising Stars (8-14 years)',
    why: 'Builds precise focus, muscle memory, and target tracking. Placing real targets keeps visual training dynamic.',
    experienceReward: 25,
    steps: [
      'Place a laundry bucket, a plastic cup, or a bright towel out in your yard 15 steps away.',
      'Take 5 tennis balls (or rolled-up socks!).',
      'Toss the ball high, stretch your hitting arm, and see how many you can land straight inside the target box.',
      'Every direct hit on the helper target counts as a double bonus!'
    ],
    tips: '🌟 Keep your eyes glued to the bucket even after the ball leaves your hand!',
    difficulty: 'Intermediate',
    duration: '10 Mins'
  },
  {
    id: 'kangaroo-split',
    name: 'The Kangaroo Split-Step Jump',
    category: 'footwork',
    categoryLabel: 'Footwork Speed',
    icon: '🦘',
    ageGroup: 'Stamina & Acceleration',
    why: 'Split steps allow pro tennis players to change directions quickly. Fun kangaroo theme keeps feet light and responsive.',
    experienceReward: 15,
    steps: [
      'Line up behind your baseline or lawn yard strip in athletic posture.',
      'Bounce light and easy on the balls of your feet. Count to three: "1, 2, 3..."',
      'As the imaginary opponent strikes the ball, execute a tiny, springy jump with wide feet!',
      'Land soft like a feather, ready to sprint right or left like an athletic kangaroo!'
    ],
    tips: '🦘 Squeak your sneakers on the concrete or hop quietly on the grass to test your soft landings.',
    difficulty: 'Beginner',
    duration: '6 Mins'
  },
  {
    id: 'self-fed-bounce',
    name: 'Self-Fed Bounce and Strike',
    category: 'groundstrokes',
    categoryLabel: 'Groundstrokes',
    icon: '🥎',
    ageGroup: 'Midcourt Control',
    why: 'Teaches juniors how to drop and hit their own shot without requiring an expensive machine or feeder.',
    experienceReward: 20,
    steps: [
      'Stand sideways like a hero staring at your target court.',
      'Hold a tennis ball in your left hand, right next to your front leg.',
      'Drop the ball gently onto the ground (do not pick it up or toss it high).',
      'As it bounces up to your waist, initiate a clean, round-back swing to drive it over!'
    ],
    tips: '🥎 Try drop-feeding yourself 10 forehands, then 10 backhands in a row.',
    difficulty: 'Intermediate',
    duration: '8 Mins'
  },
  {
    id: 'trophy-toss',
    name: 'Trophy Position High Altitude Toss',
    category: 'serves',
    categoryLabel: 'Serves',
    icon: '🏆',
    ageGroup: 'Advanced Stars',
    why: 'Promotes an upright posture in service preparation to maximize hitting contact height and court coverage.',
    experienceReward: 30,
    steps: [
      'Step up to the edge of your court line. Put your feet in a balanced diagonal stance.',
      'Draw your racquet back slowly, pointing your elbow back. Non-dominant arm holds the ball up high like a bright torch 🔦.',
      'Lift the ball straight up in the sky with a straight arm.',
      'Keep your eyes on the ball peak while keeping your elbow raised in a high "Trophy Stand". Hold that beautiful pose for 2 seconds!'
    ],
    tips: '🏆 Try balancing a coin on your racquet frame during the toss to master smooth, non-jerky movements!',
    difficulty: 'Champion',
    duration: '10 Mins'
  }
];

interface DrillLibraryScreenProps {
  onAddPoints: (points: number) => void;
  onRecordPractice: () => void;
}

export default function DrillLibraryScreen({ onAddPoints, onRecordPractice }: DrillLibraryScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeDrill, setActiveDrill] = useState<DrillItem | null>(null);
  const [completedDrills, setCompletedDrills] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('junior_tennis_completed_drills');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  });
  const [isSuccessPlaying, setIsSuccessPlaying] = useState(false);

  const filteredDrills = KIDS_DRILLS_LIBRARY.filter((drill) => {
    const matchesSearch = drill.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          drill.why.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          drill.tips.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || drill.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCompleteDrill = (drill: DrillItem) => {
    if (!completedDrills.includes(drill.id)) {
      const updated = [...completedDrills, drill.id];
      setCompletedDrills(updated);
      try {
        localStorage.setItem('junior_tennis_completed_drills', JSON.stringify(updated));
      } catch (e) {}
    }
    
    // Add Points and track streak on parents scoreboard
    onAddPoints(drill.experienceReward);
    onRecordPractice();
    
    setIsSuccessPlaying(true);
    setTimeout(() => {
      setIsSuccessPlaying(false);
      setActiveDrill(null);
    }, 2800);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
      
      {/* Dynamic Header Greeting */}
      <div className="text-left space-y-1">
        <div className="flex items-center gap-1.5 text-[9px] font-black text-court-accent uppercase tracking-widest bg-court-accentSoft px-2.5 py-1 rounded-full w-max">
          <Sparkles className="w-3 h-3 animate-spin text-court-accent" />
          <span>Professional Junior Playbook</span>
        </div>
        <h2 className="text-xl font-black text-court-ink tracking-tight font-display">
          Active Drill Library
        </h2>
        <p className="text-xs font-semibold text-court-inkSoft leading-relaxed">
          Search and complete child-friendly, offline-friendly exercises approved by coaches. Perfect for backyards, living rooms, or flat walls!
        </p>
      </div>

      {/* Main Layout Area */}
      {!activeDrill ? (
        <div className="space-y-4">
          
          {/* Action Bar: Search & Category badging */}
          <div className="bg-court-card border border-black/5 rounded-2xl p-4 shadow-sm space-y-3">
            {/* Search Input */}
            <div className="relative">
              <input
                id="search-drills-input"
                type="text"
                placeholder="Search drills (e.g., jump, balloon, forehand)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-court-cardAlt border border-court-border rounded-xl pl-10 pr-4 py-2.5 text-xs font-bold text-court-ink placeholder-court-inkFaint focus:outline-none focus:ring-2 focus:ring-court-accent/20 transition-all"
              />
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-court-inkSoft" />
            </div>

            {/* Tags/Category Filters */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                { id: 'all', label: '🎾 All Drills' },
                { id: 'groundstrokes', label: '🤚 Groundstrokes' },
                { id: 'serves', label: '🏆 Serves' },
                { id: 'footwork', label: '🦘 Footwork' },
                { id: 'coordination', label: '🎈 Coordination' }
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 text-[10px] uppercase font-black rounded-lg border transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-court-accent text-white border-transparent shadow-sm'
                      : 'bg-court-cardAlt text-court-inkSoft border-court-border hover:bg-court-card'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Drill Cards Grid */}
          <div className="space-y-3">
            {filteredDrills.length > 0 ? (
              filteredDrills.map((drill) => {
                const isDone = completedDrills.includes(drill.id);
                return (
                  <div key={drill.id}>
                    <Card
                      onClick={() => setActiveDrill(drill)}
                      className="group border border-court-border relative hover:border-court-accent/40"
                    >
                      <div className="flex items-start gap-4">
                        {/* Drill Mascot Icon */}
                        <div className="w-12 h-12 rounded-2xl bg-court-cardAlt border border-court-border/70 flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-all shadow-inner">
                          {drill.icon}
                        </div>

                        {/* Details Area */}
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-[9px] uppercase font-black px-1.5 py-0.5 rounded-md ${
                              drill.difficulty === 'Beginner' 
                                ? 'bg-emerald-500/10 text-emerald-600'
                                : drill.difficulty === 'Intermediate'
                                ? 'bg-amber-500/10 text-amber-600'
                                : 'bg-purple-500/10 text-purple-600'
                            }`}>
                              {drill.difficulty}
                            </span>
                            <span className="text-[10px] text-court-inkFaint font-bold flex items-center gap-1">
                              <Timer className="w-3 h-3" /> {drill.duration}
                            </span>

                            {isDone && (
                              <span className="bg-court-good/10 text-court-good text-[8px] font-black uppercase px-1.5 py-0.5 rounded-md flex items-center gap-1 ml-auto">
                                <Check className="w-2.5 h-2.5 stroke-[3px]" /> Completed Today
                              </span>
                            )}
                          </div>

                          <h3 className="text-sm font-black text-court-ink tracking-tight font-display group-hover:text-court-accent transition-colors">
                            {drill.name}
                          </h3>

                          <p className="text-[11px] font-semibold text-court-inkSoft leading-relaxed line-clamp-2">
                            {drill.why}
                          </p>

                          <div className="flex items-center gap-3 pt-1">
                            <span className="text-[10px] font-black text-court-accent bg-court-accentSoft px-2 py-0.5 rounded-full uppercase tracking-wider">
                              +{drill.experienceReward} Junior XP
                            </span>
                            <span className="text-[10px] text-court-inkSoft font-bold">
                              {drill.ageGroup}
                            </span>
                          </div>
                        </div>

                        {/* Navigation indicator */}
                        <div className="self-center p-1 rounded-full group-hover:translate-x-0.5 transition-transform">
                          <ChevronRight className="w-4 h-4 text-court-inkFaint group-hover:text-court-accent" />
                        </div>
                      </div>
                    </Card>
                  </div>
                );
              })
            ) : (
              <div className="bg-court-card border border-court-border rounded-2xl p-8 text-center text-court-inkSoft text-xs font-bold">
                🎾 No custom drills found matching "{searchQuery}". Try selecting another category!
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Active Drill Detail View */
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-court-card border border-court-border rounded-3xl p-6 shadow-md text-left space-y-5 relative overflow-hidden"
        >
          {/* Floating confetti success overlay */}
          <AnimatePresence>
            {isSuccessPlaying && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-court-accent/95 backdrop-blur-sm z-50 flex flex-col items-center justify-center text-center p-6 text-white"
              >
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: [0.8, 1.1, 1] }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 rounded-full bg-white text-court-accent flex items-center justify-center text-3xl shadow-lg mb-4"
                >
                  🏆
                </motion.div>
                <h3 className="text-xl font-black uppercase tracking-wider">Drill Completed!</h3>
                <p className="text-sm font-bold text-white/95 mt-1 max-w-xs">
                  Awesome coaching work! You have successfully registered your play hours and minted <strong>+{activeDrill.experienceReward} XP</strong> to your score!
                </p>
                <div className="mt-4 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/20 text-xs font-black tracking-wider flex items-center gap-1">
                  <Flame className="w-4 h-4 fill-current animate-pulse text-amber-300" />
                  PRACTICE STREAK UPGRADED!
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Drill header details */}
          <div className="flex items-start justify-between gap-4 border-b border-court-border/40 pb-4">
            <div className="flex gap-3">
              <div className="w-14 h-14 rounded-2xl bg-court-cardAlt border border-court-border flex items-center justify-center text-3xl shadow-inner shrink-0 select-none">
                {activeDrill.icon}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="bg-court-accent font-black text-[9px] px-2 py-0.5 rounded-md text-white uppercase tracking-wider">
                    {activeDrill.categoryLabel}
                  </span>
                  <span className="text-[10px] text-court-inkSoft font-bold flex items-center gap-1">
                    <Timer className="w-3.5 h-3.5" /> {activeDrill.duration}
                  </span>
                </div>
                <h3 className="text-base font-black text-court-ink tracking-tight font-display">
                  {activeDrill.name}
                </h3>
              </div>
            </div>
            <button
              onClick={() => setActiveDrill(null)}
              className="text-xs font-black text-court-inkSoft hover:text-court-accent uppercase bg-court-cardAlt hover:bg-court-accentSoft border border-court-border hover:border-court-accent/20 px-3 py-1.5 rounded-xl transition-all select-none"
            >
              Back
            </button>
          </div>

          {/* Motivation Insight */}
          <div className="bg-court-accentSoft/30 border border-court-accent/15 rounded-2xl p-4 space-y-1">
            <span className="text-[10px] font-black uppercase text-court-accent tracking-widest block">
              Why coaches recommend this drill:
            </span>
            <p className="text-xs font-bold text-court-ink leading-relaxed">
              {activeDrill.why}
            </p>
          </div>

          {/* Guided Steps Playbook */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-extrabold text-court-ink uppercase tracking-wider">
              🎮 Step-by-Step Playbook for Kids:
            </h4>
            
            <div className="space-y-2.5">
              {activeDrill.steps.map((step, index) => (
                <div key={index} className="flex gap-3 bg-court-cardAlt p-3 rounded-xl border border-court-border/70 text-left">
                  <div className="w-6 h-6 rounded-full bg-court-ink text-white flex items-center justify-center font-black text-xs shrink-0 select-none">
                    {index + 1}
                  </div>
                  <p className="text-xs font-bold text-court-inkSoft mt-0.5 leading-relaxed">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Tips from the Pro */}
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-4">
            <span className="text-[10px] font-black uppercase text-amber-700 tracking-widest block">
              💡 Secret Pro Strategy Hint:
            </span>
            <p className="text-xs font-bold text-court-ink mt-1 italic">
              {activeDrill.tips}
            </p>
          </div>

          {/* Complete Active Task Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => handleCompleteDrill(activeDrill)}
              className="flex-1 bg-court-accent hover:bg-court-accent/90 text-white font-black py-4 rounded-xl text-xs uppercase tracking-wider text-center cursor-pointer shadow-sm active:scale-95 transition-all select-none"
            >
              🏁 I Finished Practicing! Claim +{activeDrill.experienceReward} XP
            </button>
            <button
              type="button"
              onClick={() => setActiveDrill(null)}
              className="bg-court-cardAlt hover:bg-court-card border border-court-border hover:border-court-ink/10 text-court-inkSoft text-xs font-black py-4 px-6 rounded-xl uppercase tracking-wider transition-all select-none"
            >
              Explore Drills
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
