import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

type Props = {
  level: number | null;
  state: string;
  onRefresh: () => void;
};

export function BatteryCard({ level, state, onRefresh }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Status da Bateria</Text>

      <Text style={styles.info}>
        🔋 {level !== null ? `${level}%` : 'Carregando...'}
      </Text>

      <Text style={styles.info}>⚡ {state}</Text>

      <Button title="Atualizar bateria" onPress={onRefresh} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 10,
    backgroundColor: '#f2f2f2',
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  info: {
    fontSize: 16,
    marginBottom: 6,
  },
});