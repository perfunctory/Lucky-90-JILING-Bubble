import React from 'react';
import { GameMode } from '../types';
import { DAILY_QUEST_IMAGE } from '../data';
import { sfx } from '../lib/audio';

interface ModesTabProps {
  currentMode: GameMode;
  onSelectMode: (mode: GameMode) => void;
  onClaimDailyQuest: () => void;
  dailyQuestClaimed: boolean;
}

export const ModesTab: React.FC<ModesTabProps> = ({
  currentMode,
  onSelectMode,
  onClaimDailyQuest,
  dailyQuestClaimed,
}) => {
  return (
    <main className="h-[calc(100vh-130px)] pt-20 pb-2 px-3 min-h-0 flex flex-col justify-between relative overflow-hidden max-w-xl mx-auto select-none font-sans">
      {/* Background Animated Atmosphere Elements */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-20 left-10 w-36 h-36 bg-[#b60059]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <header className="mb-2 text-center shrink-0">
        <h2 className="text-2xl sm:text-3xl font-black text-[#b60059] mb-0.5 drop-shadow-sm tracking-tight">
          Choose Game Mode
        </h2>
        <p className="text-xs font-semibold text-[#5c3f46]">
          Select a mode below to jump into the popping arena
        </p>
      </header>

      {/* Bento Grid Modes */}
      <div className="grid grid-cols-2 gap-2.5 flex-1 min-h-0 overflow-y-auto no-scrollbar py-1 pr-0.5">
        {/* Classic Mode - spans 2 cols */}
        <div className="col-span-2 group">
          <button
            onClick={() => {
              sfx.levelUp();
              onSelectMode('classic');
            }}
            className={`w-full text-left glossy-bubble strawberry-syrup rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between sugar-glow active:scale-[0.98] transition-all overflow-hidden relative border-2 cursor-pointer ${
              currentMode === 'classic' ? 'border-white ring-2 ring-pink-300' : 'border-pink-300/60'
            }`}
          >
            <div className="gloss-overlay absolute inset-0"></div>
            <div className="flex items-center justify-between w-full relative z-20 mb-2">
              <div>
                <span className="text-[9px] font-black uppercase tracking-widest text-pink-200 bg-black/25 px-2 py-0.5 rounded-full mb-1 inline-block border border-white/20">
                  Most Popular • Endless
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">Classic Endless</h3>
              </div>
              <div className="bg-white/25 p-2.5 rounded-full backdrop-blur-md shadow-md group-hover:scale-110 transition-transform duration-300 border border-white/50 shrink-0">
                <span className="material-symbols-outlined text-3xl text-white" style={{ fontVariationSettings: "'FILL' 1" }}>
                  play_circle
                </span>
              </div>
            </div>
            <div className="relative z-20 bg-black/20 rounded-xl p-2.5 border border-white/15 text-white/95 text-xs font-medium leading-relaxed w-full">
              Drop & merge identical sweets endlessly. Trigger rapid chain combos within 2.5s to earn massive score multipliers and bonus Sugar Coins!
            </div>
          </button>
        </div>

        {/* Time Attack */}
        <div className="group">
          <button
            onClick={() => {
              sfx.combo(3);
              onSelectMode('time_attack');
            }}
            className={`w-full h-full text-left glossy-bubble orange-squeeze rounded-2xl p-3 flex flex-col justify-between sugar-glow-orange active:scale-[0.98] transition-all relative border-2 cursor-pointer overflow-hidden ${
              currentMode === 'time_attack' ? 'border-white ring-2 ring-amber-300' : 'border-amber-300/60'
            }`}
          >
            <div className="gloss-overlay absolute inset-0"></div>
            <div className="flex items-center justify-between w-full relative z-20 mb-1">
              <h3 className="text-base sm:text-lg font-black text-white leading-tight">Time Attack</h3>
              <div className="bg-white/25 p-1.5 rounded-full backdrop-blur-md relative z-20 border border-white/50 shadow-sm shrink-0">
                <span className="material-symbols-outlined text-xl text-white" style={{ fontVariationSettings: "'FILL' 1" }}>
                  timer
                </span>
              </div>
            </div>
            <div className="relative z-20 bg-black/20 rounded-lg p-2 border border-white/15 text-white text-[11px] font-medium leading-tight flex-1 flex items-center">
              ⏱️ 60s Frantic Blitz! Speed merge before the clock hits zero for +25% bonus scores.
            </div>
          </button>
        </div>

        {/* Boss Challenge */}
        <div className="group">
          <button
            onClick={() => {
              sfx.combo(6);
              onSelectMode('boss_challenge');
            }}
            className={`w-full h-full text-left glossy-bubble grape-gloss rounded-2xl p-3 flex flex-col justify-between shadow-[0_4px_20px_rgba(157,80,187,0.3)] active:scale-[0.98] transition-all relative border-2 cursor-pointer overflow-hidden ${
              currentMode === 'boss_challenge' ? 'border-white ring-2 ring-purple-300' : 'border-purple-300/60'
            }`}
          >
            <div className="gloss-overlay absolute inset-0"></div>
            <div className="flex items-center justify-between w-full relative z-20 mb-1">
              <h3 className="text-base sm:text-lg font-black text-white leading-tight">Boss Battle</h3>
              <div className="bg-white/25 p-1.5 rounded-full backdrop-blur-md relative z-20 border border-white/50 shadow-sm shrink-0">
                <span className="material-symbols-outlined text-xl text-white" style={{ fontVariationSettings: "'FILL' 1" }}>
                  sports_esports
                </span>
              </div>
            </div>
            <div className="relative z-20 bg-black/20 rounded-lg p-2 border border-white/15 text-white text-[11px] font-medium leading-tight flex-1 flex items-center">
              👾 Every merge deals direct damage to the Giant Boss HP bar. Clear stages & level up!
            </div>
          </button>
        </div>

        {/* Zen Mode - spans 2 cols */}
        <div className="col-span-2 group">
          <button
            onClick={() => {
              sfx.tap();
              onSelectMode('zen');
            }}
            className={`w-full text-left glossy-bubble lime-pop rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between sugar-glow-lime active:scale-[0.98] transition-all relative border-2 cursor-pointer overflow-hidden ${
              currentMode === 'zen' ? 'border-white ring-2 ring-lime-300' : 'border-lime-300/60'
            }`}
          >
            <div className="gloss-overlay absolute inset-0"></div>
            <div className="flex items-center justify-between w-full relative z-20 mb-2">
              <div>
                <span className="text-[9px] font-black uppercase tracking-widest text-lime-100 bg-black/25 px-2 py-0.5 rounded-full mb-1 inline-block border border-white/20">
                  Zero Stress • Calming
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">Zen Sanctuary</h3>
              </div>
              <div className="bg-white/25 p-2.5 rounded-full backdrop-blur-md relative z-20 group-hover:scale-110 transition-transform duration-300 border border-white/50 shadow-sm shrink-0">
                <span className="material-symbols-outlined text-3xl text-white" style={{ fontVariationSettings: "'FILL' 1" }}>
                  spa
                </span>
              </div>
            </div>
            <div className="relative z-20 bg-black/20 rounded-xl p-2.5 border border-white/15 text-white/95 text-xs font-medium leading-relaxed w-full">
              🧘 Zero timers, zero failure states, zero red lines. Tap or gently drag jellies around the bowl to hear soothing ASMR pop sounds & calming vibrations.
            </div>
          </button>
        </div>
      </div>

      {/* Compact Daily Quest Card */}
      {!dailyQuestClaimed && (
        <div className="mt-2 shrink-0 bg-[#fbf1f5] rounded-2xl p-3 sm:p-4 border-2 border-white shadow-md relative overflow-hidden animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 shrink-0">
              <img
                src={DAILY_QUEST_IMAGE}
                alt="Daily Quest Crystalline Star Candy"
                className="w-full h-full rounded-xl object-cover border border-pink-300 shadow-sm"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-0.5">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#b60059] bg-pink-100 px-2 py-0.2 rounded-full border border-pink-200">
                  Daily Quest
                </span>
                <span className="text-[10px] font-bold text-[#8e4e00]">Reward Available</span>
              </div>

              <div className="flex justify-between items-center mt-1">
                <p className="text-xs font-black text-[#1f1a1d] truncate mr-2">Popping Streak Bonus</p>

                <button
                  disabled={dailyQuestClaimed}
                  onClick={() => {
                    sfx.levelUp();
                    onClaimDailyQuest();
                  }}
                  className="text-xs font-black px-3 py-1 rounded-full transition-all shrink-0 cursor-pointer bg-[#b60059] text-white shadow-sm hover:scale-105 active:scale-95 animate-pulse"
                >
                  Claim (+500 🪙)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
