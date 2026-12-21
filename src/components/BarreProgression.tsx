import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  pourcentage: number;
};

export function BarreProgression({ pourcentage }: Props) {
  const val = Math.min(100, Math.max(0, Math.round(pourcentage)));

  return (
    <View style={styles.container}>
      <View style={styles.texteEnTete}>
        <Text style={styles.label}>Progression globale</Text>
        <Text style={styles.pourcentage}>{val}%</Text>
      </View>
      <View style={styles.barreFond}>
        <View style={[styles.barreRemplie, { width: `${val}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 12 },
  texteEnTete: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  label: { fontSize: 14, color: '#00235C', fontWeight: '600' },
  pourcentage: { fontSize: 14, color: '#167049', fontWeight: 'bold' },
  barreFond: { height: 10, backgroundColor: '#E2E8F0', borderRadius: 5, overflow: 'hidden' },
  barreRemplie: { height: '100%', backgroundColor: '#167049', borderRadius: 5 },
});