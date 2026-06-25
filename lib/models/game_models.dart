/// Data models for Lucky 90 JILING Bubble.
///
/// All models are immutable — use copyWith to produce updated instances.

enum GameMode {
  classic,
  timeAttack,
  bossChallenge,
  zen;

  String get displayName => switch (this) {
        GameMode.classic => 'Classic Endless',
        GameMode.timeAttack => 'Time Attack Blitz',
        GameMode.bossChallenge => 'Giant Boss Challenge',
        GameMode.zen => 'Zen Bowl',
      };
}

enum TabType {
  modes,
  skins,
  leaders,
  upgrades,
  profile;

  String get label => switch (this) {
        TabType.modes => 'Modes',
        TabType.skins => 'Skins',
        TabType.leaders => 'Records',
        TabType.upgrades => 'Upgrades',
        TabType.profile => 'Menu',
      };
}

class CandyTier {
  const CandyTier({
    required this.tier,
    required this.name,
    required this.colorClass,
    required this.borderClass,
    required this.points,
    required this.icon,
    required this.size,
  });

  final int tier;
  final String name;
  final String colorClass;
  final String borderClass;
  final int points;
  final String icon;
  final double size;

  static const List<CandyTier> tiers = [
    CandyTier(
      tier: 1,
      name: 'Strawberry Drop',
      colorClass: 'strawberrySyrup',
      borderClass: 'pink300',
      points: 10,
      icon: 'bubble_chart',
      size: 45,
    ),
    CandyTier(
      tier: 2,
      name: 'Lime Fizz',
      colorClass: 'limePop',
      borderClass: 'lime300',
      points: 25,
      icon: 'spa',
      size: 55,
    ),
    CandyTier(
      tier: 3,
      name: 'Orange Squeeze',
      colorClass: 'orangeSqueeze',
      borderClass: 'orange300',
      points: 60,
      icon: 'sunny',
      size: 68,
    ),
    CandyTier(
      tier: 4,
      name: 'Grape Gelatin',
      colorClass: 'grapeGloss',
      borderClass: 'purple300',
      points: 150,
      icon: 'blur_on',
      size: 82,
    ),
    CandyTier(
      tier: 5,
      name: 'Peppermint Swirl',
      colorClass: 'berryBlast',
      borderClass: 'red300',
      points: 350,
      icon: 'motion_photos_on',
      size: 98,
    ),
    CandyTier(
      tier: 6,
      name: 'Honey Glaze',
      colorClass: 'honeyGlaze',
      borderClass: 'amber300',
      points: 800,
      icon: 'water_drop',
      size: 115,
    ),
    CandyTier(
      tier: 7,
      name: 'Crystal Star',
      colorClass: 'crystalStar',
      borderClass: 'cyan200',
      points: 2000,
      icon: 'auto_awesome',
      size: 135,
    ),
  ];
}

class BubbleEntity {
  const BubbleEntity({
    required this.id,
    required this.tier,
    required this.x,
    required this.y,
    this.vx = 0,
    this.vy = 0,
    required this.radius,
    this.isPopping = false,
  });

  final String id;
  final int tier;
  final double x;
  final double y;
  final double vx;
  final double vy;
  final double radius;
  final bool isPopping;

  BubbleEntity copyWith({
    String? id,
    int? tier,
    double? x,
    double? y,
    double? vx,
    double? vy,
    double? radius,
    bool? isPopping,
  }) {
    return BubbleEntity(
      id: id ?? this.id,
      tier: tier ?? this.tier,
      x: x ?? this.x,
      y: y ?? this.y,
      vx: vx ?? this.vx,
      vy: vy ?? this.vy,
      radius: radius ?? this.radius,
      isPopping: isPopping ?? this.isPopping,
    );
  }
}

class ParticleEntity {
  const ParticleEntity({
    required this.id,
    required this.x,
    required this.y,
    required this.color,
    required this.size,
    required this.vx,
    required this.vy,
    required this.alpha,
  });

  final String id;
  final double x;
  final double y;
  final String color;
  final double size;
  final double vx;
  final double vy;
  final double alpha;

  ParticleEntity copyWith({
    String? id,
    double? x,
    double? y,
    String? color,
    double? size,
    double? vx,
    double? vy,
    double? alpha,
  }) {
    return ParticleEntity(
      id: id ?? this.id,
      x: x ?? this.x,
      y: y ?? this.y,
      color: color ?? this.color,
      size: size ?? this.size,
      vx: vx ?? this.vx,
      vy: vy ?? this.vy,
      alpha: alpha ?? this.alpha,
    );
  }
}

class SkinItem {
  const SkinItem({
    required this.id,
    required this.name,
    required this.description,
    required this.colorClass,
    required this.icon,
    required this.bonusText,
    required this.price,
    required this.unlocked,
    required this.equipped,
  });

  final String id;
  final String name;
  final String description;
  final String colorClass;
  final String icon;
  final String bonusText;
  final int price;
  final bool unlocked;
  final bool equipped;

  SkinItem copyWith({
    String? id,
    String? name,
    String? description,
    String? colorClass,
    String? icon,
    String? bonusText,
    int? price,
    bool? unlocked,
    bool? equipped,
  }) {
    return SkinItem(
      id: id ?? this.id,
      name: name ?? this.name,
      description: description ?? this.description,
      colorClass: colorClass ?? this.colorClass,
      icon: icon ?? this.icon,
      bonusText: bonusText ?? this.bonusText,
      price: price ?? this.price,
      unlocked: unlocked ?? this.unlocked,
      equipped: equipped ?? this.equipped,
    );
  }

  static const List<SkinItem> initialSkins = [
    SkinItem(
      id: 'honey_drop',
      name: 'Honey Drop',
      description:
          'Viscous, golden nectar that flows with irresistible sweetness.',
      colorClass: 'honeyGlaze',
      icon: 'water_drop',
      bonusText: '+15% stickiness & combo multiplier score!',
      price: 500,
      unlocked: true,
      equipped: true,
    ),
    SkinItem(
      id: 'peppermint',
      name: 'Peppermint Swirl',
      description: 'Crisp holiday mint with candy cane stripes.',
      colorClass: 'berryBlast',
      icon: 'motion_photos_on',
      bonusText: '+10% XP boost on every merge',
      price: 800,
      unlocked: true,
      equipped: false,
    ),
    SkinItem(
      id: 'grape_soda',
      name: 'Grape Soda',
      description: 'Bubbly purple grape carbonation that fizzes.',
      colorClass: 'grapeGloss',
      icon: 'blur_on',
      bonusText: '+25% score during Time Attack mode',
      price: 1200,
      unlocked: true,
      equipped: false,
    ),
    SkinItem(
      id: 'orange_zest',
      name: 'Orange Zest',
      description: 'Tangy citrus marmalade with glowing pulp.',
      colorClass: 'orangeSqueeze',
      icon: 'sunny',
      bonusText: '+1.5s combo timeout duration',
      price: 1500,
      unlocked: true,
      equipped: false,
    ),
    SkinItem(
      id: 'lime_pop',
      name: 'Sour Lime Pop',
      description: 'Puckering green apple sour powder crystal.',
      colorClass: 'limePop',
      icon: 'spa',
      bonusText: '+20% boss damage boost',
      price: 2500,
      unlocked: false,
      equipped: false,
    ),
    SkinItem(
      id: 'cyber_neon',
      name: 'Cyber Neon',
      description: 'Futuristic electric blue sugar plasma.',
      colorClass: 'cyberNeon',
      icon: 'bolt',
      bonusText: 'Double sugar coins on combos 5x or higher',
      price: 4000,
      unlocked: false,
      equipped: false,
    ),
    SkinItem(
      id: 'minty_frost',
      name: 'Minty Frost',
      description: 'Glacial spearmint crystal diamond shard.',
      colorClass: 'mintyFrost',
      icon: 'ac_unit',
      bonusText: '+50% idle score generation rate',
      price: 6500,
      unlocked: false,
      equipped: false,
    ),
    SkinItem(
      id: 'gold_royal',
      name: 'Royal Gold',
      description: 'Pure 24k golden caramel spun sugar.',
      colorClass: 'goldRoyal',
      icon: 'workspace_premium',
      bonusText: '+100% all points earned across all modes!',
      price: 12000,
      unlocked: false,
      equipped: false,
    ),
  ];
}

class UpgradeItem {
  const UpgradeItem({
    required this.id,
    required this.name,
    required this.description,
    required this.icon,
    required this.level,
    required this.maxLevel,
    required this.cost,
    required this.effect,
  });

  final String id;
  final String name;
  final String description;
  final String icon;
  final int level;
  final int maxLevel;
  final int cost;
  final String effect;

  UpgradeItem copyWith({
    String? id,
    String? name,
    String? description,
    String? icon,
    int? level,
    int? maxLevel,
    int? cost,
    String? effect,
  }) {
    return UpgradeItem(
      id: id ?? this.id,
      name: name ?? this.name,
      description: description ?? this.description,
      icon: icon ?? this.icon,
      level: level ?? this.level,
      maxLevel: maxLevel ?? this.maxLevel,
      cost: cost ?? this.cost,
      effect: effect ?? this.effect,
    );
  }

  static const List<UpgradeItem> initialList = [
    UpgradeItem(
      id: 'blast_radius',
      name: 'Pop Blast Radius',
      description:
          'Increases the splash popping area when merging candies.',
      icon: 'flare',
      level: 2,
      maxLevel: 5,
      cost: 300,
      effect: '+20% blast area per rank',
    ),
    UpgradeItem(
      id: 'combo_extender',
      name: 'Sugar Syrup Window',
      description:
          'Extends the time allowed to maintain a combo chain.',
      icon: 'timer',
      level: 3,
      maxLevel: 10,
      cost: 450,
      effect: '+0.5s combo duration',
    ),
    UpgradeItem(
      id: 'coin_multiplier',
      name: 'Sugar Coin Alchemy',
      description:
          'Earn extra sugar coins on every successful merge.',
      icon: 'monetization_on',
      level: 1,
      maxLevel: 5,
      cost: 1000,
      effect: '+25% coin yield',
    ),
    UpgradeItem(
      id: 'idle_syrup',
      name: 'Auto-Syrup Fountain',
      description:
          'Passively bubbles and scores points while you play or idle.',
      icon: 'water_drop',
      level: 4,
      maxLevel: 20,
      cost: 600,
      effect: '+50 pts/sec',
    ),
  ];
}

class ClaimRecord {
  const ClaimRecord({
    required this.id,
    required this.title,
    required this.reward,
    required this.date,
    required this.category,
  });

  final String id;
  final String title;
  final String reward;
  final String date;
  final ClaimCategory category;

  ClaimRecord copyWith({
    String? id,
    String? title,
    String? reward,
    String? date,
    ClaimCategory? category,
  }) {
    return ClaimRecord(
      id: id ?? this.id,
      title: title ?? this.title,
      reward: reward ?? this.reward,
      date: date ?? this.date,
      category: category ?? this.category,
    );
  }
}

enum ClaimCategory {
  dailyQuest,
  dailyLogin,
  bossDefeat,
  welcomeGift;

  String get displayName => switch (this) {
        ClaimCategory.dailyQuest => 'Daily Quest',
        ClaimCategory.dailyLogin => 'Daily Login',
        ClaimCategory.bossDefeat => 'Boss Defeat',
        ClaimCategory.welcomeGift => 'Welcome Gift',
      };
}

class PersonalRecord {
  const PersonalRecord({
    required this.id,
    required this.score,
    required this.modeName,
    required this.date,
  });

  final String id;
  final int score;
  final String modeName;
  final String date;
}
