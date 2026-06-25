import { CandyTier, LeaderboardUser, SkinItem, UpgradeItem } from './types';

export const CANDY_TIERS: CandyTier[] = [
  { tier: 1, name: 'Strawberry Drop', colorClass: 'strawberry-syrup', borderClass: 'border-pink-300', points: 10, icon: 'bubble_chart', size: 45 },
  { tier: 2, name: 'Lime Fizz', colorClass: 'lime-pop', borderClass: 'border-lime-300', points: 25, icon: 'spa', size: 55 },
  { tier: 3, name: 'Orange Squeeze', colorClass: 'orange-squeeze', borderClass: 'border-orange-300', points: 60, icon: 'sunny', size: 68 },
  { tier: 4, name: 'Grape Gelatin', colorClass: 'grape-gloss', borderClass: 'border-purple-300', points: 150, icon: 'blur_on', size: 82 },
  { tier: 5, name: 'Peppermint Swirl', colorClass: 'berry-blast', borderClass: 'border-red-300', points: 350, icon: 'motion_photos_on', size: 98 },
  { tier: 6, name: 'Honey Glaze', colorClass: 'honey-glaze', borderClass: 'border-amber-300', points: 800, icon: 'water_drop', size: 115 },
  { tier: 7, name: 'Crystal Star', colorClass: 'crystal-star', borderClass: 'border-cyan-200', points: 2000, icon: 'auto_awesome', size: 135 }
];

export const INITIAL_SKINS: SkinItem[] = [
  {
    id: 'honey_drop',
    name: 'Honey Drop',
    description: 'Viscous, golden nectar that flows with irresistible sweetness.',
    colorClass: 'honey-glaze',
    icon: 'water_drop',
    bonusText: '+15% stickiness & combo multiplier score!',
    price: 500,
    unlocked: true,
    equipped: true
  },
  {
    id: 'peppermint',
    name: 'Peppermint Swirl',
    description: 'Crisp holiday mint with candy cane stripes.',
    colorClass: 'berry-blast',
    icon: 'motion_photos_on',
    bonusText: '+10% XP boost on every merge',
    price: 800,
    unlocked: true,
    equipped: false
  },
  {
    id: 'grape_soda',
    name: 'Grape Soda',
    description: 'Bubbly purple grape carbonation that fizzes.',
    colorClass: 'grape-gloss',
    icon: 'blur_on',
    bonusText: '+25% score during Time Attack mode',
    price: 1200,
    unlocked: true,
    equipped: false
  },
  {
    id: 'orange_zest',
    name: 'Orange Zest',
    description: 'Tangy citrus marmalade with glowing pulp.',
    colorClass: 'orange-squeeze',
    icon: 'sunny',
    bonusText: '+1.5s combo timeout duration',
    price: 1500,
    unlocked: true,
    equipped: false
  },
  {
    id: 'lime_pop',
    name: 'Sour Lime Pop',
    description: 'Puckering green apple sour powder crystal.',
    colorClass: 'lime-pop',
    icon: 'spa',
    bonusText: '+20% boss damage boost',
    price: 2500,
    unlocked: false,
    equipped: false
  },
  {
    id: 'cyber_neon',
    name: 'Cyber Neon',
    description: 'Futuristic electric blue sugar plasma.',
    colorClass: 'cyber-neon',
    icon: 'bolt',
    bonusText: 'Double sugar coins on combos 5x or higher',
    price: 4000,
    unlocked: false,
    equipped: false
  },
  {
    id: 'minty_frost',
    name: 'Minty Frost',
    description: 'Glacial spearmint crystal diamond shard.',
    colorClass: 'minty-frost',
    icon: 'ac_unit',
    bonusText: '+50% idle score generation rate',
    price: 6500,
    unlocked: false,
    equipped: false
  },
  {
    id: 'gold_royal',
    name: 'Royal Gold',
    description: 'Pure 24k golden caramel spun sugar.',
    colorClass: 'gold-royal',
    icon: 'workspace_premium',
    bonusText: '+100% all points earned across all modes!',
    price: 12000,
    unlocked: false,
    equipped: false
  }
];

export const LEADERBOARD_USERS: LeaderboardUser[] = [
  {
    rank: 1,
    username: 'SugarKing_01',
    score: '51.2k',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACvySReld4u3JwxkIe2zViiFFhHlT9cWsc8agxRjLGozHGySAPlbfxNz5iSVkcY6Jbfd1c6VpCbUtnBN7hvkhFXpdQf4HKk7aCJqD_fgz6Q5t88nOQ4Vcz626rbr4WHUzW8BJpYWxdxkONO-GhfsiMC6VpjuXjUz38Sy-4OYPYF4HjKYreNJsw5c7ofbY6raQYn_bIZA7844s_7fuIQ8atuyWokCr3ifJDfejhc9Xf0YgRfmnmv_oFUgPBZvcSps4ciDcinnQE3EE',
    streak: 42,
    trend: 'up'
  },
  {
    rank: 2,
    username: 'CandyCrush99',
    score: '42.5k',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZqnHHo38qHhLvDLZmpyQmrN-ppbz4idDePNszyFpPmAkEoKhJ8lHM7NGBx09uyolVDfL9lWrTli2dEp15Mj4pD875p1wV8rLPGyFkJ3Mz6dDdQRgXAur4I50pNsixGyRmsfkYWYAFUzaC_aSr1NB8f2N6QEo1IXffQEeLUW8AbS66igNSMhYxQwUh1-qWc-RxSUAqTSsxio9QZ85_fY5ReciRbtWj_RvG3YkTVNIAc3HgPofLTEmhAOV76epF9vxZy6DBO4lNtyQ',
    streak: 31,
    trend: 'up'
  },
  {
    rank: 3,
    username: 'BerryBlast',
    score: '38.9k',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBadS1ZuHyPeAsJVotw4n_3aVcckK7H2auU0AcK1xPSJ_-z8z1WnYPFTX2nAuBkvibhwiTFKk3SkrFLsPDfoST5wicmLGBFeTZskX3z46tCDDUHcLVWSl3sbRjS7gq4xaFX7IUt_NtCC4j_WJ6cirWkwoRl4cwamYhbQK-rilmJdKttw7b-DyZUzD3sHDKyumeGIJDIi5gZL0GEifXx50eofy3mGGTdlJZVx8LBsoaKFdALPfRzDLiZp7sR9DyjHgnppeiZFPytTkE',
    streak: 19,
    trend: 'same'
  },
  {
    rank: 4,
    username: 'BubbleGumPop',
    score: '35.1k',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAETc68LkvjOST7Vj05HPsAMmzUdNf3sahCKPDxIrbUInZ-N0Yhm0oQZprb5ExRC_jqjyjM5QJ8SwdF7Xrt3tSYoNHOcGar_SFMOqIri2WTRjF6yl0-aFg_Ter_zqTlaZek7FsoyxV-aKyHq1VYmdwl7Sx1RYpSPu1L7aiA1f9czgdY9jB5U7gB7qlUQuc3eLbsx9x32vCYu92Ph3UFAPBS09P0sY_1-cX4Df05WZkDPj11PDYSDqZVp2RJU__VLrNkDgzmtmfqyGE',
    streak: 12,
    trend: 'up'
  },
  {
    rank: 5,
    username: 'SourPuff',
    score: '32.8k',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByDG7LQF0E3Asc2P40BV6xmn8rRGgQ7G3fRBqTGE2bD5iflrYaERx7T9qLnjA6QGW_Ja-mqlZPjj7NSxzW2MPPokd2A8m93M_Hdc9boJFtNN0SVSjCcRj1H9lzPeUV8Gtv4Vx7OXu_6tMtI-FlsFTBfLi0xZFYBXiHR61tQIEagFlRVDDLIcDpktMH3BMp6XLazCJiO6-KHs9Rzs_dqdqzSH0QXyTByfcxciZj-SPdbpx5sFZsiXwvEfDB3d10fiLy_HpVUp25RII',
    streak: 5,
    trend: 'same'
  },
  {
    rank: 6,
    username: 'DonutDaze',
    score: '31.4k',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxvqm0gAtVZbf4x9UA_HeI9SIL8KodkO1nFlW9d_U5CAJNbRkbxmr85X5X4Qh6MASYcUdfDqnwjkF3ycpNnFBPJEfWAGEX1kjOu9s22tEENv9PLEJeWYK6Kjw7A5SgzOxRj-bBl-j08mwk9MWmSL1pMS7xhU4fhjytAX4-Lu07cb1W-EXSz9UbZeN7mxgM3295RV-jXoFRY-PzrztDTcZn4GDT144x2XusQIL7iIB5M01ZZwNX8bezeKWnrq19-wWhvjBJ4F8OpVQ',
    streak: 8,
    trend: 'up'
  },
  {
    rank: 7,
    username: 'MintyFresh',
    score: '29.9k',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdoX2_CgshOaB2gj86ARl2oUjMgMi_0rV9dPlJ8NaJw_Ofyt9fgzwDymMVQz4sQQdS1098M28RrAWj-uJu9LCKH5BNRctC2Uea3zgh-im_cb7lvAWHEjnJ0VTeC45WLjvNNjbr0pWSlHSTRhAIn1jNGwv-XL20pA1DAGcQ3jfr66kNrgAlWmiwFxF7WWx8yuXhyIkK_IdeYfOI9X_fx2zrms4nK9vEwN34ujyNb7h5XatXqu1kQZx3ZMk-IrN4aHClDA1c_A8YCwo',
    streak: 2,
    trend: 'down'
  },
  {
    rank: 8,
    username: 'JellyBeanMaster',
    score: '28.1k',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAETc68LkvjOST7Vj05HPsAMmzUdNf3sahCKPDxIrbUInZ-N0Yhm0oQZprb5ExRC_jqjyjM5QJ8SwdF7Xrt3tSYoNHOcGar_SFMOqIri2WTRjF6yl0-aFg_Ter_zqTlaZek7FsoyxV-aKyHq1VYmdwl7Sx1RYpSPu1L7aiA1f9czgdY9jB5U7gB7qlUQuc3eLbsx9x32vCYu92Ph3UFAPBS09P0sY_1-cX4Df05WZkDPj11PDYSDqZVp2RJU__VLrNkDgzmtmfqyGE',
    streak: 15,
    trend: 'up'
  },
  {
    rank: 127,
    username: 'You (SugarRusher)',
    score: '18.4k',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0TY8eSMLk3XXhggq0Z4UO-vUvA2bNvwI5zyI5Zj6u-S3H1otE1kCLEKo79TmX3mZRCDsl7CMXj_qSo6qJGyBnM8pSpAFvUQp0ccPwRHtoc07PNwWJrV2r6TbJd7HeYWJVlYqiHyP6lNr_QbDVJ4-hDJJAUd6mBP_KrFEewdnMKvX3I1E1ix8EtgnXdq5ksMzmBF4YACBFVWmqILAF-OMCp_KXcaWArZtfYAM4YVhv6BHao1TDreHlXD4GQyVBq6CEJhsqg7D_tsA',
    streak: 6,
    trend: 'up',
    isUser: true
  }
];

export const DAILY_QUEST_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOeoyQ1640TYX25Wjg_bHDswyFbJ6CH0mP_44xfqA_6Zxh82i4Q-BZv8aTjT5gsTfMsNpUu88-cOD39JM26KgT0TzwBsslyhGpSfM0564_MhdngrLKgCf5kHHpk75myhKj09XI-KcIcpEfIdtzib3GIgVL9ke_yHz-kuoRBmUuLT26beU67D_1h3MEz-doHBKiRRTOC_AvVgQuvR2a8oFv0DddATAvJWXz5InGgkoTkJI4udhD7RRjgTuzJVsT9QJpGnF09Uz7MgQ';

export const UPGRADES_LIST: UpgradeItem[] = [
  {
    id: 'blast_radius',
    name: 'Pop Blast Radius',
    description: 'Increases the splash popping area when merging candies.',
    icon: 'flare',
    level: 2,
    maxLevel: 5,
    cost: 300,
    effect: '+20% blast area per rank'
  },
  {
    id: 'combo_extender',
    name: 'Sugar Syrup Window',
    description: 'Extends the time allowed to maintain a combo chain.',
    icon: 'timer',
    level: 3,
    maxLevel: 10,
    cost: 450,
    effect: '+0.5s combo duration'
  },
  {
    id: 'coin_multiplier',
    name: 'Sugar Coin Alchemy',
    description: 'Earn extra sugar coins on every successful merge.',
    icon: 'monetization_on',
    level: 1,
    maxLevel: 5,
    cost: 1000,
    effect: '+25% coin yield'
  },
  {
    id: 'idle_syrup',
    name: 'Auto-Syrup Fountain',
    description: 'Passively bubbles and scores points while you play or idle.',
    icon: 'water_drop',
    level: 4,
    maxLevel: 20,
    cost: 600,
    effect: '+50 pts/sec'
  }
];
