import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GameMode, BubbleEntity, ParticleEntity, SkinItem } from '../types';
import { CANDY_TIERS } from '../data';
import { sfx } from '../lib/audio';

interface GameplayArenaProps {
  mode: GameMode;
  score: number;
  onAddScore: (pts: number) => void;
  xp: number;
  maxXp: number;
  onAddXp: (amount: number) => void;
  level: number;
  equippedSkin: SkinItem;
  coins: number;
  onAddCoins: (coins: number) => void;
  blastRadiusUpgrade: number;
  comboWindowUpgrade: number;
  onBossDefeated?: () => void;
}

export const GameplayArena: React.FC<GameplayArenaProps> = ({
  mode,
  score,
  onAddScore,
  xp,
  maxXp,
  onAddXp,
  level,
  equippedSkin,
  onAddCoins,
  blastRadiusUpgrade,
  comboWindowUpgrade,
  onBossDefeated,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const bubblesRef = useRef<BubbleEntity[]>([]);
  const lastTrailRef = useRef<{ x: number; y: number; time: number }>({ x: 0, y: 0, time: 0 });
  const comboRef = useRef<number>(0);
  const [bubbles, setBubbles] = useState<BubbleEntity[]>([]);
  const [particles, setParticles] = useState<ParticleEntity[]>([]);
  const [combo, setCombo] = useState<number>(0);
  const [comboTimer, setComboTimer] = useState<number>(0);
  const [bossHp, setBossHp] = useState<number>(10000);
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [shake, setShake] = useState<boolean>(false);
  const [floatingTexts, setFloatingTexts] = useState<{ id: string; text: string; x: number; y: number; color: string }[]>([]);

  const maxComboWindow = 2.5 + comboWindowUpgrade * 0.5;
  const currentMultiplier = 1 + combo * 0.2 + (equippedSkin.id === 'honey_drop' ? 0.3 : 0);
  const comboProgress = Math.min(100, Math.max(0, (comboTimer / maxComboWindow) * 100));

  // Spawn initial bubbles
  useEffect(() => {
    const initBubbles: BubbleEntity[] = [
      { id: 'b1', tier: 1, x: 50, y: 55, vx: 0.1, vy: -0.05, radius: 45 },
      { id: 'b2', tier: 2, x: 35, y: 40, vx: -0.08, vy: 0.06, radius: 55 },
      { id: 'b3', tier: 1, x: 65, y: 68, vx: -0.12, vy: -0.04, radius: 45 },
      { id: 'b4', tier: 3, x: 48, y: 72, vx: 0.05, vy: 0.08, radius: 68 },
      { id: 'b5', tier: 2, x: 68, y: 45, vx: 0.07, vy: -0.09, radius: 55 },
    ];
    bubblesRef.current = initBubbles;
    setBubbles(initBubbles);
    if (mode === 'time_attack') setTimeLeft(60);
    if (mode === 'boss_challenge') setBossHp(10000 + level * 500);
  }, [mode, level]);

  // Combo decay timer
  useEffect(() => {
    if (comboTimer > 0) {
      const timer = setTimeout(() => {
        setComboTimer((prev) => Math.max(0, prev - 0.1));
      }, 100);
      return () => clearTimeout(timer);
    } else if (combo > 0) {
      comboRef.current = 0;
      setCombo(0);
    }
  }, [comboTimer, combo]);

  // Time attack timer
  useEffect(() => {
    if (mode === 'time_attack' && timeLeft > 0) {
      const interval = setInterval(() => {
        setTimeLeft((prev) => Math.max(0, prev - 1));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [mode, timeLeft]);

  // Trigger screen shake
  const triggerShake = useCallback(() => {
    setShake(true);
    setTimeout(() => setShake(false), 220);
  }, []);

  // Spawn colorful particle burst
  const spawnParticles = useCallback((x: number, y: number, colorHex: string) => {
    const newParticles: ParticleEntity[] = [];
    for (let i = 0; i < 14; i++) {
      const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.3;
      const speed = Math.random() * 4 + 2 + blastRadiusUpgrade * 0.5;
      newParticles.push({
        id: `p_${Date.now()}_${i}`,
        x,
        y,
        color: colorHex,
        size: Math.random() * 12 + 6,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
      });
    }
    setParticles((prev) => [...prev, ...newParticles]);
  }, [blastRadiusUpgrade]);

  // Spawn floating score text (+120!)
  const spawnFloatingText = useCallback((text: string, x: number, y: number, color = '#b60059') => {
    const id = `txt_${Date.now()}_${Math.random()}`;
    setFloatingTexts((prev) => [...prev, { id, text, x, y, color }]);
    setTimeout(() => {
      setFloatingTexts((prev) => prev.filter((t) => t.id !== id));
    }, 900);
  }, []);

  // Spawn tactile visual particle trail on touch/pointer movement
  const handlePointerMove = useCallback((clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const now = Date.now();
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;

    if (x < 0 || x > 100 || y < 0 || y > 100) return;

    const dx = x - lastTrailRef.current.x;
    const dy = y - lastTrailRef.current.y;
    const distSq = dx * dx + dy * dy;

    // Spawn trail if moved at least ~1.5% distance or 28ms elapsed
    if (distSq > 1.5 || now - lastTrailRef.current.time > 28) {
      lastTrailRef.current = { x, y, time: now };

      const trailColors = ['#ff4d94', '#00f2fe', '#ffd700', '#ffb1c5', '#c6ffdd', '#ff9a9e', '#a18cd1'];
      const randomColor = trailColors[Math.floor(Math.random() * trailColors.length)];

      const newParticle: ParticleEntity = {
        id: `trail_${now}_${Math.random()}`,
        x: x + (Math.random() - 0.5) * 1.5,
        y: y + (Math.random() - 0.5) * 1.5,
        color: randomColor,
        size: Math.random() * 8 + 4,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4 - 0.15, // slight upward float before falling with gravity
        alpha: 0.85,
      };

      setParticles((prev) => [...prev, newParticle]);
    }
  }, []);

  // Unified Physics & Collision Loop (Prevents freezing & infinite render cascades)
  useEffect(() => {
    let animId: number;
    const updatePhysics = () => {
      let curr = bubblesRef.current;
      if (curr && curr.length > 0) {
        // 1. Move bubbles & bounce off container boundaries
        curr = curr.map((b) => {
          let nextX = b.x + b.vx;
          let nextY = b.y + b.vy;
          let nextVx = b.vx;
          let nextVy = b.vy;

          if (nextX <= 12 || nextX >= 88) {
            nextVx = -nextVx * 0.95;
            nextX = Math.max(12, Math.min(88, nextX));
          }
          if (nextY <= 15 || nextY >= 85) {
            nextVy = -nextVy * 0.95;
            nextY = Math.max(15, Math.min(85, nextY));
          }

          nextVx += (Math.random() - 0.5) * 0.015;
          nextVy += (Math.random() - 0.5) * 0.015;

          const speed = Math.sqrt(nextVx * nextVx + nextVy * nextVy);
          if (speed > 0.4) {
            nextVx = (nextVx / speed) * 0.4;
            nextVy = (nextVy / speed) * 0.4;
          }

          return { ...b, x: nextX, y: nextY, vx: nextVx, vy: nextVy };
        });

        // 2. Check collision & merge inside the physics loop
        if (curr.length >= 2) {
          let m1 = -1;
          let m2 = -1;
          let evolved: BubbleEntity | null = null;

          for (let i = 0; i < curr.length; i++) {
            for (let j = i + 1; j < curr.length; j++) {
              const b1 = curr[i];
              const b2 = curr[j];
              if (b1.tier !== b2.tier) continue;

              const dx = b1.x - b2.x;
              const dy = b1.y - b2.y;
              const distSq = dx * dx + dy * dy;
              const collisionThresholdSq = Math.pow((b1.radius + b2.radius) * 0.1, 2) * 1.8;

              if (distSq < collisionThresholdSq) {
                m1 = i;
                m2 = j;
                const mergedTier = Math.min(7, b1.tier + 1);
                const midX = (b1.x + b2.x) / 2;
                const midY = (b1.y + b2.y) / 2;
                const tierData = CANDY_TIERS.find((t) => t.tier === mergedTier) || CANDY_TIERS[0];

                const nc = comboRef.current + 1;
                comboRef.current = nc;
                setCombo(nc);

                const multiplier = Math.min(10, 1 + nc * 0.2 + (equippedSkin.id === 'honey_drop' ? 0.3 : 0));
                const earnedPoints = Math.round(tierData.points * multiplier);
                onAddScore(earnedPoints);
                onAddXp(20 * (equippedSkin.id === 'peppermint' ? 1.1 : 1));
                if (nc >= 3) onAddCoins(Math.round(earnedPoints * 0.1));
                if (mode === 'boss_challenge') {
                  setBossHp((hp) => {
                    const nextHp = Math.max(0, hp - earnedPoints * 2);
                    if (hp > 0 && nextHp === 0 && onBossDefeated) {
                      sfx.levelUp();
                      onBossDefeated();
                    }
                    return nextHp;
                  });
                }

                const maxWindow = 2.5 + comboWindowUpgrade * 0.5;
                setComboTimer(maxWindow);

                sfx.merge(mergedTier);
                triggerShake();

                spawnParticles(midX, midY, mergedTier === 7 ? '#00f2fe' : '#ff4d94');
                spawnFloatingText(`+${tierData.points}`, midX, midY, mergedTier >= 5 ? '#fd9000' : '#b60059');

                evolved = {
                  id: `b_merged_${Date.now()}_${Math.random()}`,
                  tier: mergedTier,
                  x: midX,
                  y: midY,
                  vx: (Math.random() - 0.5) * 0.2,
                  vy: -0.15,
                  radius: tierData.size,
                };
                break;
              }
            }
            if (m1 !== -1) break;
          }

          if (m1 !== -1 && evolved) {
            curr = curr.filter((_, idx) => idx !== m1 && idx !== m2);
            curr.push(evolved);
          }
        }

        bubblesRef.current = curr;
        setBubbles(curr);
      }

      // 3. Update particles
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.15,
            alpha: p.alpha - 0.035,
          }))
          .filter((p) => p.alpha > 0)
      );

      animId = requestAnimationFrame(updatePhysics);
    };

    animId = requestAnimationFrame(updatePhysics);
    return () => cancelAnimationFrame(animId);
  }, [equippedSkin.id, mode, onAddCoins, onAddScore, onAddXp, comboWindowUpgrade, spawnFloatingText, spawnParticles, triggerShake]);

  // User click to drop a new candy or pop a bubble (Direct O(1) ref mutation without queue congestion)
  const handleArenaClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;

    let clickedBubble = false;
    let poppedX = 0;
    let poppedY = 0;
    bubblesRef.current = bubblesRef.current.map((b) => {
      const dist = Math.sqrt(Math.pow(b.x - clickX, 2) + Math.pow(b.y - clickY, 2));
      if (!clickedBubble && dist < (b.radius / rect.width) * 100 * 1.5) {
        clickedBubble = true;
        poppedX = b.x;
        poppedY = b.y;
        sfx.pop(1.2);
        spawnParticles(b.x, b.y, '#ffdcc1');
        return {
          ...b,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
        };
      }
      return b;
    });

    if (clickedBubble) {
      setComboTimer(maxComboWindow);
      const nc = comboRef.current + 1;
      comboRef.current = nc;
      setCombo(nc);
      const pts = Math.round(10 * (1 + nc * 0.2 + (equippedSkin.id === 'honey_drop' ? 0.3 : 0)));
      onAddScore(pts);
      spawnFloatingText(`+${pts}`, poppedX, poppedY, '#b60059');
      if (nc >= 3 && nc % 5 === 0) sfx.combo(nc);
    } else if (bubblesRef.current.length < 24) {
      sfx.pop(0.9);
      const newTier = Math.random() > 0.75 ? 2 : 1;
      const tierInfo = CANDY_TIERS.find((t) => t.tier === newTier)!;
      const newBubble: BubbleEntity = {
        id: `b_spawn_${Date.now()}_${Math.random()}`,
        tier: newTier,
        x: Math.max(15, Math.min(85, clickX)),
        y: Math.max(15, Math.min(85, clickY)),
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: tierInfo.size,
      };
      bubblesRef.current.push(newBubble);
      spawnParticles(newBubble.x, newBubble.y, '#ffb1c5');
    }
  };

  const xpPercent = Math.min(100, Math.round((xp / maxXp) * 100));

  return (
    <main className="flex-1 relative flex flex-col items-center justify-center pt-24 pb-32 w-full max-w-4xl mx-auto px-4 select-none">
      {/* Background Atmosphere Glows */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#FFF0F5] via-[#FFE4E1] to-[#FFF7F9] pointer-events-none rounded-3xl overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-pink-300/25 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-amber-300/20 rounded-full blur-3xl animate-pulse duration-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-lime-200/15 rounded-full blur-[100px]"></div>
      </div>

      {/* Top Gameplay HUD */}
      <div className="w-full max-w-md space-y-5 mb-4 relative z-20">
        {/* XP Tube Progress Bar */}
        <div className="bg-white/70 backdrop-blur-xl p-4 rounded-2xl shadow-lg border border-white/80">
          <div className="flex justify-between items-end mb-2">
            <span className="text-xs uppercase tracking-widest text-[#b60059] font-black flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm animate-spin">auto_awesome</span>
              Merge XP
            </span>
            <span className="text-xs font-extrabold text-[#5c3f46]">
              {xp.toLocaleString()} / {maxXp.toLocaleString()}
            </span>
          </div>
          <div className="h-6 w-full bg-[#efe6ea] rounded-full overflow-hidden border-2 border-white relative shadow-inner">
            <div
              className="h-full strawberry-syrup rounded-full relative overflow-hidden transition-all duration-500 ease-out flex items-center"
              style={{ width: `${Math.max(8, xpPercent)}%` }}
            >
              {/* Liquid Drifting Bubbles inside bar */}
              <div className="absolute inset-0 opacity-40 flex gap-3 animate-pulse items-center px-2">
                <div className="w-3.5 h-3.5 bg-white rounded-full"></div>
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <div className="w-3 h-3 bg-white rounded-full"></div>
                <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
              </div>
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/30"></div>
            </div>
          </div>
        </div>

        {/* Boss HP Bar or Time Attack Banner */}
        {mode === 'boss_challenge' && (
          <div className="bg-[#ba1a1a]/90 text-white p-3.5 rounded-2xl shadow-xl border-2 border-red-300 animate-pulse">
            <div className="flex justify-between items-center mb-1 text-xs font-extrabold tracking-wider uppercase">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">sports_esports</span>
                Giant Gummy Boss
              </span>
              <span>{bossHp > 0 ? `${bossHp.toLocaleString()} HP` : 'DEFEATED! 🎉'}</span>
            </div>
            <div className="w-full bg-red-950 h-3 rounded-full overflow-hidden border border-white/40">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-lime-400 transition-all duration-300"
                style={{ width: `${Math.min(100, Math.max(0, (bossHp / (10000 + level * 500)) * 100))}%` }}
              ></div>
            </div>
          </div>
        )}

        {mode === 'time_attack' && (
          <div className="bg-[#fd9000] text-white px-4 py-2 rounded-xl shadow-lg border-2 border-amber-200 flex justify-between items-center font-extrabold">
            <span className="flex items-center gap-1.5 uppercase tracking-wide text-xs">
              <span className="material-symbols-outlined animate-spin">timer</span>
              Time Attack Rush
            </span>
            <span className={`text-xl font-black ${timeLeft <= 10 ? 'text-red-900 animate-pulse' : ''}`}>
              {timeLeft}s
            </span>
          </div>
        )}

        {/* Score Counter Display */}
        <div className="text-center pt-1">
          <p className="text-xs font-bold text-[#5c3f46] uppercase tracking-[0.25em] mb-0.5">Current Score</p>
          <h2 className="text-5xl sm:text-6xl font-black text-[#b60059] drop-shadow-[0_4px_12px_rgba(186,0,92,0.35)] tracking-tight">
            {score.toLocaleString()}
          </h2>
        </div>
      </div>

      {/* Combo Multiplier & Decay Progress Bar */}
      {combo > 0 && (
        <div className="mb-4 w-full max-w-sm mx-auto bg-gradient-to-r from-[#fd9000] via-[#ff4d94] to-[#e30071] p-3 sm:p-3.5 rounded-2xl shadow-[0_10px_30px_rgba(253,144,0,0.35)] border-2 border-white transform -rotate-1 hover:rotate-0 transition-all cursor-default z-30">
          <div className="flex items-center justify-between text-white font-black mb-1.5 px-1">
            <div className="flex items-center gap-1.5 text-base sm:text-lg tracking-tight">
              <span className="material-symbols-outlined animate-spin text-amber-200">auto_awesome</span>
              <span>COMBO x{combo}</span>
            </div>
            <div className="bg-white/25 backdrop-blur-md px-2.5 py-0.5 rounded-lg border border-white/50 text-amber-100 text-xs sm:text-sm tracking-wider shadow-sm">
              {currentMultiplier.toFixed(1)}x MULTIPLIER 🔥
            </div>
          </div>
          {/* Progress Bar that Drains Over Time */}
          <div className="w-full bg-black/30 h-2.5 sm:h-3 rounded-full overflow-hidden p-0.5 border border-white/30 shadow-inner">
            <div
              className={`h-full rounded-full transition-all duration-100 ease-linear ${
                comboProgress <= 25 ? 'bg-red-300 animate-pulse' : 'bg-gradient-to-r from-amber-200 to-white shadow-[0_0_10px_#fff]'
              }`}
              style={{ width: `${comboProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Central Interactive Candy Arena Container */}
      <div
        ref={containerRef}
        onClick={handleArenaClick}
        onPointerMove={(e) => handlePointerMove(e.clientX, e.clientY)}
        onTouchMove={(e) => {
          if (e.touches && e.touches[0]) {
            handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        className={`relative w-full max-w-lg h-[430px] sm:h-[480px] bg-white/60 backdrop-blur-2xl rounded-3xl border-2 border-white/80 shadow-[0_20px_60px_rgba(186,0,92,0.18)] overflow-hidden cursor-crosshair transition-all ${
          equippedSkin.colorClass
        } bg-opacity-15 ${shake ? 'animate-bowl-shake' : ''}`}
        title="Tap empty space to spawn candy. Tap candies to pop & bounce them together!"
      >
        <div className="gloss-overlay absolute inset-0 z-10 pointer-events-none"></div>

        {/* Ambient background watermark icon */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10 text-[#b60059]">
          <span className="material-symbols-outlined text-[200px]" style={{ fontVariationSettings: "'FILL' 1" }}>
            bubble_chart
          </span>
        </div>

        {/* Instruction overlay when few bubbles */}
        {bubbles.length <= 3 && (
          <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none z-10 animate-pulse px-4">
            <span className="bg-white/80 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold text-[#b60059] shadow-sm border border-pink-200 inline-block">
              ✨ Tap anywhere inside the sugar bowl to drop & merge candies!
            </span>
          </div>
        )}

        {/* Render Floating Candies */}
        {bubbles.map((b) => {
          const tierInfo = CANDY_TIERS.find((t) => t.tier === b.tier) || CANDY_TIERS[0];
          return (
            <div
              key={b.id}
              style={{
                left: `${b.x}%`,
                top: `${b.y}%`,
                width: `${tierInfo.size}px`,
                height: `${tierInfo.size}px`,
                transform: 'translate(-50%, -50%)',
              }}
              className={`absolute rounded-full glossy-bubble flex items-center justify-center transition-transform duration-75 hover:scale-110 active:scale-95 ${tierInfo.colorClass} border-2 ${tierInfo.borderClass} shadow-lg z-20 cursor-pointer`}
            >
              <span className="material-symbols-outlined text-white text-2xl sm:text-3xl drop-shadow-md select-none">
                {tierInfo.icon}
              </span>
            </div>
          );
        })}

        {/* Render Particle Bursts */}
        {particles.map((p) => (
          <div
            key={p.id}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              opacity: p.alpha,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute rounded-full pointer-events-none z-30 shadow-sm"
          />
        ))}

        {/* Render Floating Texts */}
        {floatingTexts.map((ft) => (
          <div
            key={ft.id}
            style={{
              left: `${ft.x}%`,
              top: `${ft.y}%`,
              color: ft.color,
              transform: 'translate(-50%, -100%)',
            }}
            className="absolute font-black text-xl sm:text-2xl pointer-events-none z-40 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] animate-pulse"
          >
            {ft.text}
          </div>
        ))}
      </div>

      {/* Quick Action Toolbar underneath Arena */}
      <div className="flex flex-wrap items-center justify-center gap-3 mt-6 relative z-20">
        <button
          onClick={(e) => {
            e.stopPropagation();
            sfx.pop(1.4);
            const newBubbles: BubbleEntity[] = [1, 2, 3].map((idx) => ({
              id: `b_quick_${Date.now()}_${idx}`,
              tier: idx === 3 ? 2 : 1,
              x: 30 + idx * 15,
              y: 25,
              vx: (Math.random() - 0.5) * 0.4,
              vy: 0.2,
              radius: idx === 3 ? 55 : 45,
            }));
            bubblesRef.current = [...bubblesRef.current.slice(-18), ...newBubbles];
          }}
          className="px-6 py-3 rounded-full strawberry-syrup text-white font-extrabold text-sm shadow-[0_6px_20px_rgba(186,0,92,0.4)] hover:scale-105 active:scale-95 transition-all pressable-btn flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">water_drop</span>
          <span>Drop Sugar Cluster</span>
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            sfx.combo(5);
            triggerShake();
            bubblesRef.current = bubblesRef.current.map((b) => ({
              ...b,
              vx: (Math.random() - 0.5) * 1.5,
              vy: (Math.random() - 0.5) * 1.5,
            }));
          }}
          className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-extrabold text-sm shadow-[0_6px_20px_rgba(253,144,0,0.4)] hover:scale-105 active:scale-95 transition-all pressable-btn flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">cyclone</span>
          <span>Stir Bowl</span>
        </button>
      </div>
    </main>
  );
};
