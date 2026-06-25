import 'package:flutter/material.dart';
import '../../core/theme/app_theme.dart';
import '../../models/game_models.dart';
import '../widgets/juicy_card.dart';

class SkinsTab extends StatefulWidget {
  const SkinsTab({
    super.key,
    required this.skins,
    required this.equippedSkin,
    required this.onEquipSkin,
    required this.onUnlockSkin,
    required this.coins,
  });

  final List<SkinItem> skins;
  final SkinItem equippedSkin;
  final ValueChanged<SkinItem> onEquipSkin;
  final ValueChanged<SkinItem> onUnlockSkin;
  final int coins;

  @override
  State<SkinsTab> createState() => _SkinsTabState();
}

class _SkinsTabState extends State<SkinsTab> {
  late String featuredSkinId;

  @override
  void initState() {
    super.initState();
    featuredSkinId = widget.equippedSkin.id;
  }

  SkinItem get featuredSkin =>
      widget.skins.firstWhere((s) => s.id == featuredSkinId,
          orElse: () => widget.equippedSkin);

  int get unlockedCount => widget.skins.where((s) => s.unlocked).length;

  void _handleAction(SkinItem skin) {
    if (!skin.unlocked) {
      if (widget.coins >= skin.price) {
        widget.onUnlockSkin(skin);
      } else {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(
              'Need ${skin.price - widget.coins} more Sugar Coins to unlock ${skin.name}!',
            ),
            behavior: SnackBarBehavior.floating,
          ),
        );
      }
    } else {
      widget.onEquipSkin(skin);
    }
  }

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      padding: const EdgeInsets.fromLTRB(16, 16, 16, 100),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.center,
        children: [
          _buildFeaturedShowcase(),
          const SizedBox(height: 24),
          _buildWardrobeSection(),
        ],
      ),
    );
  }

  Widget _buildFeaturedShowcase() {
    final gradient = AppGradients.fromColorClass(featuredSkin.colorClass);

    return Column(
      children: [
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 3),
          decoration: BoxDecoration(
            color: AppColors.secondaryContainer.withValues(alpha: 0.15),
            borderRadius: BorderRadius.circular(999),
            border: Border.all(
              color: AppColors.secondaryContainer.withValues(alpha: 0.3),
            ),
          ),
          child: Text(
            'Featured Gummy Skin',
            style: AppTextStyles.labelSmall.copyWith(
              color: AppColors.secondary,
            ),
          ),
        ),
        const SizedBox(height: 6),
        Text(featuredSkin.name, style: AppTextStyles.headlineLarge),
        const SizedBox(height: 12),
        // Big candy visual
        Container(
          width: 160,
          height: 160,
          margin: const EdgeInsets.symmetric(vertical: 8),
          decoration: BoxDecoration(
            gradient: gradient,
            shape: BoxShape.circle,
            border: Border.all(
              color: Colors.white.withValues(alpha: 0.6),
              width: 4,
            ),
            boxShadow: [
              BoxShadow(
                color: gradient.colors.last.withValues(alpha: 0.4),
                blurRadius: 40,
              ),
            ],
          ),
          child: Stack(
            children: [
              const Positioned.fill(child: GlossOverlay()),
              Positioned(
                top: 24,
                left: 24,
                child: Transform.rotate(
                  angle: -0.6,
                  child: Container(
                    width: 52,
                    height: 24,
                    decoration: BoxDecoration(
                      color: Colors.white.withValues(alpha: 0.7),
                      borderRadius: BorderRadius.circular(12),
                    ),
                  ),
                ),
              ),
              Positioned(
                bottom: 28,
                right: 28,
                child: Container(
                  width: 20,
                  height: 20,
                  decoration: BoxDecoration(
                    color: Colors.white.withValues(alpha: 0.4),
                    shape: BoxShape.circle,
                  ),
                ),
              ),
              Center(
                child: Icon(
                  _iconForSkin(featuredSkin.icon),
                  color: Colors.white,
                  size: 56,
                  shadows: const [
                    Shadow(blurRadius: 8, color: Colors.black26),
                  ],
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),
        // Info card
        Container(
          width: double.infinity,
          padding: const EdgeInsets.all(16),
          decoration: AppDecorations.juicyCard(),
          child: Column(
            children: [
              Text(
                featuredSkin.description,
                style: AppTextStyles.bodyLarge,
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 8),
              Container(
                padding:
                    const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                decoration: BoxDecoration(
                  color: AppColors.secondaryContainer.withValues(alpha: 0.1),
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(
                    color: AppColors.secondaryContainer.withValues(alpha: 0.2),
                  ),
                ),
                child: Text(
                  '✨ Bonus: ${featuredSkin.bonusText}',
                  style: AppTextStyles.bodyMedium.copyWith(
                    fontWeight: FontWeight.w900,
                    color: AppColors.secondary,
                    fontSize: 11,
                  ),
                ),
              ),
              const SizedBox(height: 14),
              SizedBox(
                width: double.infinity,
                child: _buildActionButton(featuredSkin),
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildActionButton(SkinItem skin) {
    const style = TextStyle(
      color: Colors.white,
      fontWeight: FontWeight.w800,
      fontSize: 14,
    );

    if (skin.equipped) {
      return Container(
        padding: const EdgeInsets.symmetric(vertical: 14),
        decoration: BoxDecoration(
          color: AppColors.success,
          borderRadius: BorderRadius.circular(999),
        ),
        child: const Center(child: Text('Equipped ✓', style: style)),
      );
    }

    if (skin.unlocked) {
      return GestureDetector(
        onTap: () => _handleAction(skin),
        child: Container(
          padding: const EdgeInsets.symmetric(vertical: 14),
          decoration: BoxDecoration(
            gradient: AppGradients.strawberrySyrup,
            borderRadius: BorderRadius.circular(999),
            border: Border(
              bottom:
                  BorderSide(color: Colors.black.withValues(alpha: 0.25), width: 4),
            ),
          ),
          child: const Center(child: Text('Equip Skin', style: style)),
        ),
      );
    }

    final canAfford = widget.coins >= skin.price;
    return GestureDetector(
      onTap: () => _handleAction(skin),
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 14),
        decoration: BoxDecoration(
          gradient: canAfford
              ? const LinearGradient(
                  colors: [AppColors.secondaryContainer, AppColors.amber])
              : null,
          color: canAfford ? null : AppColors.surfaceContainerHigh,
          borderRadius: BorderRadius.circular(999),
          border: canAfford
              ? Border(
                  bottom: BorderSide(
                      color: Colors.black.withValues(alpha: 0.25), width: 4))
              : null,
        ),
        child: Center(
          child: Text(
            'Unlock (${skin.price} Coins) 🔒',
            style: canAfford
                ? style
                : style.copyWith(color: AppColors.textSecondary),
          ),
        ),
      ),
    );
  }

  Widget _buildWardrobeSection() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text('Wardrobe Collection', style: AppTextStyles.headlineMedium),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 3),
              decoration: BoxDecoration(
                color: AppColors.surfaceContainerLow,
                borderRadius: BorderRadius.circular(999),
                border:
                    Border.all(color: AppColors.primary.withValues(alpha: 0.2)),
              ),
              child: Text(
                '$unlockedCount / ${widget.skins.length} Unlocked',
                style: AppTextStyles.bodyMedium.copyWith(
                  fontWeight: FontWeight.w800,
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: 12),
        ...widget.skins.map((skin) => _buildSkinListItem(skin)),
      ],
    );
  }

  Widget _buildSkinListItem(SkinItem skin) {
    final isEquipped = widget.equippedSkin.id == skin.id;
    final isSelected = featuredSkin.id == skin.id;
    final gradient = AppGradients.fromColorClass(skin.colorClass);

    return GestureDetector(
      onTap: () => setState(() => featuredSkinId = skin.id),
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 200),
        margin: const EdgeInsets.only(bottom: 10),
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
          color:
              isSelected ? Colors.white : Colors.white.withValues(alpha: 0.7),
          borderRadius: BorderRadius.circular(20),
          border: Border.all(
            color: isSelected ? AppColors.primary : Colors.white,
            width: 2,
          ),
          boxShadow: isSelected
              ? [
                  BoxShadow(
                    color: AppColors.primary.withValues(alpha: 0.15),
                    blurRadius: 16,
                    offset: const Offset(0, 6),
                  ),
                ]
              : null,
        ),
        child: Row(
          children: [
            Container(
              width: 56,
              height: 56,
              decoration: BoxDecoration(
                gradient: gradient,
                borderRadius: BorderRadius.circular(16),
                border:
                    Border.all(color: Colors.white.withValues(alpha: 0.8), width: 2),
              ),
              child: Stack(
                children: [
                  const Positioned.fill(child: GlossOverlay()),
                  if (!skin.unlocked)
                    Container(
                      decoration: BoxDecoration(
                        color: Colors.black.withValues(alpha: 0.5),
                        borderRadius: BorderRadius.circular(14),
                      ),
                      child: const Center(
                        child: Icon(Icons.lock, color: Colors.white, size: 22),
                      ),
                    )
                  else
                    Center(
                      child: Icon(
                        _iconForSkin(skin.icon),
                        color: Colors.white,
                        size: 30,
                        shadows: const [
                          Shadow(blurRadius: 4, color: Colors.black26),
                        ],
                      ),
                    ),
                ],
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
                          skin.name,
                          style: AppTextStyles.titleMedium.copyWith(
                            fontSize: 14,
                          ),
                          overflow: TextOverflow.ellipsis,
                        ),
                      ),
                      if (isEquipped) ...[
                        const SizedBox(width: 6),
                        Container(
                          padding: const EdgeInsets.symmetric(
                              horizontal: 6, vertical: 1),
                          decoration: BoxDecoration(
                            color: AppColors.success,
                            borderRadius: BorderRadius.circular(999),
                          ),
                          child: Text(
                            'Equipped',
                            style: AppTextStyles.labelSmall.copyWith(
                              color: Colors.white,
                              fontSize: 9,
                              letterSpacing: 0.5,
                            ),
                          ),
                        ),
                      ],
                    ],
                  ),
                  const SizedBox(height: 2),
                  Text(
                    skin.bonusText,
                    style: AppTextStyles.bodyMedium.copyWith(fontSize: 11),
                    overflow: TextOverflow.ellipsis,
                  ),
                ],
              ),
            ),
            const SizedBox(width: 8),
            if (isEquipped)
              const Icon(Icons.check_circle,
                  color: AppColors.success, size: 28)
            else if (skin.unlocked)
              GestureDetector(
                onTap: () => _handleAction(skin),
                child: Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                  decoration: BoxDecoration(
                    color: AppColors.primary.withValues(alpha: 0.1),
                    borderRadius: BorderRadius.circular(999),
                  ),
                  child: Text(
                    'Equip',
                    style: AppTextStyles.labelLarge.copyWith(fontSize: 11),
                  ),
                ),
              )
            else
              GestureDetector(
                onTap: () => _handleAction(skin),
                child: Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                  decoration: BoxDecoration(
                    color: AppColors.secondaryContainer,
                    borderRadius: BorderRadius.circular(999),
                  ),
                  child: Text(
                    '${skin.price} 🪙',
                    style: AppTextStyles.labelLarge.copyWith(
                      color: Colors.white,
                      fontSize: 11,
                    ),
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }

  IconData _iconForSkin(String iconName) {
    return switch (iconName) {
      'water_drop' => Icons.water_drop,
      'motion_photos_on' => Icons.motion_photos_on,
      'blur_on' => Icons.blur_on,
      'sunny' => Icons.sunny,
      'spa' => Icons.spa,
      'bolt' => Icons.bolt,
      'ac_unit' => Icons.ac_unit,
      'workspace_premium' => Icons.workspace_premium,
      _ => Icons.water_drop,
    };
  }
}
