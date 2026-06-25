import 'package:flutter_test/flutter_test.dart';
import 'package:lucky_90_jiling_bubble/main.dart';

void main() {
  testWidgets('App smoke test — renders without error', (tester) async {
    await tester.pumpWidget(const Lucky90App());
    await tester.pump();
  });
}
