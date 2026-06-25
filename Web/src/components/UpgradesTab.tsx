import React from 'react';
import { UpgradeItem } from '../types';
import { sfx } from '../lib/audio';

interface UpgradesTabProps {
  upgrades: UpgradeItem[];
  coins: number;
  onBuyUpgrade: (upgrade: UpgradeItem) => void;
}

export const UpgradesTab: React.FC<UpgradesTabProps> = ({
  upgrades,
  coins,
  onBuyUpgrade,
}) => {
  return (
    <main className="h-[calc(100vh-130px)] pt-20 pb-1 px-4 max-w-lg mx-auto flex flex-col select-none overflow-hidden font-sans">
      <header className="mb-2 text-center shrink-0">
        <span className="text-[10px] uppercase tracking-widest text-[#8e4e00] font-black bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-300 inline-block mb-0.5">
          Sugar Lab Workshop
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-[#b60059] tracking-tight">Lucky Upgrades</h2>
      </header>

      {/* Coins Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-white px-4 py-3 rounded-2xl shadow-sm border-2 border-amber-200 mb-2.5 flex justify-between items-center font-extrabold shrink-0">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-2xl animate-spin">monetization_on</span>
          <span className="text-xs sm:text-sm">Available Coins</span>
        </div>
        <span className="text-xl sm:text-2xl font-black tracking-tight">{coins.toLocaleString()} 🪙</span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2.5 min-h-0 pr-1 no-scrollbar pb-2">
        {upgrades.map((upg) => {
          const isMaxed = upg.level >= upg.maxLevel;
          const canAfford = coins >= upg.cost;

          return (
            <div
              key={upg.id}
              onClick={() => {
                if (!isMaxed && canAfford) {
                  sfx.levelUp();
                  onBuyUpgrade(upg);
                } else if (!isMaxed) {
                  sfx.tap();
                  alert(`Need ${upg.cost - coins} more coins to upgrade ${upg.name}!`);
                }
              }}
              className={`bg-white/80 backdrop-blur-xl p-3.5 sm:p-4 rounded-2xl border-2 transition-all group flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer shrink-0 ${
                canAfford && !isMaxed
                  ? 'border-pink-300 shadow-md hover:scale-[1.01] active:scale-[0.99] bg-white'
                  : 'border-white/80 opacity-90'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-[#fbf1f5] text-[#b60059] border border-pink-200 flex items-center justify-center shrink-0 shadow-sm group-hover:rotate-6 transition-transform">
                  <span className="material-symbols-outlined text-2xl font-black">{upg.icon}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-black text-[#1f1a1d] text-sm sm:text-base truncate">{upg.name}</h3>
                    <span className="text-[9px] font-black uppercase px-2 py-0.5 bg-pink-100 text-[#b60059] rounded-full shrink-0">
                      Lvl {upg.level}/{upg.maxLevel}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5c3f46] font-medium leading-snug line-clamp-1 sm:line-clamp-2">{upg.description}</p>
                  <p className="text-[11px] font-black text-[#8e4e00] mt-0.5">✨ Effect: {upg.effect}</p>
                </div>
              </div>

              <div className="sm:text-right shrink-0">
                <button
                  disabled={isMaxed || !canAfford}
                  className={`w-full sm:w-auto px-4 py-2 rounded-full font-black text-xs sm:text-sm transition-all pressable-btn flex items-center justify-center gap-1.5 ${
                    isMaxed
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 cursor-default'
                      : canAfford
                      ? 'strawberry-syrup text-white shadow-md animate-pulse'
                      : 'bg-[#efe6ea] text-[#906e76]'
                  }`}
                >
                  {isMaxed ? (
                    <span>MAX ✓</span>
                  ) : (
                    <>
                      <span>Upgrade</span>
                      <span className="bg-black/20 px-2 py-0.5 rounded-full text-[10px]">{upg.cost} 🪙</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
};
