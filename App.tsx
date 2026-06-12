import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  ScrollView,
} from 'react-native';

const CURRENCIES = [
  { code: 'SGD', symbol: 'S$' },
  { code: 'MYR', symbol: 'RM' },
  { code: 'USD', symbol: '$' },
  { code: 'EUR', symbol: '€' },
  { code: 'JPY', symbol: '¥' },
  { code: 'GBP', symbol: '£' },
  { code: 'THB', symbol: '฿' },
  { code: 'IDR', symbol: 'Rp' },
] as const;

function App() {
  const [currency, setCurrency] = useState<(typeof CURRENCIES)[number]>(CURRENCIES[0]);
  const [total, setTotal] = useState('');
  const [pax, setPax] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const paxRef = useRef<TextInput>(null);

  const calculate = () => {
    Keyboard.dismiss();
    const t = parseFloat(total);
    const p = parseInt(pax, 10);
    if (isNaN(t) || isNaN(p) || p <= 0) {
      return;
    }
    setResult(t / p);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>HowMuchWor</Text>

        <Text style={styles.label}>Currency</Text>
        <View style={styles.chipRow}>
          {CURRENCIES.map(c => (
            <TouchableOpacity
              key={c.code}
              onPress={() => setCurrency(c)}
              style={[styles.chip, currency.code === c.code && styles.chipSelected]}>
              <Text
                style={[
                  styles.chipText,
                  currency.code === c.code && styles.chipTextSelected,
                ]}>
                {c.code}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.label, styles.labelSpacing]}>Total Price</Text>
        <TextInput
          style={styles.input}
          value={total}
          onChangeText={setTotal}
          keyboardType="decimal-pad"
          placeholder="0.00"
          placeholderTextColor="#cbd5e1"
          returnKeyType="next"
          onSubmitEditing={() => paxRef.current?.focus()}
        />

        <Text style={[styles.label, styles.labelSpacing2]}>Number of Pax</Text>
        <TextInput
          ref={paxRef}
          style={styles.input}
          value={pax}
          onChangeText={setPax}
          keyboardType="number-pad"
          placeholder="0"
          placeholderTextColor="#cbd5e1"
        />

        <TouchableOpacity style={styles.button} onPress={calculate}>
          <Text style={styles.buttonText}>Calculate</Text>
        </TouchableOpacity>

        {result !== null && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultLabel}>Each pays</Text>
            <Text style={styles.resultValue}>
              {currency.symbol} {result.toFixed(2)}
            </Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    paddingHorizontal: 32,
    paddingTop: 100,
    paddingBottom: 200,
  },
  title: {
    fontSize: 28,
    fontWeight: '300',
    color: '#1e293b',
    marginBottom: 48,
    textAlign: 'center',
    letterSpacing: 2,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    color: '#94a3b8',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  labelSpacing: {
    marginTop: 32,
  },
  labelSpacing2: {
    marginTop: 24,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  chipSelected: {
    borderColor: '#0ea5e9',
    backgroundColor: '#f0f9ff',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748b',
  },
  chipTextSelected: {
    color: '#0ea5e9',
    fontWeight: '600',
  },
  input: {
    fontSize: 20,
    fontWeight: '400',
    color: '#1e293b',
    paddingVertical: 12,
    paddingHorizontal: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  button: {
    marginTop: 40,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1e293b',
    borderRadius: 4,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  resultContainer: {
    marginTop: 48,
    alignItems: 'center',
    paddingVertical: 24,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  resultLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  resultValue: {
    fontSize: 36,
    fontWeight: '200',
    color: '#1e293b',
  },
});

export default App;
