import 'package:flutter/material.dart';
import '../../core/theme/app_theme.dart';
import '../../core/utils/extensions.dart';
import '../../models/game_models.dart';

class UpgradesTab extends StatelessWidget {
  const UpgradesTab({
    super.key,
    required this.upgrades,
    required this.coins,
    required this.onBuyUpgrade,
  });

  final List<UpgradeItem> upgrades;
  final int coins;
  final ValueChanged<UpgradeItem> onBuyUpgrade;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        // Header
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 20, 16, 8),
          child: Column(
            children: [
              Container(
                padding:
                    const EdgeInsets.symmetric(horizontal: 10, vertical: 3),
                decoration: BoxDecoration(
                  color: AppColors.secondaryContainer.withValues(alpha: 0.15),
                  borderRadius: BorderRadius.circular(999),
                  border: Border.all(
                    color: AppColors.secondaryContainer.withValues(alpha: 0.3),
                  ),
                ),
                child: Text(
                  'Sugar Lab Workshop',
                  style: AppTextStyles.labelSmall.copyWith(
                    color: AppColors.secondary,
                  ),
                ),
              ),
              const SizedBox(height: 4),
              Text('Lucky Upgrades', style: AppTextStyles.headlineLarge),
            ],
          ),
        ),
        const SizedBox(height: 8),

        // Coins banner
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [
                  AppColors.secondaryContainer,
                  AppColors.amber,
                  AppColors.secondaryContainer,
                ],
              ),
              borderRadius: BorderRadius.circular(20),
              border: Border.all(
                color: AppColors.amberLight.withValues(alpha: 0.6),
                width: 2,
              ),
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Row(
                  children: [
                    Icon(Icons.monetization_on, color: Colors.white, size: 28),
                    SizedBox(width: 8),
                    Text(
                      'Available Coins',
                      style: TextStyle(
                        color: Colors.white,
                        fontWeight: FontWeight.w800,
                        fontSize: 13,
                      ),
                    ),
                  ],
                ),
                Text(
                  '${coins.toCurrencyString()} 🪙',
                  style: const TextStyle(
                    color: Colors.white,
                    fontWeight: FontWeight.w900,
                    fontSize: 22,
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),

        // Upgrade list
        Expanded(
          child: ListView.separated(
            padding: const EdgeInsets.fromLTRB(16, 0, 16, 100),
            itemCount: upgrades.length,
            separatorBuilder: (_, _a) => const SizedBox(height: 10),
            itemBuilder: (context, index) {
              final upgrade = upgrades[index];
              return _UpgradeCard(
                upgrade: upgrade,
                coins: coins,
                onBuy: () => onBuyUpgrade(upgrade),
              );
            },
          ),
        ),
      ],
    );
  }
}

class _UpgradeCard extends StatelessWidget {
  const _UpgradeCard({
    required this.upgrade,
    required this.coins,
    required this.onBuy,
  });

  final UpgradeItem upgrade;
  final int coins;
  final VoidCallback onBuy;

  @override
  Widget build(BuildContext context) {
    final isMaxed = upgrade.level >= upgrade.maxLevel;
    final canAfford = coins >= upgrade.cost;

    return GestureDetector(
      onTap: () {
        if (!isMaxed && canAfford) {
          onBuy();
        } else if (!isMaxed) {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(
              content: Text(
                'Need ${upgrade.cost - coins} more coins to upgrade ${upgrade.name}!',
              ),
              behavior: SnackBarBehavior.floating,
            ),
          );
        }
      },
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 150),
        padding: const EdgeInsets.all(14),
        decoration: BoxDecoration(
          color: canAfford && !isMaxed
              ? Colors.white
              : Colors.white.withValues(alpha: 0.8),
          borderRadius: BorderRadius.circular(20),
          border: Border.all(
            color: canAfford && !isMaxed
                ? AppColors.primary.withValues(alpha: 0.3)
                : Colors.white.withValues(alpha: 0.8),
            width: 2,
          ),
          boxShadow: canAfford && !isMaxed
              ? [
                  BoxShadow(
                    color: AppColors.primary.withValues(alpha: 0.1),
                    blurRadius: 12,
                    offset: const Offset(0, 4),
                  ),
                ]
              : null,
        ),
        child: Row(
          children: [
            Container(
              width: 48,
              height: 48,
              decoration: BoxDecoration(
                color: AppColors.surfaceContainerLow,
                borderRadius: BorderRadius.circular(14),
                border:
                    Border.all(color: AppColors.primary.withValues(alpha: 0.2)),
              ),
              child: Icon(
                _iconForUpgrade(upgrade.icon),
                color: AppColors.primary,
                size: 24,
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Flexible(
                        child: Text(
                          upgrade.name,
                          style: AppTextStyles.titleMedium.copyWith(
                            fontSize: 14,
                          ),
                          overflow: TextOverflow.ellipsis,
                        ),
                      ),
                      const SizedBox(width: 6),
                      Container(
                        padding: const EdgeInsets.symmetric(
                            horizontal: 8, vertical: 2),
                        decoration: BoxDecoration(
                          color: AppColors.primary.withValues(alpha: 0.1),
                          borderRadius: BorderRadius.circular(999),
                        ),
                        child: Text(
                          'Lvl ${upgrade.level}/${upgrade.maxLevel}',
                          style: AppTextStyles.labelSmall.copyWith(
                            color: AppColors.primary,
                            fontSize: 9,
                            letterSpacing: 0.5,
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 3),
                  Text(
                    upgrade.description,
                    style: AppTextStyles.bodyMedium.copyWith(fontSize: 11),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    '✨ Effect: ${upgrade.effect}',
                    style: AppTextStyles.bodyMedium.copyWith(
                      fontWeight: FontWeight.w900,
                      color: AppColors.secondary,
                      fontSize: 11,
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(width: 8),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
              decoration: BoxDecoration(
                color: isMaxed
                    ? AppColors.success.withValues(alpha: 0.1)
                    : canAfford
                        ? AppColors.primary
                        : AppColors.surfaceContainerHigh,
                borderRadius: BorderRadius.circular(999),
                border: isMaxed
                    ? Border.all(
                        color: AppColors.success.withValues(alpha: 0.3))
                    : null,
              ),
              child: Text(
                isMaxed ? 'MAX ✓' : '${upgrade.cost} 🪙',
                style: AppTextStyles.labelLarge.copyWith(
                  color: isMaxed
                      ? AppColors.success
                      : canAfford
                          ? Colors.white
                          : AppColors.textMuted,
                  fontSize: isMaxed ? 12 : 11,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  IconData _iconForUpgrade(String iconName) {
    return switch (iconName) {
      'flare' => Icons.flare,
      'timer' => Icons.timer,
      'monetization_on' => Icons.monetization_on,
      'water_drop' => Icons.water_drop,
      _ => Icons.upgrade,
    };
  }
}
