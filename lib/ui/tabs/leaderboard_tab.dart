import 'package:flutter/material.dart';
import '../../core/theme/app_theme.dart';
import '../../core/utils/extensions.dart';
import '../../models/game_models.dart';

class LeaderboardTab extends StatelessWidget {
  const LeaderboardTab({
    super.key,
    required this.playerScore,
    required this.historyRecords,
  });

  final int playerScore;
  final List<PersonalRecord> historyRecords;

  @override
  Widget build(BuildContext context) {
    final sortedRecords = [...historyRecords]
      ..sort((a, b) => b.score.compareTo(a.score));
    final bestScore =
        sortedRecords.isNotEmpty ? sortedRecords.first.score : playerScore;

    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 20, 16, 100),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          // Header
          Center(
            child: Column(
              children: [
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 12, vertical: 3),
                  decoration: BoxDecoration(
                    color: AppColors.secondaryContainer.withValues(alpha: 0.15),
                    borderRadius: BorderRadius.circular(999),
                    border: Border.all(
                      color:
                          AppColors.secondaryContainer.withValues(alpha: 0.3),
                    ),
                  ),
                  child: Text(
                    'Personal Hall of Fame',
                    style: AppTextStyles.labelSmall.copyWith(
                      color: AppColors.secondary,
                    ),
                  ),
                ),
                const SizedBox(height: 6),
                Text(
                  'My High Score Records',
                  style: AppTextStyles.headlineLarge,
                ),
                const SizedBox(height: 4),
                Text(
                  'Tracking your personal best runs and score milestones',
                  style: AppTextStyles.bodyMedium,
                  textAlign: TextAlign.center,
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),

          // Stats summary
          Row(
            children: [
              Expanded(
                child: _StatCard(
                  icon: Icons.emoji_events,
                  label: 'Personal Best',
                  value: bestScore.toCurrencyString(),
                  gradient: const LinearGradient(
                    colors: [AppColors.secondaryContainer, AppColors.amber],
                  ),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: _StatCard(
                  icon: Icons.sports_esports,
                  label: 'Total Matches',
                  value: '${sortedRecords.length}',
                  gradient: AppGradients.primaryGradient,
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),

          // Records list
          Expanded(
            child: Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.white.withValues(alpha: 0.7),
                borderRadius: BorderRadius.circular(24),
                border: Border.all(
                  color: Colors.white.withValues(alpha: 0.8),
                  width: 2,
                ),
                boxShadow: [
                  BoxShadow(
                    color: AppColors.primary.withValues(alpha: 0.1),
                    blurRadius: 30,
                    offset: const Offset(0, 10),
                  ),
                ],
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      const Icon(Icons.history_edu,
                          color: AppColors.primary, size: 20),
                      const SizedBox(width: 6),
                      Text(
                        'Historic High Scores (TOP ${sortedRecords.length})',
                        style: AppTextStyles.titleMedium.copyWith(fontSize: 14),
                      ),
                    ],
                  ),
                  const SizedBox(height: 6),
                  const Divider(color: Color(0xFFFFE4E8)),
                  const SizedBox(height: 8),
                  Expanded(
                    child: sortedRecords.isEmpty
                        ? Center(
                            child: Column(
                              mainAxisAlignment: MainAxisAlignment.center,
                              children: [
                                Icon(Icons.auto_awesome_motion,
                                    size: 48,
                                    color: AppColors.textSecondary
                                        .withValues(alpha: 0.5)),
                                const SizedBox(height: 12),
                                Text(
                                  'No records yet!',
                                  style: AppTextStyles.titleMedium.copyWith(
                                    color: AppColors.textSecondary,
                                  ),
                                ),
                                const SizedBox(height: 4),
                                Text(
                                  'Jump into Modes to start your first popping run.',
                                  style: AppTextStyles.bodyMedium,
                                ),
                              ],
                            ),
                          )
                        : ListView.separated(
                            itemCount: sortedRecords.length,
                            separatorBuilder: (_, _a) =>
                                const SizedBox(height: 8),
                            itemBuilder: (context, index) {
                              return _RecordRow(
                                record: sortedRecords[index],
                                rank: index + 1,
                              );
                            },
                          ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _StatCard extends StatelessWidget {
  const _StatCard({
    required this.icon,
    required this.label,
    required this.value,
    required this.gradient,
  });

  final IconData icon;
  final String label;
  final String value;
  final LinearGradient gradient;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        gradient: gradient,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: Colors.white.withValues(alpha: 0.6), width: 2),
      ),
      child: Stack(
        children: [
          Positioned(
            right: -8,
            bottom: -8,
            child: Icon(
              icon,
              size: 64,
              color: Colors.white.withValues(alpha: 0.15),
            ),
          ),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                label,
                style: AppTextStyles.labelSmall.copyWith(
                  color: Colors.white.withValues(alpha: 0.9),
                  fontSize: 10,
                ),
              ),
              const SizedBox(height: 4),
              Text(
                value,
                style: const TextStyle(
                  color: Colors.white,
                  fontWeight: FontWeight.w900,
                  fontSize: 24,
                  letterSpacing: -0.5,
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _RecordRow extends StatelessWidget {
  const _RecordRow({required this.record, required this.rank});

  final PersonalRecord record;
  final int rank;

  @override
  Widget build(BuildContext context) {
    final isTop1 = rank == 1;
    final isTop2 = rank == 2;
    final isTop3 = rank == 3;

    Color bgColor;
    Color borderColor;
    if (isTop1) {
      bgColor = const Color(0xFFFFFBEB);
      borderColor = AppColors.amberLight;
    } else if (isTop2) {
      bgColor = const Color(0xFFF8FAFC);
      borderColor = const Color(0xFFCBD5E1);
    } else if (isTop3) {
      bgColor = const Color(0xFFFFF7ED);
      borderColor = const Color(0xFFFED7AA);
    } else {
      bgColor = Colors.white.withValues(alpha: 0.8);
      borderColor = const Color(0xFFFFE4E8);
    }

    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: bgColor,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: borderColor),
      ),
      child: Row(
        children: [
          Container(
            width: 28,
            height: 28,
            decoration: BoxDecoration(
              gradient: isTop1
                  ? const LinearGradient(
                      colors: [AppColors.secondaryContainer, AppColors.amber])
                  : isTop2
                      ? const LinearGradient(
                          colors: [Color(0xFF94A3B8), Color(0xFFCBD5E1)])
                      : isTop3
                          ? const LinearGradient(
                              colors: [Color(0xFFB45309), AppColors.amber])
                          : null,
              color:
                  isTop1 || isTop2 || isTop3 ? null : AppColors.primary.withValues(alpha: 0.1),
              shape: BoxShape.circle,
            ),
            child: Center(
              child: Text(
                isTop1 ? '👑' : '#$rank',
                style: TextStyle(
                  fontWeight: FontWeight.w900,
                  fontSize: 11,
                  color: isTop1 || isTop2 || isTop3
                      ? Colors.white
                      : AppColors.primary,
                ),
              ),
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
                        record.modeName,
                        style: AppTextStyles.titleMedium.copyWith(fontSize: 13),
                        overflow: TextOverflow.ellipsis,
                      ),
                    ),
                    if (isTop1) ...[
                      const SizedBox(width: 6),
                      Container(
                        padding: const EdgeInsets.symmetric(
                            horizontal: 6, vertical: 1),
                        decoration: BoxDecoration(
                          color: AppColors.secondaryContainer,
                          borderRadius: BorderRadius.circular(999),
                        ),
                        child: Text(
                          'BEST RUN',
                          style: AppTextStyles.labelSmall.copyWith(
                            color: Colors.white,
                            fontSize: 8,
                            letterSpacing: 0.5,
                          ),
                        ),
                      ),
                    ],
                  ],
                ),
                const SizedBox(height: 2),
                Text(
                  record.date,
                  style: AppTextStyles.bodyMedium.copyWith(
                    fontSize: 10,
                    color: AppColors.textSecondary.withValues(alpha: 0.75),
                  ),
                ),
              ],
            ),
          ),
          Column(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Text(
                record.score.toCurrencyString(),
                style: TextStyle(
                  fontWeight: FontWeight.w900,
                  fontSize: isTop1 ? 18 : 16,
                  color: isTop1 ? AppColors.secondary : AppColors.primary,
                ),
              ),
              Text(
                'PTS',
                style: AppTextStyles.labelSmall.copyWith(
                  fontSize: 9,
                  color: AppColors.textSecondary,
                  letterSpacing: 1,
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
