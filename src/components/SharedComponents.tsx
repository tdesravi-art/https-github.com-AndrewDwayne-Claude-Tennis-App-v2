/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Card({ children, className = '', onClick }: CardProps) {
  const Component = onClick ? 'button' : 'div';
  return (
    <Component
      onClick={onClick}
      className={`bg-court-card border border-black/5 rounded-3xl p-6 text-left shadow-sm transition-all duration-200 ${
        onClick ? 'cursor-pointer hover:shadow-md hover:scale-[1.01] active:scale-[0.99] w-full focus:outline-none focus:ring-2 focus:ring-court-accent/25' : ''
      } ${className}`}
    >
      {children}
    </Component>
  );
}

interface ButtonProps {
  label: string;
  onClick: () => void;
  kind?: 'primary' | 'secondary' | 'accent' | 'success';
  disabled?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export function Button({
  label,
  onClick,
  kind = 'primary',
  disabled,
  className = '',
  icon,
}: ButtonProps) {
  const getStyles = () => {
    switch (kind) {
      case 'primary':
        return 'bg-court-accent text-white hover:bg-court-accent/90 disabled:bg-court-accent/50 focus:ring-court-accent/30';
      case 'secondary':
        return 'bg-court-cardAlt text-court-ink border border-black/5 hover:bg-court-cardAlt/80 disabled:opacity-50 focus:ring-court-ink/10';
      case 'accent':
        return 'bg-court-brand text-white hover:bg-court-brandDeep disabled:bg-court-brand/50 focus:ring-court-brand/30';
      case 'success':
        return 'bg-court-good text-white hover:bg-court-good/90 disabled:opacity-50 focus:ring-court-good/30';
      default:
        return 'bg-court-accent text-white hover:bg-court-accent/90';
    }
  };

  return (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`h-13 px-6 rounded-xl font-bold flex items-center justify-center gap-2 cursor-pointer transition-all duration-150 focus:outline-none focus:ring-2 disabled:cursor-not-allowed ${getStyles()} ${className}`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

interface ProgressBarProps {
  value: number;
  max?: number;
}

export function ProgressBar({ value, max = 100 }: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className="w-full bg-court-cardAlt h-3.5 rounded-full overflow-hidden border border-court-border/40">
      <motion.div
        className="bg-court-accent h-full rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
    </div>
  );
}

interface ScoreRingProps {
  score: number;
}

export function ScoreRing({ score }: ScoreRingProps) {
  const size = 100;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="var(--color-court-cardAlt)"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="stroke-court-cardAlt"
        />
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="var(--color-court-accent)"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: 'easeOut' }}
          strokeLinecap="round"
        />
      </svg>
      {/* Label overlay */}
      <div className="absolute flex flex-col items-center justify-center text-center">
        <span className="text-2xl font-extrabold text-court-ink tracking-tight select-none">
          {score}
        </span>
        <span className="text-[10px] uppercase tracking-wider font-bold text-court-inkFaint select-none">
          / 100
        </span>
      </div>
    </div>
  );
}
