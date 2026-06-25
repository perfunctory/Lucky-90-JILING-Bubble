import React from 'react';
import { sfx } from '../lib/audio';

interface TopNavbarProps {
  level: number;
  coins: number;
  onOpenSettings: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  isPlaying?: boolean;
  onExitGame?: () => void;
  onOpenGuide?: () => void;
  streakCount?: number;
  onOpenStreak?: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  level,
  coins,
  isPlaying = false,
  onExitGame,
  onOpenGuide,
  streakCount,
  onOpenStreak,
}) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 sm:h-20 px-3.5 sm:px-6 flex justify-between items-center bg-[#fff7f9]/95 backdrop-blur-[20px] rounded-b-2xl border-b border-white/60 shadow-[0_6px_28px_rgba(186,0,92,0.12)] transition-all select-none">
      {isPlaying ? (
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            onClick={() => {
              sfx.tap();
              if (onExitGame) onExitGame();
            }}
            className="px-3.5 py-1.5 sm:px-4 sm:py-2 flex items-center gap-1 sm:gap-1.5 rounded-full bg-gradient-to-r from-[#e30071] to-[#b60059] text-white font-black text-xs sm:text-sm hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer border border-pink-300/50"
          >
            <span className="material-symbols-outlined text-sm sm:text-base">arrow_back_ios_new</span>
            <span>Lobby</span>
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <span className="text-xl sm:text-3xl animate-bounce">🍭</span>
          {onOpenGuide && (
            <button
              onClick={() => {
                sfx.tap();
                onOpenGuide();
              }}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-pink-100 to-white border-2 border-pink-300 text-[#b60059] flex items-center justify-center font-black text-sm sm:text-base hover:scale-110 hover:bg-pink-200 active:scale-90 transition-all shadow-sm cursor-pointer"
              title="Official Game Guide & Rules"
            >
              ?
            </button>
          )}
        </div>
      )}

      <div className="flex items-center gap-1 sm:gap-2 shrink-0">
        {!isPlaying && onOpenStreak && streakCount !== undefined && (
          <button
            onClick={() => {
              sfx.tap();
              onOpenStreak();
            }}
            className="flex items-center gap-1 px-2 py-1 sm:px-3 sm:py-1.5 bg-gradient-to-r from-amber-500 via-orange-500 to-pink-600 text-white rounded-full shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer border border-amber-200"
            title="Daily Login Streak"
          >
            <span className="text-xs sm:text-base animate-bounce">🔥</span>
            <span className="text-xs sm:text-sm font-black">{streakCount}</span>
          </button>
        )}

        <div className="flex items-center gap-1 px-2.5 py-1 sm:px-3 sm:py-1.5 bg-amber-100/90 border border-amber-300 rounded-full shadow-sm text-[#8e4e00]">
          <span className="material-symbols-outlined text-amber-500 text-sm sm:text-lg">monetization_on</span>
          <span className="text-xs sm:text-sm font-black tracking-wide">{coins.toLocaleString()}</span>
        </div>

        <div className="flex items-center gap-1 px-2.5 py-1 sm:px-3 sm:py-1.5 bg-[#e30071] text-white rounded-full shadow-md cursor-default border border-pink-300/40">
          <span className="material-symbols-outlined text-xs sm:text-sm animate-pulse">star</span>
          <span className="text-xs font-black tracking-wider uppercase">Lvl {level}</span>
        </div>
      </div>
    </nav>
  );
};
