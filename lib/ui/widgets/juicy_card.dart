import 'package:flutter/material.dart';
import '../../core/theme/app_theme.dart';

/// A reusable candy-style card with white border, round corners,
/// and an optional top gloss highlight overlay.
class JuicyCard extends StatelessWidget {
  const JuicyCard({
    super.key,
    required this.child,
    this.backgroundColor,
    this.padding,
    this.showGloss = true,
    this.onTap,
  });

  final Widget child;
  final Color? backgroundColor;
  final EdgeInsetsGeometry? padding;
  final bool showGloss;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final card = Container(
      padding: padding ?? const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: backgroundColor ?? AppColors.surfaceContainerLow,
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: Colors.white, width: 2.5),
        boxShadow: [
          BoxShadow(
            color: AppColors.primary.withValues(alpha: 0.08),
            blurRadius: 12,
            offset: const Offset(0, 6),
          ),
        ],
      ),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(21),
        child: Stack(
          children: [
            child,
            if (showGloss)
              const Positioned(
                top: 0,
                left: 0,
                right: 0,
                height: 40,
                child: GlossOverlay(),
              ),
          ],
        ),
      ),
    );

    if (onTap != null) {
      return GestureDetector(
        onTap: onTap,
        child: card,
      );
    }

    return card;
  }
}

/// Top gloss highlight overlay — a translucent gradient that gives
/// the "juicy" glass effect.
class GlossOverlay extends StatelessWidget {
  const GlossOverlay({super.key});

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [
            Colors.white.withValues(alpha: 0.45),
            Colors.white.withValues(alpha: 0.0),
          ],
        ),
      ),
    );
  }
}

/// A juicy pressable button with scale animation and elastic bounce.
class JuicyButton extends StatefulWidget {
  const JuicyButton({
    super.key,
    required this.onPressed,
    required this.child,
    this.backgroundColor,
    this.gradient,
    this.isEnabled = true,
  });

  final VoidCallback? onPressed;
  final Widget child;
  final Color? backgroundColor;
  final LinearGradient? gradient;
  final bool isEnabled;

  @override
  State<JuicyButton> createState() => _JuicyButtonState();
}

class _JuicyButtonState extends State<JuicyButton>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _scaleAnimation;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 300),
    );
    _scaleAnimation = Tween<double>(begin: 1.0, end: 1.0).animate(
      CurvedAnimation(parent: _controller, curve: Curves.elasticOut),
    );
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _onTapDown(TapDownDetails details) {
    _controller.value = 0;
    _scaleAnimation = Tween<double>(begin: 1.0, end: 0.93).animate(
      CurvedAnimation(parent: _controller, curve: Curves.easeInOut),
    );
    _controller.forward();
  }

  void _onTapUp(TapUpDetails details) {
    _scaleAnimation = Tween<double>(begin: 0.93, end: 1.0).animate(
      CurvedAnimation(parent: _controller, curve: Curves.elasticOut),
    );
    _controller.forward();
    widget.onPressed?.call();
  }

  void _onTapCancel() {
    _scaleAnimation = Tween<double>(begin: _controller.value, end: 1.0).animate(
      CurvedAnimation(parent: _controller, curve: Curves.elasticOut),
    );
    _controller.forward();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _scaleAnimation,
      builder: (context, child) {
        return Transform.scale(
          scale: _scaleAnimation.value,
          child: GestureDetector(
            onTapDown: widget.isEnabled ? _onTapDown : null,
            onTapUp: widget.isEnabled ? _onTapUp : null,
            onTapCancel: widget.isEnabled ? _onTapCancel : null,
            child: Opacity(
              opacity: widget.isEnabled ? 1.0 : 0.5,
              child: AnimatedContainer(
                duration: const Duration(milliseconds: 120),
                padding:
                    const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
                decoration: BoxDecoration(
                  gradient: widget.gradient,
                  color: widget.backgroundColor,
                  borderRadius: BorderRadius.circular(999),
                  border: Border(
                    bottom: BorderSide(
                      color: Colors.black.withValues(alpha: 0.25),
                      width: _scaleAnimation.value == 0.93 ? 0 : 4,
                    ),
                  ),
                ),
                child: widget.child,
              ),
            ),
          ),
        );
      },
    );
  }
}

/// A small bounce animation wrapper for icons and emoji.
class BounceWidget extends StatefulWidget {
  const BounceWidget({
    super.key,
    required this.child,
  });

  final Widget child;

  @override
  State<BounceWidget> createState() => _BounceWidgetState();
}

class _BounceWidgetState extends State<BounceWidget>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _animation;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 800),
    )..repeat(reverse: true);
    _animation = Tween<double>(begin: 0, end: -6).animate(
      CurvedAnimation(parent: _controller, curve: Curves.easeInOut),
    );
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _animation,
      builder: (context, child) {
        return Transform.translate(
          offset: Offset(0, _animation.value),
          child: child,
        );
      },
      child: widget.child,
    );
  }
}
