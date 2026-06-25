import React from 'react';
import { sfx } from '../lib/audio';

interface ProfileTabProps {
  level: number;
  xp: number;
  maxXp: number;
  coins: number;
  streakCount: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenGuide: () => void;
  onOpenSettings: () => void;
  onOpenStreak: () => void;
  onOpenClaimHistory: () => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({
  level,
  xp,
  maxXp,
  coins,
  streakCount,
  soundEnabled,
  onToggleSound,
  onOpenGuide,
  onOpenSettings,
  onOpenStreak,
  onOpenClaimHistory,
}) => {
  const xpPercent = Math.min(100, Math.max(0, (xp / maxXp) * 100));

  const triggerTestHaptic = () => {
    sfx.pop(1.4);
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try {
        navigator.vibrate([20, 30, 20]);
      } catch {
        // ignore haptic error
      }
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pt-24 pb-28 space-y-5 select-none animate-fadeIn">
      {/* Page Title */}
      <div className="text-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-black text-[#b60059] tracking-tight">Player Profile & Menu</h2>
        <p className="text-xs sm:text-sm text-[#5c3f46] opacity-85 mt-1 font-medium">
          Manage your popping synergy, sound settings, and gameplay guides
        </p>
      </div>

      {/* Hero Profile Card */}
      <div className="glossy-bubble bg-gradient-to-br from-[#ff2e95] via-[#e30071] to-[#b60059] rounded-3xl p-6 text-white shadow-[0_15px_35px_rgba(186,0,92,0.3)] border-2 border-white/50 relative overflow-hidden">
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/20 backdrop-blur-md border-2 border-white/60 flex items-center justify-center text-3xl sm:text-4xl shadow-inner transform -rotate-3 hover:rotate-0 transition-transform">
            👑
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="bg-amber-300 text-[#8e4e00] text-[10px] font-black uppercase px-2 py-0.5 rounded-full shadow-sm">
                VIP Popper
              </span>
              <span className="text-xs text-white/80 font-bold">iOS Native Ready</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight truncate mt-0.5">Sugar Pop Master</h3>
            <p className="text-xs text-pink-100 opacity-90 truncate">Level {level} Candy Alchemist</p>
          </div>
        </div>

        {/* XP Progress Bar */}
        <div className="mt-6 relative z-10">
          <div className="flex justify-between text-xs font-bold mb-1.5 px-1 text-pink-100">
            <span>XP PROGRESS TO LVL {level + 1}</span>
            <span>{xp} / {maxXp} XP</span>
          </div>
          <div className="w-full bg-black/25 h-3 rounded-full overflow-hidden p-0.5 border border-white/30">
            <div
              className="bg-gradient-to-r from-amber-300 to-white h-full rounded-full transition-all duration-500 shadow-[0_0_12px_#fff]"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
        </div>

        {/* Quick Stats Grid inside card */}
        <div className="grid grid-cols-2 gap-3 mt-5 pt-5 border-t border-white/20 relative z-10">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 border border-white/20 flex items-center gap-3">
            <span className="text-2xl animate-bounce">🪙</span>
            <div>
              <p className="text-[10px] text-pink-100 uppercase font-black">Sugar Coins</p>
              <p className="text-lg font-black tracking-tight">{coins.toLocaleString()}</p>
            </div>
          </div>
          <div
            onClick={() => {
              sfx.tap();
              onOpenStreak();
            }}
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 border border-white/20 flex items-center gap-3 cursor-pointer hover:bg-white/20 active:scale-98 transition-all"
          >
            <span className="text-2xl animate-pulse">🔥</span>
            <div>
              <p className="text-[10px] text-amber-200 uppercase font-black">Daily Streak</p>
              <p className="text-lg font-black tracking-tight">{streakCount} Days</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Menu List */}
      <div className="space-y-3 pt-2">
        {/* Daily Streak Banner Card */}
        <div
          onClick={() => {
            sfx.tap();
            onOpenStreak();
          }}
          className="glossy-bubble bg-gradient-to-r from-amber-500 via-orange-500 to-[#ff2e95] rounded-2xl p-4 flex items-center justify-between text-white shadow-md cursor-pointer border-2 border-amber-200/60 hover:scale-[1.01] active:scale-[0.99] transition-all"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center text-2xl shadow-inner">
              🎁
            </div>
            <div>
              <h4 className="font-black text-base sm:text-lg">Daily Login Rewards</h4>
              <p className="text-xs text-amber-100 font-medium">View your consistency streak & claim daily Sugar Coins</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-2xl font-black">chevron_right</span>
        </div>

        {/* Audio & Haptics Settings Card */}
        <div className="bg-[#fff7f9] rounded-2xl p-5 border-2 border-pink-200/80 shadow-sm space-y-4">
          <h4 className="font-black text-sm text-[#8e4e00] uppercase tracking-wider flex items-center gap-2">
            <span className="material-symbols-outlined text-base">tune</span>
            <span>Sensory Experience</span>
          </h4>

          <div className="flex items-center justify-between py-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-pink-100 text-[#b60059] flex items-center justify-center font-black">
                <span className="material-symbols-outlined">{soundEnabled ? 'volume_up' : 'volume_off'}</span>
              </div>
              <div>
                <p className="font-bold text-sm text-gray-900">Realistic Web Audio SFX</p>
                <p className="text-xs text-gray-500">Liquid bubble pops & combo chime sweeps</p>
              </div>
            </div>
            <button
              onClick={() => {
                sfx.tap();
                onToggleSound();
              }}
              className={`px-4 py-2 rounded-full font-black text-xs transition-all cursor-pointer border ${
                soundEnabled
                  ? 'bg-[#b60059] text-white border-pink-700 shadow-md'
                  : 'bg-gray-200 text-gray-600 border-gray-300'
              }`}
            >
              {soundEnabled ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="flex items-center justify-between py-1 border-t border-pink-100 pt-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 text-[#8e4e00] flex items-center justify-center font-black">
                <span className="material-symbols-outlined">vibration</span>
              </div>
              <div>
                <p className="font-bold text-sm text-gray-900">Hyper-Tactile Haptics</p>
                <p className="text-xs text-gray-500">Physical haptic vibrations on bubble pops (iOS/Android)</p>
              </div>
            </div>
            <button
              onClick={triggerTestHaptic}
              className="px-3.5 py-1.5 rounded-full bg-amber-500 hover:bg-amber-600 active:scale-95 text-white font-black text-xs shadow-sm cursor-pointer border border-amber-400 flex items-center gap-1"
            >
              <span>Test Vibrate</span>
            </button>
          </div>
        </div>

        {/* Reward Claim History Card */}
        <div
          onClick={() => {
            sfx.tap();
            onOpenClaimHistory();
          }}
          className="bg-white rounded-2xl p-4.5 border-2 border-amber-200 shadow-sm flex items-center justify-between cursor-pointer hover:bg-amber-50/50 active:scale-[0.99] transition-all"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-amber-100 text-[#8e4e00] flex items-center justify-center text-xl font-black">
              📜
            </div>
            <div>
              <h4 className="font-black text-base text-gray-900">Reward Claim History</h4>
              <p className="text-xs text-gray-500 font-medium">Review all Sugar Coins & daily quest rewards claimed</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-gray-400 font-bold">arrow_forward</span>
        </div>

        {/* Game Guide & Tutorial Card */}
        <div
          onClick={() => {
            sfx.tap();
            onOpenGuide();
          }}
          className="bg-white rounded-2xl p-4.5 border-2 border-pink-200 shadow-sm flex items-center justify-between cursor-pointer hover:bg-pink-50/50 active:scale-[0.99] transition-all"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-pink-100 text-[#b60059] flex items-center justify-center text-xl font-black">
              📖
            </div>
            <div>
              <h4 className="font-black text-base text-gray-900">Game Mechanics & Guide</h4>
              <p className="text-xs text-gray-500 font-medium">Learn how bubble physics merging and coin yields work</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-gray-400 font-bold">arrow_forward</span>
        </div>

        {/* Settings & Reset Data Card */}
        <div
          onClick={() => {
            sfx.tap();
            onOpenSettings();
          }}
          className="bg-white rounded-2xl p-4.5 border border-gray-200 shadow-sm flex items-center justify-between cursor-pointer hover:bg-gray-50 active:scale-[0.99] transition-all"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-gray-100 text-gray-600 flex items-center justify-center text-xl">
              ⚙️
            </div>
            <div>
              <h4 className="font-bold text-base text-gray-800">Advanced Storage & Reset</h4>
              <p className="text-xs text-gray-500">Inspect localStorage keys or reset game records</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-gray-400 font-bold">settings</span>
        </div>
      </div>
    </div>
  );
};
