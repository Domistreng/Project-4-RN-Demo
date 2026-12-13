import { Stack } from 'expo-router';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

const operations = [
  { symbol: '+', label: 'Add', run: (a: number, b: number) => a + b },
  { symbol: '−', label: 'Subtract', run: (a: number, b: number) => a - b },
  { symbol: '×', label: 'Multiply', run: (a: number, b: number) => a * b },
  { symbol: '÷', label: 'Divide', run: (a: number, b: number) => a / b },
];

export default function CalculatorScreen() {
  const [left, setLeft] = useState('');
  const [right, setRight] = useState('');
  const [error, setError] = useState('');

  function calculate(operation: (typeof operations)[number]) {
    const a = Number(left.trim().replace(',', '.'));
    const b = Number(right.trim().replace(',', '.'));

    if (!left.trim() || !right.trim() || !Number.isFinite(a) || !Number.isFinite(b)) {
      setError('Enter a valid number in both boxes.');
      return;
    }

    if (operation.symbol === '÷' && b === 0) {
      setError('You cannot divide by zero.');
      return;
    }

    const result = operation.run(a, b);
    if (!Number.isFinite(result)) {
      setError('The result is too large.');
      return;
    }

    setLeft(String(result));
    setRight('');
    setError('');
  }

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: 'Calculator' }} />

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          accessibilityLabel="Left number"
          placeholder="Left number"
          placeholderTextColor="#666"
          keyboardType="numbers-and-punctuation"
          value={left}
          onChangeText={(text) => { setLeft(text); setError(''); }}
        />
        <TextInput
          style={styles.input}
          accessibilityLabel="Right number"
          placeholder="Right number"
          placeholderTextColor="#666"
          keyboardType="numbers-and-punctuation"
          value={right}
          onChangeText={(text) => { setRight(text); setError(''); }}
        />
      </View>

      <View style={styles.row}>
        {operations.map((operation) => (
          <View key={operation.symbol} style={{ flex: 1 }}>
            <Button
              title={operation.symbol}
              accessibilityLabel={operation.label}
              onPress={() => calculate(operation)}
            />
          </View>
        ))}
      </View>

      {error ? <Text style={{ color: '#a00000' }}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff', padding: 24, gap: 16, justifyContent: 'center', alignItems: 'center'},
  row: { flexDirection: 'row', gap: 8 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#777',
    borderRadius: 8,
    color: '#111',
    padding: 12,
    fontSize: 16,
  },
});