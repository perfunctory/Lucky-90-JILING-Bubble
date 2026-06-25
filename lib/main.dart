import 'package:flutter/material.dart';
import 'ui/main_navigation_screen.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const Lucky90App());
}

class Lucky90App extends StatelessWidget {
  const Lucky90App({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Lucky 90 JILING Bubble',
      debugShowCheckedModeBanner: false,
      theme: ThemeData.light().copyWith(
        scaffoldBackgroundColor: const Color(0xFFFFF7F9),
      ),
      home: const MainNavigationScreen(),
    );
  }
}
