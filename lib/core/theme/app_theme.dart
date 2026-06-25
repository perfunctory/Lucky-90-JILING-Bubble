import 'package:flutter/material.dart';

/// Candy-themed design system for Lucky 90 JILING Bubble.
class AppColors {
  AppColors._();

  static const Color primary = Color(0xFFB60059);
  static const Color primaryContainer = Color(0xFFE30071);
  static const Color primaryLight = Color(0xFFFF2E95);

  static const Color secondary = Color(0xFF8E4E00);
  static const Color secondaryContainer = Color(0xFFFD9000);

  static const Color surface = Color(0xFFFFF7F9);
  static const Color surfaceDim = Color(0xFFE1D8DB);
  static const Color surfaceContainer = Color(0xFFF5EBEF);
  static const Color surfaceContainerHigh = Color(0xFFEFE6EA);
  static const Color surfaceContainerLow = Color(0xFFFBF1F5);

  static const Color textPrimary = Color(0xFF1F1A1D);
  static const Color textSecondary = Color(0xFF5C3F46);
  static const Color textMuted = Color(0xFF906E76);

  static const Color amber = Color(0xFFF59E0B);
  static const Color amberLight = Color(0xFFFDE68A);

  static const Color success = Color(0xFF059669);
}

class AppGradients {
  AppGradients._();

  static const LinearGradient strawberrySyrup = LinearGradient(
    colors: [Color(0xFFFF4D94), Color(0xFFB60059)],
    begin: Alignment.topLeft, end: Alignment.bottomRight,
  );
  static const LinearGradient limePop = LinearGradient(
    colors: [Color(0xFFD4FF00), Color(0xFF5D7500)],
    begin: Alignment.topLeft, end: Alignment.bottomRight,
  );
  static const LinearGradient grapeGloss = LinearGradient(
    colors: [Color(0xFFB862D6), Color(0xFF6E35AB)],
    begin: Alignment.topLeft, end: Alignment.bottomRight,
  );
  static const LinearGradient orangeSqueeze = LinearGradient(
    colors: [Color(0xFFFFC288), Color(0xFFFD9000)],
    begin: Alignment.topLeft, end: Alignment.bottomRight,
  );
  static const LinearGradient honeyGlaze = LinearGradient(
    colors: [Color(0xFFFFDF7E), Color(0xFFF59E0B), Color(0xFFD48000)],
    begin: Alignment.topLeft, end: Alignment.bottomRight,
  );
  static const LinearGradient cyberNeon = LinearGradient(
    colors: [Color(0xFF00F2FE), Color(0xFF3A7BD5)],
    begin: Alignment.topLeft, end: Alignment.bottomRight,
  );
  static const LinearGradient mintyFrost = LinearGradient(
    colors: [Color(0xFFA8FF78), Color(0xFF78FFD6)],
    begin: Alignment.topLeft, end: Alignment.bottomRight,
  );
  static const LinearGradient berryBlast = LinearGradient(
    colors: [Color(0xFFFF0844), Color(0xFFFFB199)],
    begin: Alignment.topLeft, end: Alignment.bottomRight,
  );
  static const LinearGradient goldRoyal = LinearGradient(
    colors: [Color(0xFFFFE066), Color(0xFFF59E0B)],
    begin: Alignment.topLeft, end: Alignment.bottomRight,
  );
  static const LinearGradient crystalStar = LinearGradient(
    colors: [Color(0xFFFBC2EB), Color(0xFFA6C1EE)],
    begin: Alignment.topLeft, end: Alignment.bottomRight,
  );
  static const LinearGradient primaryGradient = LinearGradient(
    colors: [Color(0xFFFF2E95), Color(0xFFE30071), Color(0xFFB60059)],
    begin: Alignment.topLeft, end: Alignment.bottomRight,
  );
  static const LinearGradient amberOrange = LinearGradient(
    colors: [Color(0xFFFD9000), Color(0xFFF59E0B)],
    begin: Alignment.topLeft, end: Alignment.bottomRight,
  );

  static LinearGradient fromColorClass(String colorClass) {
    return switch (colorClass) {
      'strawberrySyrup' => strawberrySyrup,
      'limePop' => limePop,
      'grapeGloss' => grapeGloss,
      'orangeSqueeze' => orangeSqueeze,
      'honeyGlaze' => honeyGlaze,
      'cyberNeon' => cyberNeon,
      'mintyFrost' => mintyFrost,
      'berryBlast' => berryBlast,
      'goldRoyal' => goldRoyal,
      'crystalStar' => crystalStar,
      _ => strawberrySyrup,
    };
  }
}

/// Text styles — uses default system font, no GoogleFonts dependency.
class AppTextStyles {
  AppTextStyles._();

  static const TextStyle headlineLarge = TextStyle(
    fontSize: 28, fontWeight: FontWeight.w900, color: Color(0xFFB60059), letterSpacing: -0.5,
  );
  static const TextStyle headlineMedium = TextStyle(
    fontSize: 22, fontWeight: FontWeight.w900, color: Color(0xFFB60059), letterSpacing: -0.3,
  );
  static const TextStyle titleLarge = TextStyle(
    fontSize: 18, fontWeight: FontWeight.w800, color: Color(0xFF1F1A1D),
  );
  static const TextStyle titleMedium = TextStyle(
    fontSize: 16, fontWeight: FontWeight.w800, color: Color(0xFF1F1A1D),
  );
  static const TextStyle bodyLarge = TextStyle(
    fontSize: 14, fontWeight: FontWeight.w600, color: Color(0xFF5C3F46),
  );
  static const TextStyle bodyMedium = TextStyle(
    fontSize: 12, fontWeight: FontWeight.w500, color: Color(0xFF5C3F46),
  );
  static const TextStyle labelLarge = TextStyle(
    fontSize: 13, fontWeight: FontWeight.w800, color: Color(0xFFB60059),
  );
  static const TextStyle labelSmall = TextStyle(
    fontSize: 10, fontWeight: FontWeight.w900, letterSpacing: 1.5, color: Color(0xFF5C3F46),
  );
  static const TextStyle scoreDisplay = TextStyle(
    fontSize: 48, fontWeight: FontWeight.w900, color: Color(0xFFB60059), letterSpacing: -1,
  );
}

class AppDecorations {
  AppDecorations._();

  static BoxDecoration juicyCard({Color? backgroundColor}) {
    return BoxDecoration(
      color: backgroundColor ?? const Color(0xFFFBF1F5),
      borderRadius: BorderRadius.circular(24),
      border: Border.all(color: Colors.white, width: 2.5),
      boxShadow: [
        BoxShadow(
          color: const Color(0xFFB60059).withAlpha(20),
          blurRadius: 12, offset: const Offset(0, 6),
        ),
      ],
    );
  }
}
