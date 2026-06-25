import React from 'react';
import { sfx } from '../lib/audio';

interface DailyStreakModalProps {
  isOpen: boolean;
  onClose: () => void;
  streakCount: number;
  claimedToday: boolean;
  onClaimConsistencyBonus: (amount: number) => void;
}

const STREAK_REWARDS = [150, 300, 500, 750, 1000, 1500, 2500];

export const DailyStreakModal: React.FC<DailyStreakModalProps> = ({
  isOpen,
  onClose,
  streakCount,
  claimedToday,
  onClaimConsistencyBonus,
}) => {
  if (!isOpen) return null;

  // Determine current cycle day (1 to 7)
  const currentCycleDay = ((streakCount - 1) % 7) + 1;
  const todayReward = STREAK_REWARDS[currentCycleDay - 1];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md animate-fade-in select-none font-sans">
      <div className="relative w-full max-w-lg bg-gradient-to-b from-[#fff7f9] to-[#ffeef4] rounded-3xl border-4 border-white shadow-[0_20px_60px_rgba(245,158,11,0.35)] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Atmosphere Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-amber-500/20 rounded-full blur-3xl pointer-events-none"></div>

        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-amber-500 via-orange-500 to-pink-600 text-white flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-2.5">
            <span className="text-3xl sm:text-4xl animate-bounce filter drop-shadow">🔥</span>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest bg-black/20 text-amber-100 px-2 py-0.5 rounded-full inline-block mb-0.5">
                Daily Consistency
              </span>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-none">
                {streakCount} Day Streak!
              </h2>
            </div>
          </div>

          <button
            onClick={() => {
              sfx.tap();
              onClose();
            }}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 active:scale-95 flex items-center justify-center transition-all text-white cursor-pointer"
            title="Close"
          >
            <span className="material-symbols-outlined font-black text-xl">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-5 text-[#5c3f46]">
          <p className="text-xs sm:text-sm text-center font-medium text-[#5c3f46] px-2 leading-relaxed">
            Log in consecutive days to boost your consistency bonus. Missing a day resets your flame! 🔥
          </p>

          {/* 7-Day Progression Grid */}
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 pt-1">
            {STREAK_REWARDS.map((reward, index) => {
              const dayNumber = index + 1;
              const isPastDay = dayNumber < currentCycleDay || (dayNumber === currentCycleDay && claimedToday);
              const isToday = dayNumber === currentCycleDay && !claimedToday;
              const isFutureDay = dayNumber > currentCycleDay;

              return (
                <div
                  key={dayNumber}
                  onClick={() => {
                    if (isToday) {
                      onClaimConsistencyBonus(todayReward);
                    } else {
                      sfx.tap();
                    }
                  }}
                  className={`flex flex-col items-center justify-between p-2 rounded-2xl border-2 text-center transition-all relative ${
                    isToday
                      ? 'bg-gradient-to-b from-amber-100 to-amber-50 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.4)] scale-105 z-10 cursor-pointer animate-pulse'
                      : isPastDay
                      ? 'bg-emerald-50/80 border-emerald-300 opacity-80'
                      : 'bg-white/70 border-pink-100 opacity-70'
                  }`}
                >
                  {/* Day Label */}
                  <span
                    className={`text-[10px] font-black uppercase tracking-wider ${
                      isToday ? 'text-amber-700' : isPastDay ? 'text-emerald-700' : 'text-[#8e4e00]/70'
                    }`}
                  >
                    Day {dayNumber}
                  </span>

                  {/* Icon / Chest */}
                  <div className="my-1.5 flex items-center justify-center h-8">
                    {isPastDay ? (
                      <span className="material-symbols-outlined text-emerald-600 text-2xl">check_circle</span>
                    ) : dayNumber === 7 ? (
                      <span className="text-2xl filter drop-shadow animate-bounce">🎁</span>
                    ) : (
                      <span className="text-xl">🪙</span>
                    )}
                  </div>

                  {/* Reward Amount */}
                  <span
                    className={`text-xs font-black ${
                      isToday ? 'text-amber-600' : isPastDay ? 'text-emerald-600' : 'text-[#b60059]'
                    }`}
                  >
                    +{reward}
                  </span>

                  {/* Today Pill */}
                  {isToday && (
                    <span className="absolute -bottom-2 bg-amber-500 text-white text-[8px] font-black px-1.5 py-0.2 rounded-full shadow-sm tracking-widest">
                      READY
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bonus Highlight Box */}
          <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-pink-500/10 p-4 rounded-2xl border border-amber-300/60 flex items-center gap-3">
            <span className="material-symbols-outlined text-amber-500 text-3xl shrink-0">local_fire_department</span>
            <div className="text-xs">
              <p className="font-extrabold text-[#1f1a1d]">Consistency Multiplier Active!</p>
              <p className="text-[#5c3f46] mt-0.5 leading-snug">
                Your login consistency fuels your popping synergy. Keep coming back for massive Sugar Coin yields!
              </p>
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="p-5 bg-white/90 border-t border-pink-100 shrink-0 flex flex-col gap-2">
          {!claimedToday ? (
            <button
              onClick={() => onClaimConsistencyBonus(todayReward)}
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-pink-600 text-white font-black text-base shadow-[0_6px_20px_rgba(245,158,11,0.4)] hover:scale-102 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span className="text-xl">🔥</span>
              <span>Claim +{todayReward} 🪙 Consistency Bonus!</span>
            </button>
          ) : (
            <button
              disabled
              className="w-full py-3 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 font-black text-sm flex items-center justify-center gap-2 cursor-default"
            >
              <span className="material-symbols-outlined text-lg">done_all</span>
              <span>Day {streakCount} Bonus Claimed! Come back tomorrow.</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
