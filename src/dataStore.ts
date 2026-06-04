/**
 * SPDX-License-Identifier: Apache-2.0
 */

import { PlayerInfo, Drill, Review, ParentView } from './types';

export const MOCK_PLAYER: PlayerInfo = {
  id: 'kid_user_101',
  name: 'Junior Player',
  age: 11,
  skill: 'Intermediate',
  hand: 'Right-handed',
  goal: 'Better forehand & high consistent serve',
  level: 'Rising Player',
  points: 140,
  nextLevelPoints: 300
};

export const MOCK_DRILLS: Record<string, Drill> = {
  'early-prep': {
    id: 'early-prep',
    name: 'Early Racket Prep Drill',
    focus: 'Forehand · Preparation',
    why: 'This helps you prepare earlier so your swing is smoother and never feels rushed.',
    steps: [
      'Start in athletic ready position with light split-steps.',
      'Turn your shoulders completely as soon as the ball leaves the feeder.',
      'Set your racket back all the way before the ball bounces.',
      'Swing fluidly through the line and recover to center.'
    ],
    time: '5 minutes',
    points: 10
  },
  'front-contact': {
    id: 'front-contact',
    name: 'Contact-Out-Front Drill',
    focus: 'Backhand · Alignment',
    why: 'Hitting out in front gives you maximum power and prevents injuring your wrist.',
    steps: [
      'Set up in a closed stance as the ball approaches.',
      'Step forward with your leading foot (right foot for right-handers).',
      'Extend your arms to contact the ball 6-12 inches ahead of your front hip.',
      'Maintain strong wrists and follow through over your shoulder.'
    ],
    time: '8 minutes',
    points: 15
  },
  'elbow-trophy': {
    id: 'elbow-trophy',
    name: 'Trophy Position Master Drill',
    focus: 'Serve · Biomechanics',
    why: 'Keeping the elbow high creates a wider mechanical lever for massive power and spin.',
    steps: [
      'Toss the ball slightly in front of you and high enough to stretch.',
      'As you toss, raise your non-dominant hand and bend your elbow to the "trophy position".',
      'Keep your elbow pointed backward and high, do not tuck it in.',
      'Explode upward, striking at full extension and snapping the wrist.'
    ],
    time: '10 minutes',
    points: 20
  }
};

export const MOCK_REVIEWS: Record<string, Review> = {
  forehand: {
    stroke: 'Forehand',
    overall: 72,
    breakdown: [
      { label: 'Setup', score: 8 },
      { label: 'Footwork', score: 6 },
      { label: 'Contact', score: 7 },
      { label: 'Follow-Through', score: 8 }
    ],
    good: 'Great shoulder turn before contact — your upper body is loading nicely with smooth body rotation.',
    improve: 'Your racket preparation is a fraction of a second late, which makes the swing feel rushed on quicker balls.',
    focus: 'Prepare your racket earlier — set it fully back before the ball bounces.',
    drillId: 'early-prep'
  },
  backhand: {
    stroke: 'Backhand',
    overall: 81,
    breakdown: [
      { label: 'Setup', score: 8 },
      { label: 'Footwork', score: 7 },
      { label: 'Contact', score: 9 },
      { label: 'Follow-Through', score: 8 }
    ],
    good: 'Terrific high-to-low takeback that brushes upward to create a very safe, heavy topspin arc.',
    improve: 'You sometimes step wide instead of stepping into the line of the ball, forcing an arm-only swing.',
    focus: 'Commit your weight forward on your front foot so the power comes from your torso.',
    drillId: 'front-contact'
  },
  serve: {
    stroke: 'Serve',
    overall: 65,
    breakdown: [
      { label: 'Toss Height', score: 9 },
      { label: 'Trophy Alignment', score: 5 },
      { label: 'Lever Extension', score: 6 },
      { label: 'Wrist Snap', score: 6 }
    ],
    good: 'Brilliant tossing control. The ball is consistently high and peaks right in your ideal hitting zone.',
    improve: 'Your hitting elbow drops as the ball descends, which drains the swing of upward leverage.',
    focus: 'Maintain the trophy posture longer. Imagine reaching up to scratch your back before exploding.',
    drillId: 'elbow-trophy'
  }
};

export const MOCK_PARENT_VIEW: ParentView = {
  linkedChild: 'Junior Player',
  frequency: 'Weekly Summary',
  highlight: 'Forehand setup accuracy improved from 6/10 to 8/10 this week with early rackets back.',
  focus: 'Focus on early racket preparation and wrist relaxation before the ball bounces.',
  shoutout: 'I noticed how much earlier you are preparing before the ball gets to you. Keep building that elite habit! Your focus on the prep was incredible, Junior!'
};
