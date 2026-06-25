import React, { useState } from 'react';
import { SkinItem } from '../types';
import { INITIAL_SKINS } from '../data';
import { sfx } from '../lib/audio';

interface SkinsTabProps {
  skins: SkinItem[];
  equippedSkin: SkinItem;
  onEquipSkin: (skin: SkinItem) => void;
  onUnlockSkin: (skin: SkinItem) => void;
  coins: number;
}

export const SkinsTab: React.FC<SkinsTabProps> = ({
  skins,
  equippedSkin,
  onEquipSkin,
  onUnlockSkin,
  coins,
}) => {
  const [featuredSkinId, setFeaturedSkinId] = useState<string>('honey_drop');
  const featuredSkin = skins.find((s) => s.id === featuredSkinId) || equippedSkin || skins[0];

  const unlockedCount = skins.filter((s) => s.unlocked).length;

  const handleAction = (skin: SkinItem) => {
    if (!skin.unlocked) {
      if (coins >= skin.price) {
        sfx.levelUp();
        onUnlockSkin(skin);
      } else {
        sfx.tap();
        alert(`Need ${skin.price - coins} more Sugar Coins to unlock ${skin.name}! Play matches to earn coins.`);
      }
    } else {
      sfx.pop(1.3);
      onEquipSkin(skin);
    }
  };

  return (
    <main className="h-[calc(100vh-130px)] pt-20 pb-4 px-4 overflow-y-auto max-w-lg mx-auto select-none no-scrollbar font-sans space-y-4">
      {/* Featured Showcase Section */}
      <section className="w-full flex flex-col items-center justify-center relative shrink-0">
        {/* Atmosphere Glow */}
        <div className="absolute w-60 h-60 bg-[#fd9000]/20 rounded-full blur-[80px] -z-10 animate-pulse"></div>

        <div className="mb-2 text-center shrink-0">
          <span className="text-[10px] uppercase tracking-widest text-[#8e4e00] font-black mb-0.5 block bg-amber-100/80 px-2.5 py-0.5 rounded-full border border-amber-300 inline-block">
            Featured Gummy Skin
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#b60059] leading-tight tracking-tight">
            {featuredSkin.name}
          </h2>
        </div>

        {/* Big Honey Drop / Candy Visual */}
        <div className="relative w-40 h-40 sm:w-48 sm:h-48 flex items-center justify-center my-1 shrink-0">
          <div
            className={`w-36 h-36 sm:w-44 sm:h-44 rounded-full ${featuredSkin.colorClass} shadow-[0_0_40px_rgba(255,177,0,0.4)] relative animate-float flex items-center justify-center border-4 border-white/60 overflow-hidden cursor-pointer`}
            onClick={() => sfx.pop(1.5)}
          >
            <div className="gloss-overlay absolute inset-0"></div>

            {/* Specular curved highlights */}
            <div className="absolute top-5 left-6 w-12 h-6 bg-white/70 rounded-full blur-[2px] rotate-[-35deg] pointer-events-none"></div>
            <div className="absolute bottom-6 right-6 w-5 h-5 bg-white/40 rounded-full blur-[1px] pointer-events-none"></div>

            <span className="material-symbols-outlined text-white text-5xl sm:text-6xl drop-shadow-md select-none" style={{ fontVariationSettings: "'FILL' 1" }}>
              {featuredSkin.icon}
            </span>
          </div>
        </div>

        {/* Stats & Equip Card */}
        <div className="w-full bg-white/80 backdrop-blur-2xl p-3 sm:p-4 rounded-2xl shadow-md border border-white text-center shrink-0">
          <p className="text-[#5c3f46] font-semibold text-xs sm:text-sm mb-1 line-clamp-2">
            {featuredSkin.description}
          </p>
          <p className="text-[11px] font-black text-[#8e4e00] bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200 inline-block mb-2">
            ✨ Bonus: {featuredSkin.bonusText}
          </p>

          <button
            onClick={() => handleAction(featuredSkin)}
            className={`w-full py-2.5 sm:py-3 rounded-full font-extrabold text-sm sm:text-base tracking-tight active:translate-y-0.5 transition-all shadow-sm pressable-btn ${
              featuredSkin.equipped
                ? 'bg-emerald-600 text-white border-emerald-800'
                : featuredSkin.unlocked
                ? 'strawberry-syrup text-white'
                : coins >= featuredSkin.price
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white animate-pulse'
                : 'bg-[#e9e0e4] text-[#5c3f46]'
            }`}
          >
            {featuredSkin.equipped
              ? 'Equipped ✓'
              : featuredSkin.unlocked
              ? 'Equip Skin'
              : `Unlock (${featuredSkin.price} Coins) 🔒`}
          </button>
        </div>
      </section>

      {/* Vertical Wardrobe Collection List */}
      <section className="w-full shrink-0">
        <div className="flex justify-between items-center mb-2 px-1">
          <h3 className="text-base sm:text-lg font-black text-[#b60059]">Wardrobe Collection</h3>
          <span className="text-[11px] font-bold text-[#5c3f46] bg-[#fbf1f5] px-2.5 py-0.5 rounded-full border border-pink-200">
            {unlockedCount} / {skins.length} Unlocked
          </span>
        </div>

        <div className="flex flex-col gap-2.5 pb-4">
          {skins.map((skin) => {
            const isEquipped = equippedSkin.id === skin.id;
            const isSelected = featuredSkin.id === skin.id;

            return (
              <div
                key={skin.id}
                onClick={() => {
                  sfx.tap();
                  setFeaturedSkinId(skin.id);
                }}
                className={`w-full flex items-center justify-between p-3 rounded-2xl transition-all border-2 cursor-pointer ${
                  isSelected ? 'bg-white shadow-lg border-[#b60059] ring-2 ring-pink-200' : 'bg-white/70 border-white hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className={`w-14 h-14 rounded-xl ${skin.colorClass} border-2 border-white/80 shadow-sm relative shrink-0 flex items-center justify-center overflow-hidden`}>
                    <div className="gloss-overlay absolute inset-0"></div>
                    <span className="material-symbols-outlined text-white text-3xl drop-shadow-md relative z-10" style={{ fontVariationSettings: "'FILL' 1" }}>
                      {skin.icon}
                    </span>
                    {!skin.unlocked && (
                      <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px] flex items-center justify-center z-20 text-white">
                        <span className="material-symbols-outlined text-xl">lock</span>
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 pr-2">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <p className="font-black text-sm text-[#1f1a1d] truncate">{skin.name}</p>
                      {isEquipped && (
                        <span className="bg-emerald-500 text-white text-[9px] font-extrabold px-1.5 py-0.2 rounded-full shrink-0 uppercase">
                          Equipped
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#5c3f46] truncate opacity-90">{skin.bonusText}</p>
                  </div>
                </div>

                <div className="shrink-0 pl-2">
                  {isEquipped ? (
                    <span className="material-symbols-outlined text-emerald-600 font-bold text-2xl">check_circle</span>
                  ) : skin.unlocked ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAction(skin);
                      }}
                      className="text-xs font-black px-3 py-1.5 rounded-full bg-pink-100 text-[#b60059] hover:bg-pink-200 active:scale-95 transition-all cursor-pointer"
                    >
                      Equip
                    </button>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAction(skin);
                      }}
                      className="text-xs font-black px-3 py-1.5 rounded-full bg-amber-500 text-white shadow-xs hover:bg-amber-600 active:scale-95 transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <span>{skin.price}</span>
                      <span className="text-[10px]">🪙</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
