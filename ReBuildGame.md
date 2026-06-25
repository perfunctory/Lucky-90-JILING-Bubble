重构后游戏名：Lucky 90 JILING Bubble
包名：com.jiling2026.lucky90bubble


将当前的 Juicy Bubble Shooter (果冻泡泡龙) 1:1 原生重构为 Flutter 项目，是一个非常经典的**“Web 2D物理微游戏 + 商业化UI系统”**的跨端工程。
在游戏领域，Flutter（基于Skia/Impeller硬件自绘）的流畅度天生降维打击 React Native（RN的Canvas或SVG方案在面对每帧几十个泡泡高频物理碰撞时容易发生桥接瓶颈）。
以下为您量身定制的**《Juicy Bubble Shooter - Flutter 原生高帧率重构工程指导书》**：
第一章：核心技术栈对齐表 (Tech Stack Mapping)
Web版 (React / Vite)	Flutter 原生推荐方案	选型理由与对齐说明
UI 结构 (Tailwind CSS)	Flutter Widgets + Container	Flutter的自绘机制完美契合大圆角、粗白边框、高饱和度糖果风
状态管理 (useState / Context)	Riverpod 2.0	极低心智负担，完美解耦全局经济（金币/XP）与局部战场状态
游戏引擎 (rAF + DOM/Canvas)	CustomPainter + Ticker	核心秘籍：不引入繁重的Flame引擎，用纯Dart手写60/120Hz物理循环
本地存储 (localStorage)	shared_preferences	存储基本玩家配置、签到日期、皮肤解锁列表
领取日志列表 (JSON String)	Hive (轻量NoSQL数据库)	针对您刚刚加的 ClaimRecord 列表，Hive支持几万条记录极速分页查询
音效系统 (Web Audio API)	audioplayers (LowLatency模式)	游戏消除需要极低延迟并发播放（Pop音效叠音不能卡顿）
图标库 (Lucide Icons)	lucide_icons (Flutter社区库)	1:1 还原所有矢量图标
第二章：全功能模块拆解与实现架构
建议将工程目录划分为经典的模块化分层架构：
code
Text
lib/
├── main.dart
├── core/
│   ├── audio/ (音效管理类 SfxManager)
│   ├── theme/ (糖果风主题常量、渐变色定义)
│   └── storage/ (Hive与SharedPreferences封装)
├── models/ (BubbleEntity, SkinItem, ClaimRecord...)
├── providers/ (基于 Riverpod 的全局经济、皮肤控制器)
└── ui/
    ├── main_navigation_screen.dart (底部5Tab骨架)
    ├── tabs/
    │   ├── modes_tab.dart (玩法模式 + DailyQuest卡片)
    │   ├── skins_tab.dart (皮肤橱窗与垂直列表)
    │   ├── upgrades_tab.dart (属性强化升级页)
    │   ├── profile_tab.dart (个人主页 + 签到弹窗入口)
    │   └── leaderboard_tab.dart (排行榜)
    ├── arena/
    │   ├── gameplay_screen.dart (游戏主容器)
    │   └── bubble_physics_painter.dart (核心物理自绘层)
    └── dialogs/
        ├── daily_streak_modal.dart
        └── claim_history_modal.dart (领取日志底窗)
第三章：核心主战场（GameplayArena）1:1 移植方案
Web版的游戏核心是 requestAnimationFrame 驱动 BubbleEntity 数组。在 Flutter 中，严禁使用 setState 去刷新游戏画面，必须使用 Ticker + CustomPainter + ChangeNotifier。
1. 物理迭代引擎设计 (手写轻量级物理引擎)
code
Dart
class BubblePhysicsEngine extends ChangeNotifier {
  List<BubbleEntity> bubbles = [];
  late Ticker _ticker;
  Size bounds = Size.zero;

  void init(TickerProvider vsync) {
    _ticker = vsync.createTicker(_onTick)..start();
  }

  void _onTick(Duration elapsed) {
    // 1. 遍历计算每个泡泡的 x = x + vx, y = y + vy
    // 2. 处理左右墙壁反弹逻辑 (x <= radius || x >= bounds.width - radius)
    // 3. 处理泡泡与顶部/泡泡堆的碰撞检测 (欧几里得距离判定)
    // 4. 触发消除时，生成 Particle 碎片数组
    
    notifyListeners(); // 仅通知 CustomPainter 重绘，不触发 Widget 树 build！
  }
}
2. 硬件加速渲染层 (CustomPainter)
code
Dart
class GameArenaPainter extends CustomPainter {
  final BubblePhysicsEngine engine;
  GameArenaPainter(this.engine) : super(repaint: engine);

  @override
  void paint(Canvas canvas, Size size) {
    engine.bounds = size;
    final paint = Paint()..style = PaintingStyle.fill;

    // 绘制所有静止与移动的泡泡
    for (var b in engine.bubbles) {
      paint.color = b.color;
      canvas.drawCircle(Offset(b.x, b.y), b.radius, paint);
      
      // 绘制果冻高光层 (Gloss)
      paint.color = Colors.white.withOpacity(0.4);
      canvas.drawCircle(Offset(b.x - 4, b.y - 4), b.radius * 0.3, paint);
    }
  }

  @override
  bool shouldRepaint(covariant GameArenaPainter oldDelegate) => true;
}
第四章：视觉“糖果感”(Juicy Style) 1:1 复刻秘籍
Web 版当前极具高级感的精髓在于：#fbf1f5底色 + 粗白边框 + 顶部毛玻璃高光 + 微弹跳缩放。在 Flutter 中标准写法如下：
1. 复刻“果冻卡片 Container”
code
Dart
Widget buildJuicyCard({required Widget child}) {
  return Container(
    decoration: BoxDecoration(
      color: const Color(0xFFFBF1F5), // 糖果粉底色
      borderRadius: BorderRadius.circular(24),
      border: Border.all(color: Colors.white, width: 2.5), // 粗白边框
      boxShadow: [
        BoxShadow(
          color: const Color(0xFFB60059).withOpacity(0.08),
          blurRadius: 12,
          offset: const Offset(0, 6),
        )
      ],
    ),
    child: ClipRRect(
      borderRadius: BorderRadius.circular(21),
      child: Stack(
        children: [
          child,
          // 顶部高光泛光层 (Gloss Overlay)
          Positioned(
            top: 0, left: 0, right: 0, height: 40,
            child: Container(
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topCenter,
                  end: Alignment.bottomCenter,
                  colors: [Colors.white.withOpacity(0.6), Colors.white.withOpacity(0.0)],
                ),
              ),
            ),
          )
        ],
      ),
    ),
  );
}
2. 复刻 CSS hover:scale-105 active:scale-95 点击动效
手写一个通用组件 JuicyBounceButton：
利用 GestureDetector 的 onTapDown 触发缩放至 0.93，松开时配合 Curves.elasticOut（弹性曲线）恢复至 1.0，手感会比Web版还要软糯Q弹。
第五章：达到“超越Web版丝滑”的5大优化方向
要让原生应用运行起来**“跟Web版没有区别甚至更爽”**，必须做以下底层的专项优化：
开启 Impeller 渲染引擎（彻底告别卡顿）
Flutter 3.22+ 在 iOS 默认开启 Impeller。在 Android 的 AndroidManifest.xml 中必须显式开启：
code
Xml
<meta-data android:name="io.flutter.embedded_views_preview" android:value="true" />
作用：彻底消除游戏初次爆破泡泡时，Skia引擎即时编译Shader带来的微卡顿。
强制激活手机 120Hz 高刷新率
引入 flutter_displaymode 插件，在 main() 函数第一行执行：
code
Dart
await FlutterDisplayMode.setHighRefreshRate();
作用：Web版受限于浏览器内核通常只跑60Hz，原生端解封120Hz后，泡泡飞行的轨迹会像德芙巧克力一样丝滑。
渲染树绝对隔离 (RepaintBoundary)
在包裹 CustomPaint(painter: GameArenaPainter) 的外层，必须套上一个 RepaintBoundary 组件。
理由：防止顶部“当前金币：550 -> 560”的文本变化，导致下方整块游戏画布被 Flutter Engine 判定需要重新计算图层。
泡泡爆炸粒子的“内存池化”(Object Pooling)
连消产生30个泡泡破裂，每个泡泡炸出8个星光粒子（共240个对象）。
严禁在循环里不断 Particle() 然后让GC回收。在初始化时直接预支一个长度为 300 的固定 List<Particle>，每次爆炸从池子里 reset() 取用，显存零抖动。
音频通道并发复用 (SoundPool 模式)
使用 audioplayers 时，对消除音效申请独立的 AudioCache 并设置播放模式：
code
Dart
player.setReleaseMode(ReleaseMode.stop);
确保玩家一秒钟内连点5下发射泡泡时，前一个音效不会被后一个强行掐断，形成饱满的街机叠音感。
第六章：重构落地里程碑 (Roadmap)
建议按以下次序推进，耗时约 8~12 个工作日：
里程碑一（第1-2天）：数据层与骨架搭建
配置 Riverpod 全局状态；用 Hive 跑通刚刚在 Web 端写好的 ClaimRecord 存取逻辑；搭建底部 NavigationBar。
里程碑二（第3-6天）：攻克物理战场（攻坚期）
纯 Dart 还原泡泡发波、轨迹反射、网格吸附（Hexagonal Grid Snap）、消除递归判定算法。
里程碑三（第7-8天）：UI系统与商业化闭环
还原 Skins橱窗列表、Upgrades进度条升级页、Profile主页与双弹窗。
里程碑四（第9-10天）：Juicy化打磨与音效对齐
注入所有弹跳动效、高光Shader、接入LowLatency音效。
里程碑五（第11天）：真机Profile模式压测
连接真机，开启 Flutter DevTools 的 Performance Overlay，确保绿线全程低于 8.3ms（稳跑120帧）。