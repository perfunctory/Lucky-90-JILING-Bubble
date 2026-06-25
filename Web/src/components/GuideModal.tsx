import React from 'react';
import { sfx } from '../lib/audio';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in select-none font-sans">
      <div className="relative w-full max-w-2xl max-h-[88vh] flex flex-col bg-[#fff7f9] rounded-3xl border-4 border-white shadow-[0_20px_60px_rgba(186,0,92,0.35)] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-[#ff2e95] via-[#b60059] to-[#e30071] text-white flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-3xl animate-bounce">auto_stories</span>
            <div>
              <h2 className="text-2xl font-black tracking-tight">Lucky 90 JILING Bubble - Official Game Guide</h2>
              <p className="text-xs text-pink-100 font-medium">Master the physics popping mechanics & candy yields</p>
            </div>
          </div>

          <button
            onClick={() => {
              sfx.tap();
              onClose();
            }}
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 active:scale-95 flex items-center justify-center transition-all text-white cursor-pointer"
          >
            <span className="material-symbols-outlined font-black">close</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-[#5c3f46] text-sm leading-relaxed">
          {/* Section 1: Core Gameplay */}
          <section className="bg-white/80 p-4 sm:p-5 rounded-2xl border border-pink-100 shadow-sm space-y-2.5">
            <h3 className="text-lg font-black text-[#b60059] flex items-center gap-2 border-b border-pink-100 pb-2">
              <span className="material-symbols-outlined">touch_app</span>
              <span>1. Core Controls & Mechanics</span>
            </h3>
            <p className="text-xs sm:text-sm font-medium text-gray-800">
              Welcome to <strong>Lucky 90 JILING Bubble Arena</strong>! Your goal is to drop and merge vibrant gummy sweets through precision physics, fusing them into higher-tier treats to trigger satisfying chain explosions.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
              <div className="bg-pink-50/70 p-3 rounded-xl border border-pink-200/60">
                <p className="font-extrabold text-[#b60059] mb-1 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">ads_click</span> Aim & Release
                </p>
                <p className="text-gray-700 leading-relaxed"><strong>Swipe horizontally or tap directly</strong> near the top opening to aim and release a jelly bubble, letting gravity drop it freely into the bowl.</p>
              </div>
              <div className="bg-pink-50/70 p-3 rounded-xl border border-pink-200/60">
                <p className="font-extrabold text-[#b60059] mb-1 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">join_inner</span> Physics Merging
                </p>
                <p className="text-gray-700 leading-relaxed">When two identical candy bubbles collide, they fuse and evolve into a larger high-tier candy, bursting out ASMR popping sounds and juicy score points!</p>
              </div>
              <div className="bg-pink-50/70 p-3 rounded-xl border border-pink-200/60">
                <p className="font-extrabold text-[#b60059] mb-1 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">bolt</span> Combo Chain Window
                </p>
                <p className="text-gray-700 leading-relaxed">Perform consecutive merges rapidly within the <strong>2.5s window</strong> to activate combo multipliers (x2, x3, x5... up to MEGA JUICE), skyrocketing your score!</p>
              </div>
              <div className="bg-pink-50/70 p-3 rounded-xl border border-pink-200/60">
                <p className="font-extrabold text-[#b60059] mb-1 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">warning</span> Danger Line Rule
                </p>
                <p className="text-gray-700 leading-relaxed">In Classic and Time Attack modes, if stacked bubbles exceed the top <strong>red dashed danger line for over 3 seconds</strong> without clearing, the run ends!</p>
              </div>
            </div>
          </section>

          {/* Section 2: Game Modes */}
          <section className="bg-white/80 p-4 sm:p-5 rounded-2xl border border-pink-100 shadow-sm space-y-3">
            <h3 className="text-lg font-black text-[#8e4e00] flex items-center gap-2 border-b border-amber-100 pb-2">
              <span className="material-symbols-outlined text-amber-500">sports_esports</span>
              <span>2. Four Specialty Modes & Rules</span>
            </h3>
            
            <div className="space-y-2.5 pt-1">
              {/* Mode 1 */}
              <div className="bg-gradient-to-r from-pink-50 to-white p-3.5 rounded-xl border border-pink-200 shadow-2xs">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-black text-sm text-[#b60059] flex items-center gap-1.5">
                    <span>♾️ Classic Endless</span>
                    <span className="text-[10px] bg-[#b60059] text-white px-2 py-0.5 rounded-full font-bold uppercase">Most Popular</span>
                  </h4>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed">
                  <strong>• Gameplay:</strong> Relaxing physics sandbox merging with zero pressure or timers. Drop sweets at your own leisurely pace.
                  <br />
                  <strong>• Rules:</strong> Strategize your bubble layout to chase your highest personal score record. Upgrade your "Combo Window" in the workshop to keep chain multipliers alive indefinitely!
                </p>
              </div>

              {/* Mode 2 */}
              <div className="bg-gradient-to-r from-amber-50 to-white p-3.5 rounded-xl border border-amber-200 shadow-2xs">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-black text-sm text-[#8e4e00] flex items-center gap-1.5">
                    <span>⚡ Time Attack Blitz (60s)</span>
                    <span className="text-[10px] bg-amber-500 text-white px-2 py-0.5 rounded-full font-bold uppercase">Frantic Rush</span>
                  </h4>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed">
                  <strong>• Gameplay:</strong> High-octane speed challenge! A <strong>60-second countdown clock</strong> starts immediately. Speed is everything.
                  <br />
                  <strong>• Rules:</strong> Drop sweets frantically to force rapid chain merges. To reward quick reflexes, all points earned in this mode <strong>automatically receive a +25% score bonus</strong>! Results are tallied when the timer hits zero.
                </p>
              </div>

              {/* Mode 3 */}
              <div className="bg-gradient-to-r from-purple-50 to-white p-3.5 rounded-xl border border-purple-200 shadow-2xs">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-black text-sm text-purple-900 flex items-center gap-1.5">
                    <span>👾 Giant Boss Battle</span>
                    <span className="text-[10px] bg-purple-600 text-white px-2 py-0.5 rounded-full font-bold uppercase">Stage Clear</span>
                  </h4>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed">
                  <strong>• Gameplay:</strong> A colossal <strong>10,000 HP King Candy</strong> sits in the center of the arena (HP scales up with higher levels).
                  <br />
                  <strong>• Rules:</strong> Every successful bubble merge launches a sweet syrup projectile dealing direct damage to the Boss HP bar. Depleting the Boss HP triggers a victory celebration fireworks show and grants massive XP to level up your profile!
                </p>
              </div>

              {/* Mode 4 */}
              <div className="bg-gradient-to-r from-lime-50 to-white p-3.5 rounded-xl border border-lime-200 shadow-2xs">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-black text-sm text-emerald-900 flex items-center gap-1.5">
                    <span>🧘 Zen Sanctuary Bowl</span>
                    <span className="text-[10px] bg-emerald-600 text-white px-2 py-0.5 rounded-full font-bold uppercase">Zero Stress</span>
                  </h4>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed">
                  <strong>• Gameplay:</strong> Pure ASMR relaxation space. No timers, no top red danger line, no boss HP bars or failure states.
                  <br />
                  <strong>• Rules:</strong> Tap or gently drag soft jelly sweets around the calming bowl to hear soothing ASMR popping sounds and enjoy gentle tactile vibrations. Designed strictly for mindfulness and stress relief.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Upgrades Workshop */}
          <section className="bg-white/80 p-4 sm:p-5 rounded-2xl border border-pink-100 shadow-sm space-y-2">
            <h3 className="text-lg font-black text-[#b60059] flex items-center gap-2 border-b border-pink-100 pb-2">
              <span className="material-symbols-outlined">upgrade</span>
              <span>3. Sugar Coins & Workshop Upgrades</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-700">
              Earn <strong>Sugar Coins (🪙)</strong> during gameplay or by completing daily quests. Spend them in the Menu's Upgrades tab to permanently enhance your candy abilities:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
              <li className="bg-pink-50/60 p-2.5 rounded-xl border border-pink-100">💥 <strong>Blast Radius:</strong> Widens energy shockwave splash area when merging to pop nearby bubbles.</li>
              <li className="bg-pink-50/60 p-2.5 rounded-xl border border-pink-100">🍯 <strong>Syrup Potency:</strong> Directly multiplies score points earned per successful candy merge.</li>
              <li className="bg-pink-50/60 p-2.5 rounded-xl border border-pink-100">⏱️ <strong>Combo Window:</strong> Extends grace period buffer to keep high combo chain multipliers alive.</li>
              <li className="bg-pink-50/60 p-2.5 rounded-xl border border-pink-100">💤 <strong>Idle Sugar Vat:</strong> Automatically ferments sweets and generates passive bonus points while playing.</li>
            </ul>
          </section>

          {/* Section 4: Skins & Personal Records */}
          <section className="bg-white/80 p-4 sm:p-5 rounded-2xl border border-pink-100 shadow-sm space-y-2">
            <h3 className="text-lg font-black text-[#1f1a1d] flex items-center gap-2 border-b border-pink-100 pb-2">
              <span className="material-symbols-outlined text-pink-600">palette</span>
              <span>4. Candy Skins & Hall of Fame</span>
            </h3>
            <p className="text-xs sm:text-sm">
              • <strong>Candy Dress-Up:</strong> Unlock custom gummy themes (Honey Drop, Strawberry Syrup, Cosmic Nebula, Mint Berry). Each equipped skin grants unique score multipliers or coin yield bonuses!
              <br />
              • <strong>Hall of Fame:</strong> Check the Records tab to review your personal top 50 historic scores and track your improvement over time.
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white border-t border-pink-100 flex items-center justify-between shrink-0">
          <span className="text-xs font-bold text-[#b60059]">Ready to pop some juicy candy?</span>
          <button
            onClick={() => {
              sfx.pop();
              onClose();
            }}
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#e30071] to-[#b60059] text-white font-black text-sm shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            Got it, Let's Play!
          </button>
        </div>
      </div>
    </div>
  );
};
