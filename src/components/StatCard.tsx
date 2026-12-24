import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  label: string;
  valeur: number;
  couleur?: string;
};

export function StatCard({ label, valeur, couleur = '#0F172A' }: Props) {
  return (
    <View style={styles.carte}>
      <Text style={[styles.valeur, { color: couleur }]}>{valeur}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  carte: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1'
  },
  valeur: { fontSize: 20, fontWeight: 'bold' },
  label: { fontSize: 12, color: '#64748B', marginTop: 4 }
});