import 'package:flutter/material.dart';
import '../models/game_models.dart';
import 'tabs/modes_tab.dart';
import 'tabs/skins_tab.dart';
import 'tabs/leaderboard_tab.dart';
import 'tabs/upgrades_tab.dart';
import 'tabs/profile_tab.dart';

class MainNavigationScreen extends StatefulWidget {
  const MainNavigationScreen({super.key});

  @override
  State<MainNavigationScreen> createState() => _MainNavigationScreenState();
}

class _MainNavigationScreenState extends State<MainNavigationScreen> {
  int _activeIndex = 0;
  GameMode _currentMode = GameMode.classic;

  int _score = 12450;
  int _xp = 750;
  int _level = 42;
  int _coins = 4850;
  int _streakCount = 1;
  bool _soundEnabled = true;
  bool _dailyQuestClaimed = false;

  late List<SkinItem> _skins;
  late List<UpgradeItem> _upgrades;
  late List<PersonalRecord> _historyRecords;
  late List<ClaimRecord> _claimRecords;

  static const _tabIcons = [
    Icons.sports_esports, Icons.palette, Icons.emoji_events,
    Icons.upgrade, Icons.menu,
  ];

  static const _tabLabels = ['Modes', 'Skins', 'Records', 'Upgrades', 'Menu'];

  @override
  void initState() {
    super.initState();
    _skins = List<SkinItem>.from(SkinItem.initialSkins);
    _upgrades = List<UpgradeItem>.from(UpgradeItem.initialList);
    _historyRecords = [
      const PersonalRecord(id: 'rec_1', score: 12450, modeName: 'Classic Endless', date: 'Just today'),
      const PersonalRecord(id: 'rec_2', score: 8920, modeName: 'Time Attack Blitz', date: 'Yesterday'),
      const PersonalRecord(id: 'rec_3', score: 6540, modeName: 'Classic Endless', date: '3 days ago'),
    ];
    _claimRecords = [
      const ClaimRecord(id: 'cr_init_1', title: 'Welcome Starter Pack', reward: '+500 🪙', date: 'Account Created', category: ClaimCategory.welcomeGift),
    ];
  }

  int get maxXp => 1000 + _level * 250;
  SkinItem get equippedSkin => _skins.firstWhere((s) => s.equipped, orElse: () => _skins.first);

  void _addCoins(int amount) => setState(() => _coins += amount);
  void _addXp(int amount) => setState(() => _xp += amount);
  void _addScore(int pts) => setState(() => _score += pts);

  void _buyUpgrade(UpgradeItem upgrade) {
    if (_coins < upgrade.cost) return;
    setState(() {
      _coins -= upgrade.cost;
      _upgrades = _upgrades.map((u) =>
        u.id == upgrade.id ? u.copyWith(level: u.level + 1, cost: (u.cost * 1.55).round()) : u
      ).toList();
    });
  }

  void _unlockSkin(SkinItem skin) {
    if (_coins < skin.price) return;
    setState(() {
      _coins -= skin.price;
      _skins = _skins.map((s) =>
        s.id == skin.id ? s.copyWith(unlocked: true, equipped: true) : s.copyWith(equipped: false)
      ).toList();
    });
  }

  void _equipSkin(SkinItem skin) {
    setState(() {
      _skins = _skins.map((s) => s.copyWith(equipped: s.id == skin.id)).toList();
    });
  }

  void _claimDailyQuest() {
    setState(() { _dailyQuestClaimed = true; _coins += 500; });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFFFF7F9),
      body: _buildActiveTab(),
      bottomNavigationBar: _buildBottomNav(),
    );
  }

  Widget _buildActiveTab() {
    // Only build the active tab — not IndexedStack which builds all 5 at once
    switch (_activeIndex) {
      case 0:
        return ModesTab(
          currentMode: _currentMode,
          onSelectMode: (mode) => setState(() { _score = 0; _currentMode = mode; }),
          onClaimDailyQuest: _claimDailyQuest,
          dailyQuestClaimed: _dailyQuestClaimed,
        );
      case 1:
        return SkinsTab(
          skins: _skins, equippedSkin: equippedSkin,
          onEquipSkin: _equipSkin, onUnlockSkin: _unlockSkin, coins: _coins,
        );
      case 2:
        return LeaderboardTab(playerScore: _score, historyRecords: _historyRecords);
      case 3:
        return UpgradesTab(upgrades: _upgrades, coins: _coins, onBuyUpgrade: _buyUpgrade);
      case 4:
        return ProfileTab(
          level: _level, xp: _xp, maxXp: maxXp, coins: _coins,
          streakCount: _streakCount, soundEnabled: _soundEnabled,
          onToggleSound: () => setState(() => _soundEnabled = !_soundEnabled),
          onOpenGuide: () {}, onOpenSettings: () {},
          onOpenStreak: () {}, onOpenClaimHistory: () {},
        );
      default:
        return const SizedBox.shrink();
    }
  }

  Widget _buildBottomNav() {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white.withAlpha(240),
        borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
        boxShadow: [
          BoxShadow(color: Colors.pink.withAlpha(30), blurRadius: 30, offset: const Offset(0, -8)),
        ],
      ),
      child: SafeArea(
        top: false,
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 8),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceAround,
            children: List.generate(5, (i) {
              final isActive = _activeIndex == i;
              return GestureDetector(
                onTap: () => setState(() => _activeIndex = i),
                behavior: HitTestBehavior.opaque,
                child: AnimatedContainer(
                  duration: const Duration(milliseconds: 250),
                  padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                  decoration: BoxDecoration(
                    color: isActive ? const Color(0xFFB60059) : Colors.transparent,
                    borderRadius: BorderRadius.circular(999),
                  ),
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Icon(_tabIcons[i],
                        color: isActive ? Colors.white : Colors.grey[600], size: 24),
                      const SizedBox(height: 2),
                      Text(_tabLabels[i], style: TextStyle(
                        fontSize: 10,
                        fontWeight: isActive ? FontWeight.w900 : FontWeight.w600,
                        color: isActive ? Colors.white : Colors.grey[600],
                      )),
                    ],
                  ),
                ),
              );
            }),
          ),
        ),
      ),
    );
  }
}
