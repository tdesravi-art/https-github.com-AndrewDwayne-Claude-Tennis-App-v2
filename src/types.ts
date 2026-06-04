/**
 * SPDX-License-Identifier: Apache-2.0
 */

export type StrokeType = 'forehand' | 'backhand' | 'serve';

export interface PlayerInfo {
  id: string;
  name: string;
  age: number;
  skill: string;
  hand: string;
  goal: string;
  level: string;
  points: number;
  nextLevelPoints: number;
}

export interface Drill {
  id: string;
  name: string;
  focus: string;
  why: string;
  steps: string[];
  time: string;
  points: number;
}

export interface ReviewBreakdown {
  label: string;
  score: number;
}

export interface Review {
  stroke: string;
  overall: number;
  breakdown: ReviewBreakdown[];
  good: string;
  improve: string;
  focus: string;
  drillId: string;
}

export interface ParentView {
  linkedChild: string;
  frequency: string;
  highlight: string;
  focus: string;
  shoutout: string;
}
