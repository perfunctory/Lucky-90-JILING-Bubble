import 'package:flutter/material.dart';
import '../../core/theme/app_theme.dart';
import '../../models/game_models.dart';
import '../widgets/juicy_card.dart';

class ModesTab extends StatelessWidget {
  const ModesTab({
    super.key,
    required this.currentMode,
    required this.onSelectMode,
    required this.onClaimDailyQuest,
    required this.dailyQuestClaimed,
  });

  final GameMode currentMode;
  final ValueChanged<GameMode> onSelectMode;
  final VoidCallback onClaimDailyQuest;
  final bool dailyQuestClaimed;

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      padding: const EdgeInsets.fromLTRB(12, 20, 12, 100),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          // Header
          Center(
            child: Column(
              children: [
                Text(
                  'Choose Game Mode',
                  style: AppTextStyles.headlineLarge,
                ),
                const SizedBox(height: 4),
                Text(
                  'Select a mode below to jump into the popping arena',
                  style: AppTextStyles.bodyMedium,
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),

          // Game mode grid
          _buildModeGrid(),
          const SizedBox(height: 16),

          // Daily quest card
          if (!dailyQuestClaimed) _buildDailyQuestCard(),
        ],
      ),
    );
  }

  Widget _buildModeGrid() {
    return Column(
      children: [
        _ModeCard(
          mode: GameMode.classic,
          isSelected: currentMode == GameMode.classic,
          title: 'Classic Endless',
          subtitle: 'Most Popular • Endless',
          icon: Icons.play_circle_fill,
          description:
              'Drop & merge identical sweets endlessly. Trigger rapid chain combos within 2.5s to earn massive score multipliers and bonus Sugar Coins!',
          gradient: AppGradients.strawberrySyrup,
          onTap: () => onSelectMode(GameMode.classic),
          isWide: true,
        ),
        const SizedBox(height: 10),
        Row(
          children: [
            Expanded(
              child: _ModeCard(
                mode: GameMode.timeAttack,
                isSelected: currentMode == GameMode.timeAttack,
                title: 'Time\nAttack',
                icon: Icons.timer,
                description:
                    '⏱️ 60s Frantic Blitz! Speed merge before the clock hits zero for +25% bonus scores.',
                gradient: AppGradients.orangeSqueeze,
                onTap: () => onSelectMode(GameMode.timeAttack),
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: _ModeCard(
                mode: GameMode.bossChallenge,
                isSelected: currentMode == GameMode.bossChallenge,
                title: 'Boss\nBattle',
                icon: Icons.sports_esports,
                description:
                    '👾 Every merge deals direct damage to the Giant Boss HP bar. Clear stages & level up!',
                gradient: AppGradients.grapeGloss,
                onTap: () => onSelectMode(GameMode.bossChallenge),
              ),
            ),
          ],
        ),
        const SizedBox(height: 10),
        _ModeCard(
          mode: GameMode.zen,
          isSelected: currentMode == GameMode.zen,
          title: 'Zen Sanctuary',
          subtitle: 'Zero Stress • Calming',
          icon: Icons.spa,
          description:
              '🧘 Zero timers, zero failure states, zero red lines. Tap or gently drag jellies around the bowl to hear soothing ASMR pop sounds & calming vibrations.',
          gradient: AppGradients.limePop,
          onTap: () => onSelectMode(GameMode.zen),
          isWide: true,
        ),
      ],
    );
  }

  Widget _buildDailyQuestCard() {
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: AppDecorations.juicyCard(),
      child: Row(
        children: [
          Container(
            width: 48,
            height: 48,
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(12),
              gradient: const LinearGradient(
                colors: [Color(0xFFFBC2EB), Color(0xFFA6C1EE)],
              ),
              border: Border.all(
                color: AppColors.primary.withValues(alpha: 0.3),
              ),
            ),
            child: const Center(
              child: Text('🍬', style: TextStyle(fontSize: 24)),
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Container(
                      padding: const EdgeInsets.symmetric(
                          horizontal: 8, vertical: 2),
                      decoration: BoxDecoration(
                        color: AppColors.primary.withValues(alpha: 0.1),
                        borderRadius: BorderRadius.circular(999),
                        border: Border.all(
                          color: AppColors.primary.withValues(alpha: 0.2),
                        ),
                      ),
                      child: Text(
                        'Daily Quest',
                        style: AppTextStyles.labelSmall.copyWith(
                          color: AppColors.primary,
                        ),
                      ),
                    ),
                    Text(
                      'Reward Available',
                      style: AppTextStyles.bodyMedium.copyWith(
                        color: AppColors.secondary,
                        fontWeight: FontWeight.w800,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 6),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Expanded(
                      child: Text(
                        'Popping Streak Bonus',
                        style: AppTextStyles.titleMedium.copyWith(fontSize: 13),
                        overflow: TextOverflow.ellipsis,
                      ),
                    ),
                    const SizedBox(width: 8),
                    GestureDetector(
                      onTap: onClaimDailyQuest,
                      child: Container(
                        padding: const EdgeInsets.symmetric(
                            horizontal: 14, vertical: 6),
                        decoration: BoxDecoration(
                          gradient: AppGradients.strawberrySyrup,
                          borderRadius: BorderRadius.circular(999),
                        ),
                        child: Text(
                          'Claim (+500 🪙)',
                          style: AppTextStyles.labelLarge.copyWith(
                            color: Colors.white,
                            fontSize: 11,
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _ModeCard extends StatelessWidget {
  const _ModeCard({
    required this.mode,
    required this.isSelected,
    required this.title,
    required this.icon,
    required this.description,
    required this.gradient,
    required this.onTap,
    this.subtitle,
    this.isWide = false,
  });

  final GameMode mode;
  final bool isSelected;
  final String title;
  final String? subtitle;
  final IconData icon;
  final String description;
  final LinearGradient gradient;
  final VoidCallback onTap;
  final bool isWide;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: EdgeInsets.all(isWide ? 16 : 12),
        decoration: BoxDecoration(
          gradient: gradient,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(
            color:
                isSelected ? Colors.white : Colors.white.withValues(alpha: 0.4),
            width: 2,
          ),
          boxShadow: [
            BoxShadow(
              color: gradient.colors.last.withValues(alpha: 0.3),
              blurRadius: 20,
              offset: const Offset(0, 4),
            ),
          ],
        ),
        child: Stack(
          children: [
            const Positioned.fill(child: GlossOverlay()),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    if (subtitle != null)
                      Container(
                        padding: const EdgeInsets.symmetric(
                            horizontal: 8, vertical: 2),
                        margin: const EdgeInsets.only(bottom: 6),
                        decoration: BoxDecoration(
                          color: Colors.black.withValues(alpha: 0.25),
                          borderRadius: BorderRadius.circular(999),
                          border: Border.all(
                            color: Colors.white.withValues(alpha: 0.2),
                          ),
                        ),
                        child: Text(
                          subtitle!,
                          style: AppTextStyles.labelSmall.copyWith(
                            color: Colors.white.withValues(alpha: 0.9),
                            fontSize: 9,
                          ),
                        ),
                      ),
                    const Spacer(),
                    Container(
                      padding: const EdgeInsets.all(8),
                      decoration: BoxDecoration(
                        color: Colors.white.withValues(alpha: 0.25),
                        shape: BoxShape.circle,
                        border: Border.all(
                          color: Colors.white.withValues(alpha: 0.5),
                        ),
                      ),
                      child: Icon(icon, color: Colors.white, size: 22),
                    ),
                  ],
                ),
                if (subtitle == null) const Spacer(),
                SizedBox(height: isWide ? 12 : 8),
                Text(
                  title,
                  style: AppTextStyles.headlineMedium.copyWith(
                    color: Colors.white,
                    fontSize: isWide ? 22 : 16,
                    height: 1.2,
                  ),
                ),
                const SizedBox(height: 10),
                Container(
                  padding: const EdgeInsets.all(10),
                  decoration: BoxDecoration(
                    color: Colors.black.withValues(alpha: 0.2),
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(
                      color: Colors.white.withValues(alpha: 0.15),
                    ),
                  ),
                  child: Text(
                    description,
                    style: AppTextStyles.bodyMedium.copyWith(
                      color: Colors.white.withValues(alpha: 0.95),
                      fontSize: 11,
                      height: 1.4,
                    ),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
