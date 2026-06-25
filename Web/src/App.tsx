import React, { useState, useEffect, useCallback } from 'react';
import { TabType, GameMode, SkinItem, UpgradeItem } from './types';
import { INITIAL_SKINS, UPGRADES_LIST } from './data';
import { TopNavbar } from './components/TopNavbar';
import { BottomNavbar } from './components/BottomNavbar';
import { GameplayArena } from './components/GameplayArena';
import { ModesTab } from './components/ModesTab';
import { SkinsTab } from './components/SkinsTab';
import { LeaderboardTab, PersonalRecordItem } from './components/LeaderboardTab';
import { UpgradesTab } from './components/UpgradesTab';
import { ProfileTab } from './components/ProfileTab';
import { SettingsModal } from './components/SettingsModal';
import { GuideModal } from './components/GuideModal';
import { DailyStreakModal } from './components/DailyStreakModal';
import { ClaimHistoryModal } from './components/ClaimHistoryModal';
import { ClaimRecord } from './types';
import { sfx } from './lib/audio';

const MODE_NAMES: Record<GameMode, string> = {
  classic: 'Classic Endless',
  time_attack: 'Time Attack Blitz',
  boss_challenge: 'Giant Boss Challenge',
  zen: 'Zen Bowl',
};

const INITIAL_HISTORY: PersonalRecordItem[] = [
  { id: 'rec_1', score: 12450, modeName: 'Classic Endless', date: 'Just today' },
  { id: 'rec_2', score: 8920, modeName: 'Time Attack Blitz', date: 'Yesterday' },
  { id: 'rec_3', score: 6540, modeName: 'Classic Endless', date: '3 days ago' },
];

export default function App() {
  // Load state from local storage or defaults
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<TabType>('modes');
  const [mode, setMode] = useState<GameMode>('classic');
  const [score, setScore] = useState<number>(() => {
    const saved = localStorage.getItem('jbs_score');
    return saved ? parseInt(saved, 10) : 12450;
  });
  const [historyRecords, setHistoryRecords] = useState<PersonalRecordItem[]>(() => {
    const saved = localStorage.getItem('jbs_history');
    return saved ? JSON.parse(saved) : INITIAL_HISTORY;
  });
  const [xp, setXp] = useState<number>(() => {
    const saved = localStorage.getItem('jbs_xp');
    return saved ? parseInt(saved, 10) : 750;
  });
  const [level, setLevel] = useState<number>(() => {
    const saved = localStorage.getItem('jbs_lvl');
    return saved ? parseInt(saved, 10) : 42;
  });
  const [coins, setCoins] = useState<number>(() => {
    const saved = localStorage.getItem('jbs_coins');
    return saved ? parseInt(saved, 10) : 4850;
  });
  const [skins, setSkins] = useState<SkinItem[]>(() => {
    const saved = localStorage.getItem('jbs_skins');
    return saved ? JSON.parse(saved) : INITIAL_SKINS;
  });
  const [upgrades, setUpgrades] = useState<UpgradeItem[]>(() => {
    const saved = localStorage.getItem('jbs_upgrades');
    return saved ? JSON.parse(saved) : UPGRADES_LIST;
  });
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem('jbs_snd');
    return saved ? JSON.parse(saved) : true;
  });
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [dailyQuestClaimed, setDailyQuestClaimed] = useState<boolean>(() => {
    return localStorage.getItem('jbs_quest') === 'true';
  });
  const [streakCount, setStreakCount] = useState<number>(() => {
    const saved = localStorage.getItem('jbs_streak');
    return saved ? parseInt(saved, 10) : 1;
  });
  const [streakClaimedToday, setStreakClaimedToday] = useState<boolean>(() => {
    const todayStr = new Date().toDateString();
    return localStorage.getItem('jbs_streak_claimed_date') === todayStr;
  });
  const [isStreakModalOpen, setIsStreakModalOpen] = useState<boolean>(false);
  const [isClaimHistoryOpen, setIsClaimHistoryOpen] = useState<boolean>(false);
  const [claimRecords, setClaimRecords] = useState<ClaimRecord[]>(() => {
    const saved = localStorage.getItem('jbs_claim_records');
    if (saved) {
      try { return JSON.parse(saved); } catch { return []; }
    }
    return [
      { id: 'cr_init_1', title: 'Welcome Starter Pack', reward: '+500 🪙', date: 'Account Created', category: 'Welcome Gift' }
    ];
  });

  const addClaimRecord = useCallback((title: string, reward: string, category: ClaimRecord['category']) => {
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newRec: ClaimRecord = {
      id: `cr_${Date.now()}_${Math.random()}`,
      title,
      reward,
      date: `Today ${nowStr}`,
      category
    };
    setClaimRecords((prev) => [newRec, ...prev.slice(0, 49)]);
  }, []);

  const equippedSkin = skins.find((s) => s.equipped) || skins[0];

  // Save to LocalStorage (Debounced for smooth 60 FPS performance)
  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('jbs_score', score.toString());
      localStorage.setItem('jbs_history', JSON.stringify(historyRecords));
      localStorage.setItem('jbs_xp', xp.toString());
      localStorage.setItem('jbs_lvl', level.toString());
      localStorage.setItem('jbs_coins', coins.toString());
      localStorage.setItem('jbs_skins', JSON.stringify(skins));
      localStorage.setItem('jbs_upgrades', JSON.stringify(upgrades));
      localStorage.setItem('jbs_snd', JSON.stringify(soundEnabled));
      localStorage.setItem('jbs_quest', dailyQuestClaimed ? 'true' : 'false');
      localStorage.setItem('jbs_streak', streakCount.toString());
      localStorage.setItem('jbs_claim_records', JSON.stringify(claimRecords));
    }, 500);
    return () => clearTimeout(timer);
  }, [score, historyRecords, xp, level, coins, skins, upgrades, soundEnabled, dailyQuestClaimed, streakCount, claimRecords]);

  // Daily Login Streak tracker
  useEffect(() => {
    const todayStr = new Date().toDateString();
    const lastLogin = localStorage.getItem('jbs_last_login_date');
    if (lastLogin !== todayStr) {
      if (!lastLogin) {
        setStreakCount(1);
      } else {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (lastLogin === yesterday.toDateString()) {
          setStreakCount((s) => s + 1);
        } else {
          setStreakCount(1);
        }
      }
      setStreakClaimedToday(false);
      setIsStreakModalOpen(true);
      localStorage.setItem('jbs_last_login_date', todayStr);
    }
  }, []);

  const maxXp = 1000 + level * 250;

  // Add Score handler
  const handleAddScore = useCallback((pts: number) => {
    setScore((prev) => prev + pts);
  }, []);

  // Add Coins handler
  const handleAddCoins = useCallback((amount: number) => {
    setCoins((prev) => prev + amount);
  }, []);

  // Add XP handler with Level Up celebration
  const handleAddXp = useCallback((amount: number) => {
    setXp((prev) => {
      const nextXp = prev + amount;
      if (nextXp >= maxXp) {
        // Celebratory Level Up!
        sfx.levelUp();
        setLevel((l) => l + 1);
        setCoins((c) => c + 350); // level up bonus
        return nextXp - maxXp;
      }
      return nextXp;
    });
  }, [maxXp]);

  // Idle generator loop
  const idleSyrupUpg = upgrades.find((u) => u.id === 'idle_syrup')!;
  useEffect(() => {
    if (idleSyrupUpg.level > 1 && isPlaying) {
      const rate = (idleSyrupUpg.level - 1) * 15;
      const interval = setInterval(() => {
        setScore((s) => s + rate);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [idleSyrupUpg.level, isPlaying]);

  // Buy upgrade
  const handleBuyUpgrade = (upgrade: UpgradeItem) => {
    if (coins < upgrade.cost) return;
    setCoins((prev) => prev - upgrade.cost);
    setUpgrades((prev) =>
      prev.map((u) => {
        if (u.id === upgrade.id) {
          return {
            ...u,
            level: u.level + 1,
            cost: Math.round(u.cost * 1.55),
          };
        }
        return u;
      })
    );
  };

  // Unlock skin
  const handleUnlockSkin = (skin: SkinItem) => {
    if (coins < skin.price) return;
    setCoins((prev) => prev - skin.price);
    setSkins((prev) =>
      prev.map((s) => (s.id === skin.id ? { ...s, unlocked: true, equipped: true } : { ...s, equipped: false }))
    );
  };

  // Equip skin
  const handleEquipSkin = (skin: SkinItem) => {
    setSkins((prev) =>
      prev.map((s) => ({
        ...s,
        equipped: s.id === skin.id,
      }))
    );
  };

  // Claim Daily Quest
  const handleClaimDailyQuest = () => {
    setDailyQuestClaimed(true);
    setCoins((prev) => prev + 500);
    addClaimRecord('Daily Popping Quest', '+500 🪙', 'Daily Quest');
  };

  // Exit Game & save personal record
  const handleExitGame = () => {
    if (score > 0) {
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const newRec: PersonalRecordItem = {
        id: `rec_${Date.now()}`,
        score: score,
        modeName: MODE_NAMES[mode] || 'Classic Endless',
        date: `Today ${nowStr}`,
      };
      setHistoryRecords((prev) => [newRec, ...prev.slice(0, 49)]);
    }
    setIsPlaying(false);
  };

  // Reset Progress
  const handleResetProgress = () => {
    localStorage.clear();
    setScore(0);
    setHistoryRecords([]);
    setXp(0);
    setLevel(1);
    setCoins(500);
    setSkins(INITIAL_SKINS);
    setUpgrades(UPGRADES_LIST);
    setDailyQuestClaimed(false);
    setStreakCount(1);
    setStreakClaimedToday(false);
    setClaimRecords([
      { id: 'cr_init_1', title: 'Welcome Starter Pack', reward: '+500 🪙', date: 'Account Created', category: 'Welcome Gift' }
    ]);
    setIsPlaying(false);
  };

  const blastRadiusUpgrade = upgrades.find((u) => u.id === 'blast_radius')?.level || 1;
  const comboWindowUpgrade = upgrades.find((u) => u.id === 'combo_extender')?.level || 1;

  return (
    <div className="min-h-screen bg-[#fff7f9] text-[#1f1a1d] flex flex-col selection:bg-pink-300 selection:text-pink-900 overflow-x-hidden font-sans">
      {/* Top Fixed App Bar */}
      <TopNavbar
        level={level}
        coins={coins}
        onOpenSettings={() => setIsSettingsOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        isPlaying={isPlaying}
        onExitGame={handleExitGame}
        onOpenGuide={() => setIsGuideOpen(true)}
        streakCount={streakCount}
        onOpenStreak={() => setIsStreakModalOpen(true)}
      />

      {/* Main Content Area: Independent Play Arena OR Lobby Tabs */}
      {isPlaying ? (
        <div className="flex-1 flex flex-col w-full">
          <GameplayArena
            mode={mode}
            score={score}
            onAddScore={handleAddScore}
            xp={xp}
            maxXp={maxXp}
            onAddXp={handleAddXp}
            level={level}
            equippedSkin={equippedSkin}
            coins={coins}
            onAddCoins={handleAddCoins}
            blastRadiusUpgrade={blastRadiusUpgrade}
            comboWindowUpgrade={comboWindowUpgrade}
            onBossDefeated={() => addClaimRecord(`Giant Boss Defeated (Lvl ${level})`, '+1000 🪙 & XP', 'Boss Defeat')}
          />
        </div>
      ) : (
        <>
          <div className="flex-1 flex flex-col w-full">
            {activeTab === 'modes' && (
              <ModesTab
                currentMode={mode}
                onSelectMode={(selectedMode) => {
                  setScore(0); // reset score for new run
                  setMode(selectedMode);
                  setIsPlaying(true);
                }}
                onClaimDailyQuest={handleClaimDailyQuest}
                dailyQuestClaimed={dailyQuestClaimed}
              />
            )}

            {activeTab === 'skins' && (
              <SkinsTab
                skins={skins}
                equippedSkin={equippedSkin}
                onEquipSkin={handleEquipSkin}
                onUnlockSkin={handleUnlockSkin}
                coins={coins}
              />
            )}

            {activeTab === 'leaders' && (
              <LeaderboardTab playerScore={score} historyRecords={historyRecords} />
            )}

            {activeTab === 'upgrades' && (
              <UpgradesTab upgrades={upgrades} coins={coins} onBuyUpgrade={handleBuyUpgrade} />
            )}

            {activeTab === 'profile' && (
              <ProfileTab
                level={level}
                xp={xp}
                maxXp={maxXp}
                coins={coins}
                streakCount={streakCount}
                soundEnabled={soundEnabled}
                onToggleSound={() => setSoundEnabled((prev) => !prev)}
                onOpenGuide={() => setIsGuideOpen(true)}
                onOpenSettings={() => setIsSettingsOpen(true)}
                onOpenStreak={() => setIsStreakModalOpen(true)}
                onOpenClaimHistory={() => setIsClaimHistoryOpen(true)}
              />
            )}
          </div>

          {/* Bottom Fixed Navigation Bar (Only in Lobby) */}
          <BottomNavbar activeTab={activeTab} onTabChange={setActiveTab} />
        </>
      )}

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onResetProgress={handleResetProgress}
      />

      {/* Guide Modal */}
      <GuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />

      {/* Daily Streak Modal */}
      <DailyStreakModal
        isOpen={isStreakModalOpen}
        onClose={() => setIsStreakModalOpen(false)}
        streakCount={streakCount}
        claimedToday={streakClaimedToday}
        onClaimConsistencyBonus={(amount) => {
          handleAddCoins(amount);
          setStreakClaimedToday(true);
          localStorage.setItem('jbs_streak_claimed_date', new Date().toDateString());
          setIsStreakModalOpen(false);
          addClaimRecord(`Day ${streakCount} Login Streak`, `+${amount} 🪙`, 'Daily Login');
        }}
      />

      {/* Claim History Modal */}
      <ClaimHistoryModal
        isOpen={isClaimHistoryOpen}
        onClose={() => setIsClaimHistoryOpen(false)}
        records={claimRecords}
        onClearHistory={() => setClaimRecords([])}
      />
    </div>
  );
}
