import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  pourcentage: number;
};

export function BarreProgression({ pourcentage }: Props) {
  const val = Math.min(100, Math.max(0, pourcentage));
  const valAffichage = Number.isInteger(val) ? val.toString() : val.toFixed(1);

  return (
    <View style={styles.container}>
      <View style={styles.entete}>
        <Text style={styles.label}>Progression globale</Text>
        <Text style={styles.valeur}>{valAffichage}%</Text>
      </View>
      <View style={styles.barreFond}>
        <View style={[styles.barreRemplie, { width: `${val}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 12 },
  entete: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  label: { fontSize: 14, color: '#0F172A', fontWeight: '600' },
  valeur: { fontSize: 14, color: '#10B981', fontWeight: 'bold' },
  barreFond: { height: 10, backgroundColor: '#E2E8F0', borderRadius: 5, overflow: 'hidden' },
  barreRemplie: { height: '100%', backgroundColor: '#10B981', borderRadius: 5 }
});