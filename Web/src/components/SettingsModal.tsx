import React from 'react';
import { sfx } from '../lib/audio';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onResetProgress: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  soundEnabled,
  onToggleSound,
  onResetProgress,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md animate-fadeIn select-none">
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#fff7f9] w-full max-w-md rounded-3xl p-6 shadow-[0_25px_70px_rgba(186,0,92,0.3)] border-4 border-white space-y-6 relative overflow-hidden"
      >
        {/* Decorative corner bubble */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-pink-300/30 rounded-full blur-xl pointer-events-none"></div>

        <div className="flex justify-between items-center border-b border-pink-200 pb-4">
          <div className="flex items-center gap-2 text-[#b60059]">
            <span className="material-symbols-outlined text-3xl font-black">settings_applications</span>
            <h3 className="text-2xl font-black tracking-tight">Lucky 90 Settings</h3>
          </div>
          <button
            onClick={() => {
              sfx.tap();
              onClose();
            }}
            className="w-10 h-10 rounded-full bg-[#efe6ea] text-[#5c3f46] flex items-center justify-center hover:scale-110 active:scale-95 transition-transform font-bold text-xl"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          {/* Sound Toggle Row */}
          <div className="flex items-center justify-between p-4 bg-white/80 rounded-2xl border border-pink-100 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-2xl text-[#b60059]">
                {soundEnabled ? 'volume_up' : 'volume_off'}
              </span>
              <div>
                <p className="font-extrabold text-[#1f1a1d] text-sm">Synthesized Audio SFX</p>
                <p className="text-xs text-[#5c3f46]">Realistic Web Audio candy pops</p>
              </div>
            </div>
            <button
              onClick={() => {
                sfx.tap();
                onToggleSound();
              }}
              className={`px-4 py-2 rounded-full font-black text-xs transition-all ${
                soundEnabled
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'bg-gray-300 text-gray-700'
              }`}
            >
              {soundEnabled ? 'ON 🔊' : 'MUTE 🔇'}
            </button>
          </div>

          {/* Game Tutorial Box */}
          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-[#8e4e00] space-y-1.5">
            <p className="font-black text-sm flex items-center gap-1">
              <span className="material-symbols-outlined text-base">lightbulb</span>
              <span>How to Play Lucky 90 JILING Bubble</span>
            </p>
            <p>1. Tap the sugar arena to spawn fresh candy drops.</p>
            <p>2. Bounce & merge matching candies to evolve them into higher sugar tiers!</p>
            <p>3. Chain rapid merges within 2.5s to trigger massive 10x COMBO multipliers!</p>
            <p>4. Earn Sugar Coins to equip sticky custom skins & buy blast upgrades.</p>
          </div>

          {/* Reset Progress Row */}
          <div className="pt-2">
            <button
              onClick={() => {
                if (confirm('Are you sure you want to reset all score, coins, and unlocked skins?')) {
                  sfx.tap();
                  onResetProgress();
                  onClose();
                }
              }}
              className="w-full py-3 rounded-2xl bg-red-100 text-red-800 border border-red-300 font-extrabold text-xs hover:bg-red-200 active:scale-98 transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-base">restart_alt</span>
              <span>Reset All Game Progress</span>
            </button>
          </div>
        </div>

        <div className="text-center text-[11px] text-[#906e76] pt-2 border-t border-pink-100 font-semibold">
          Lucky 90 JILING Bubble v2.4 • Hyper-Tactile Glassmorphism Engine
        </div>
      </div>
    </div>
  );
};
