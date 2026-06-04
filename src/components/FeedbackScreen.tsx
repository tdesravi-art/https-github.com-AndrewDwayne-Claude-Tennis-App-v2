/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, AlertTriangle, ArrowRight, BookOpen, Star, RefreshCw, Zap, Eye, Activity } from 'lucide-react';
import { THEME } from '../Theme';
import { MOCK_REVIEWS, MOCK_DRILLS } from '../dataStore';
import { Card, ScoreRing, Button } from './SharedComponents';
import { StrokeType } from '../types';

interface FeedbackScreenProps {
  strokeType: StrokeType;
  onReturnHome: () => void;
}

export default function FeedbackScreen({ strokeType, onReturnHome }: FeedbackScreenProps) {
  const [blendFactor, setBlendFactor] = useState<number>(0.0); // 0.0 = Junior Swing, 1.0 = textbook Master
  const evaluation = MOCK_REVIEWS[strokeType] || MOCK_REVIEWS.forehand;
  const linkedDrill = MOCK_DRILLS[evaluation.drillId];

  // Helper to colorize specific bar metrics
  const getScoreColor = (score: number) => {
    if (score >= 8) return 'bg-court-good';
    if (score >= 6) return 'bg-court-accent';
    return 'bg-amber-600';
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="space-y-6"
      >
        {/* Verification complete bar */}
        <div className="bg-court-card border border-court-border rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6 shadow-sm">
          <div className="shrink-0">
            <ScoreRing score={evaluation.overall} />
          </div>
          <div className="text-center sm:text-left space-y-1">
            <span className="bg-court-accentSoft text-court-accent px-2.5 py-0.5 text-[10px] font-extrabold rounded-full uppercase tracking-wider">
              Verification Verified
            </span>
            <h2 className="text-2xl font-black text-court-ink font-display">
              Junior {evaluation.stroke} Review
            </h2>
            <p className="text-[11px] font-semibold text-court-inkFaint tracking-wide">
              Smart Coach Engine ID: #ANALYZE_3.5_SECURE
            </p>
          </div>
        </div>

        {/* Biometrics breakdown */}
        <div>
          <h3 className="text-sm font-extrabold text-court-ink uppercase tracking-wider mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-court-accent" />
            <span>Form Metric Breakdown</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {evaluation.breakdown.map((item, idx) => (
              <div key={idx} className="bg-court-cardAlt border border-court-border rounded-xl p-4 flex flex-col justify-between">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-extrabold text-court-inkSoft uppercase tracking-wider">{item.label}</span>
                  <span className="text-sm font-black text-court-ink">{item.score} <span className="text-court-inkFaint font-medium text-xs">/ 10</span></span>
                </div>
                {/* Visual Bar Indicator */}
                <div className="w-full bg-court-border/30 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${getScoreColor(item.score)}`}
                    style={{ width: `${item.score * 10}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 1. Biomechanical Motion Skeleton Diagnostic Overlay */}
        <div className="bg-court-card border border-black/5 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-court-border/40 pb-3">
            <div>
              <span className="bg-court-accentSoft text-court-accent px-2 py-0.5 text-[9px] font-black rounded-full uppercase tracking-wider">
                Interactive Lab Module
              </span>
              <h3 className="text-base font-black text-court-ink tracking-tight font-display mt-0.5">
                Biomechanical Form Alignment Mesh
              </h3>
            </div>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setBlendFactor(0.0)}
                className={`px-2.5 py-1 text-[10px] font-extrabold uppercase rounded-lg border tracking-wide transition-all ${
                  blendFactor === 0.0
                    ? 'bg-court-accent text-white border-transparent'
                    : 'bg-court-cardAlt text-court-inkSoft border-court-border hover:bg-court-card'
                }`}
              >
                Junior Swing
              </button>
              <button
                type="button"
                onClick={() => setBlendFactor(1.0)}
                className={`px-2.5 py-1 text-[10px] font-extrabold uppercase rounded-lg border tracking-wide transition-all ${
                  blendFactor === 1.0
                    ? 'bg-court-brand text-white border-transparent'
                    : 'bg-court-cardAlt text-court-inkSoft border-court-border hover:bg-court-card'
                }`}
              >
                Champion Model
              </button>
            </div>
          </div>

          {/* SVG Skeleton Layout Graph */}
          <div className="bg-court-cardAlt rounded-2xl p-4 flex flex-col items-center justify-center relative border border-court-border overflow-hidden min-h-[240px]">
            {/* Legend Indicators */}
            <div className="absolute top-3 left-3 flex flex-col gap-1 text-[10px] font-bold tracking-tight">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-court-accent" />
                <span className="text-court-inkSoft">Orange: Captured Junior Path</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-court-brand" />
                <span className="text-court-inkSoft">Green: Textbook Standard</span>
              </div>
            </div>

            {/* Live Status Overlay */}
            <div className="absolute top-3 right-3 bg-white/75 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-wide border border-black/5">
              {blendFactor === 0.0 && <span className="text-court-accent">Junior's Angle Profile</span>}
              {blendFactor === 1.0 && <span className="text-court-brand">Textbook Pro Profile</span>}
              {blendFactor > 0.0 && blendFactor < 1.0 && <span className="text-court-inkSoft">Comparison Blend: {(blendFactor * 100).toFixed(0)}%</span>}
            </div>

            {/* Dynamic Morphing Skeleton Grid */}
            <div className="w-full max-w-[280px] aspect-[4/3] relative flex items-center justify-center">
              <svg viewBox="0 0 300 220" className="w-full h-full select-none overflow-visible">
                {/* Tennis court net vector in background */}
                <line x1="0" y1="180" x2="300" y2="180" stroke="rgba(27,42,32,0.15)" strokeWidth="3" />
                <line x1="0" y1="120" x2="300" y2="120" stroke="rgba(27,42,32,0.06)" strokeWidth="1.5" strokeDasharray="3,3" />

                {/* Draw Textbook Champion Target Path (Dotted overlay in tennis green) */}
                <g opacity={0.3}>
                  {/* Spine/Anatomy of Pro model */}
                  <line x1="160" y1="60" x2="160" y2="130" stroke="var(--color-court-brand)" strokeWidth="2.5" />
                  <line x1="160" y1="130" x2="140" y2="180" stroke="var(--color-court-brand)" strokeWidth="2.5" />
                  <line x1="160" y1="130" x2="180" y2="180" stroke="var(--color-court-brand)" strokeWidth="2.5" />
                  {/* Lead Hitting arm of Pro model (smooth full extension) */}
                  <line x1="160" y1="75" x2="130" y2="100" stroke="var(--color-court-brand)" strokeWidth="3" />
                  <line x1="130" y1="100" x2="105" y2="130" stroke="var(--color-court-brand)" strokeWidth="3" />
                  <line x1="105" y1="130" x2="70" y2="155" stroke="var(--color-court-brand)" strokeWidth="3.5" />
                  {/* Circle points */}
                  <circle cx="160" cy="50" r="10" fill="var(--color-court-brand)" />
                  <circle cx="160" cy="75" r="5" fill="var(--color-court-brand)" />
                  <circle cx="130" cy="100" r="4.5" fill="var(--color-court-brand)" />
                  <circle cx="105" cy="130" r="4.5" fill="var(--color-court-brand)" />
                </g>

                {/* Calculate Intercept Blends dynamically based on blendFactor */}
                {(() => {
                  const hipX = 160;
                  const hipY = 130;
                  const headX = 160;
                  const headY = 50;

                  // Define joints depending on stroke class
                  const actElbow = strokeType === 'serve' ? { x: 195, y: 70 } : strokeType === 'backhand' ? { x: 140, y: 110 } : { x: 142, y: 115 };
                  const txtElbow = strokeType === 'serve' ? { x: 210, y: 55 } : strokeType === 'backhand' ? { x: 130, y: 100 } : { x: 130, y: 100 };

                  const actWrist = strokeType === 'serve' ? { x: 210, y: 115 } : strokeType === 'backhand' ? { x: 115, y: 140 } : { x: 120, y: 142 };
                  const txtWrist = strokeType === 'serve' ? { x: 245, y: 40 } : strokeType === 'backhand' ? { x: 105, y: 130 } : { x: 105, y: 130 };

                  const actRacketTip = strokeType === 'serve' ? { x: 240, y: 150 } : strokeType === 'backhand' ? { x: 80, y: 175 } : { x: 92, y: 180 };
                  const txtRacketTip = strokeType === 'serve' ? { x: 285, y: 15 } : strokeType === 'backhand' ? { x: 70, y: 155 } : { x: 70, y: 155 };

                  // Linear interpolator helper
                  const lerp = (v1: number, v2: number) => v1 * (1 - blendFactor) + v2 * blendFactor;

                  const elbowX = lerp(actElbow.x, txtElbow.x);
                  const elbowY = lerp(actElbow.y, txtElbow.y);
                  const wristX = lerp(actWrist.x, txtWrist.x);
                  const wristY = lerp(actWrist.y, txtWrist.y);
                  const racketX = lerp(actRacketTip.x, txtRacketTip.x);
                  const racketY = lerp(actRacketTip.y, txtRacketTip.y);

                  const displayAngle = strokeType === 'serve'
                    ? lerp(62, 95).toFixed(0)
                    : strokeType === 'backhand'
                    ? lerp(112, 120).toFixed(0)
                    : lerp(58, 80).toFixed(0);

                  const angleLabel = strokeType === 'serve' ? 'Elbow Trophy Angle' : strokeType === 'backhand' ? 'Knee Compression' : 'Shoulder Rotation';

                  return (
                    <g>
                      {/* Active Blended Skeleton segments */}
                      <line x1="160" y1="75" x2={hipX} y2={hipY} stroke="var(--color-court-ink)" strokeWidth="3" />
                      <line x1={hipX} y1={hipY} x2="140" y2="180" stroke="var(--color-court-ink)" strokeWidth="3" />
                      <line x1={hipX} y1={hipY} x2="180" y2="180" stroke="var(--color-court-ink)" strokeWidth="3" />

                      {/* Arm segments */}
                      <line x1="160" y1="75" x2={elbowX} y2={elbowY} stroke="var(--color-court-ink)" strokeWidth="3.5" />
                      <line x1={elbowX} y1={elbowY} x2={wristX} y2={wristY} stroke="var(--color-court-ink)" strokeWidth="3.5" />

                      {/* Blended Racket Shaft line */}
                      <line
                        x1={wristX}
                        y1={wristY}
                        x2={racketX}
                        y2={racketY}
                        stroke="var(--color-court-accent)"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />

                      {/* Virtual tennis ball trajectory arc indicator */}
                      <circle cx="100" cy="110" r="8" fill="var(--color-court-lime)" className="shadow-sm" stroke="#fff" strokeWidth="1.5" />
                      <path d="M 60,150 A 60,60 0 0,1 100,110" fill="none" stroke="var(--color-court-lime)" strokeWidth="2" strokeDasharray="4,4" />

                      {/* Joint Node Circles */}
                      <circle cx={headX} cy={headY} r="11" fill="var(--color-court-ink)" />
                      <circle cx="160" cy="75" r="5.5" fill="var(--color-court-accent)" />
                      <circle cx={elbowX} cy={elbowY} r="5.5" fill="var(--color-court-accent)" />
                      <circle cx={wristX} cy={wristY} r="5.5" fill="var(--color-court-accent)" />

                      {/* Live visual angle callout arc */}
                      <g transform={`translate(${elbowX - 25}, ${elbowY - 25})`}>
                        <rect x="-10" y="-12" width="75" height="18" rx="6" fill="var(--color-court-ink)" />
                        <text x="27.5" y="0" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold">
                          {angleLabel}: {displayAngle}°
                        </text>
                      </g>
                    </g>
                  );
                })()}
              </svg>
            </div>
          </div>

          {/* Morph controls and alignment instruction context */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-[11px] font-extrabold text-court-inkSoft">
              <span className="uppercase tracking-wide">🖥️ Drag slider to morph model comparison</span>
              <span className="text-court-accent font-black">Interactive Match Angle</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-extrabold text-court-accent select-none">Junior</span>
              <input
                type="range"
                min="0.0"
                max="1.0"
                step="0.01"
                value={blendFactor}
                onChange={(e) => setBlendFactor(parseFloat(e.target.value))}
                className="flex-1 accent-court-accent cursor-pointer h-2 bg-court-cardAlt rounded-full appearance-none border border-court-border"
              />
              <span className="text-xs font-extrabold text-court-brand select-none"> Textbook Pro</span>
            </div>
            <p className="text-[10px] font-semibold text-court-inkSoft leading-relaxed bg-court-cardAlt p-2.5 rounded-xl border border-court-border/40 text-center">
              💡 <strong>Coach Tip:</strong> Notice how dragging the slider to the textbook pro model elevates the elbow joint and extends the mechanical strike plane. Focus on this stretch during your next drill!
            </p>
          </div>
        </div>

        {/* Form Feedback Cards */}
        <div className="space-y-3">
          <h3 className="text-sm font-extrabold text-court-ink uppercase tracking-wider mb-1">
            Form Feedback
          </h3>

          {/* Positives */}
          <Card className="border-l-4 border-l-court-good">
            <div className="flex gap-3 items-start">
              <div className="p-1 px-1.5 bg-court-good/10 text-court-good rounded-lg shrink-0 mt-0.5 font-bold text-xs">
                ✓
              </div>
              <div>
                <h4 className="text-xs font-extrabold text-court-ink uppercase tracking-wider">What Looked Great</h4>
                <p className="text-sm font-semibold text-court-inkSoft leading-relaxed mt-1">
                  {evaluation.good}
                </p>
              </div>
            </div>
          </Card>

          {/* Build points */}
          <Card className="border-l-4 border-l-court-accent">
            <div className="flex gap-3 items-start">
              <div className="p-1 px-1.5 bg-court-accentSoft text-court-accent rounded-lg shrink-0 mt-0.5 font-bold text-xs">
                ⌥
              </div>
              <div>
                <h4 className="text-xs font-extrabold text-court-ink uppercase tracking-wider">What to Improve</h4>
                <p className="text-sm font-semibold text-court-inkSoft leading-relaxed mt-1">
                  {evaluation.improve}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Prescribed Training Drill */}
        {linkedDrill && (
          <div className="space-y-3">
            <h3 className="text-sm font-extrabold text-court-ink uppercase tracking-wider mb-1">
              Prescribed Practice Formula
            </h3>
            <div className="bg-court-brand text-white rounded-2xl p-6 shadow-md border border-white/5 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-court-lime text-[11px] font-black uppercase tracking-widest bg-white/10 px-2.5 py-1 rounded-full">
                  ⚡ {linkedDrill.focus}
                </span>
                <span className="text-white/70 text-xs font-extrabold flex items-center gap-1">
                  ⏱️ {linkedDrill.time}
                </span>
              </div>

              <div>
                <h4 className="text-xl font-extrabold tracking-tight font-display text-white">
                  {linkedDrill.name}
                </h4>
                <p className="text-xs text-white/80 leading-relaxed font-semibold mt-1">
                  {linkedDrill.why}
                </p>
              </div>

              {/* Progress Steps */}
              <div className="border-t border-white/10 pt-4 space-y-3">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-court-lime">
                  Step-by-Step Playbook
                </span>
                <div className="space-y-2">
                  {linkedDrill.steps.map((step, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <div className="w-5.5 h-5.5 rounded-full bg-white/10 text-court-lime flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">
                        {idx + 1}
                      </div>
                      <p className="text-sm text-white/90 font-medium leading-relaxed">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-court-brandDeep/40 border border-white/5 rounded-xl p-3 flex justify-between items-center">
                <span className="text-xs font-bold text-white/90">Completion Reward:</span>
                <span className="text-xs font-black text-court-lime uppercase tracking-wider flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>+{linkedDrill.points} Junior XP Points</span>
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Action button */}
        <div className="pt-4">
          <Button
            label="Save Analysis & Open Dashboard"
            onClick={onReturnHome}
            kind="primary"
            className="w-full text-base font-bold select-none"
            icon={<ArrowRight className="w-4 h-4" />}
          />
        </div>
      </motion.div>
    </div>
  );
}
