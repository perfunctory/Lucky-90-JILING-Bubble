/// Shared extensions for Lucky 90 JILING Bubble.

/// Format integer as currency with commas.
extension CurrencyFormat on int {
  String toCurrencyString() {
    final parts = toString().split('');
    final buffer = StringBuffer();
    for (var i = 0; i < parts.length; i++) {
      if (i > 0 && (parts.length - i) % 3 == 0) {
        buffer.write(',');
      }
      buffer.write(parts[i]);
    }
    return buffer.toString();
  }
}
