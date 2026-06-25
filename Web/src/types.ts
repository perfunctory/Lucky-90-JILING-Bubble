export type GameMode = 'classic' | 'time_attack' | 'boss_challenge' | 'zen';

export type TabType = 'play' | 'modes' | 'skins' | 'leaders' | 'upgrades' | 'profile';

export interface CandyTier {
  tier: number;
  name: string;
  colorClass: string;
  borderClass: string;
  points: number;
  icon: string;
  size: number; // in pixels
}

export interface BubbleEntity {
  id: string;
  tier: number;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  vx: number;
  vy: number;
  radius: number;
  isPopping?: boolean;
}

export interface ParticleEntity {
  id: string;
  x: number;
  y: number;
  color: string;
  size: number;
  vx: number;
  vy: number;
  alpha: number;
}

export interface SkinItem {
  id: string;
  name: string;
  description: string;
  colorClass: string;
  icon: string;
  bonusText: string;
  price: number;
  unlocked: boolean;
  equipped: boolean;
}

export interface LeaderboardUser {
  rank: number;
  username: string;
  score: string;
  avatarUrl: string;
  streak: number;
  trend: 'up' | 'down' | 'same';
  isUser?: boolean;
}

export interface UpgradeItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  level: number;
  maxLevel: number;
  cost: number;
  effect: string;
}

export interface ClaimRecord {
  id: string;
  title: string;
  reward: string;
  date: string;
  category: 'Daily Quest' | 'Daily Login' | 'Boss Defeat' | 'Welcome Gift';
}
