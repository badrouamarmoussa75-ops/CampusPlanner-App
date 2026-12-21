import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, ActivityIndicator } from 'react-native';
import { Link, useFocusEffect } from 'expo-router';
import { Tache } from '../../types/tache';
import { fetchTaches } from '../../services/api';
import { BarreProgression } from '../../components/BarreProgression';
import { CarteTache } from '../../components/CarteTache';

export default function DashboardScreen() {
  const [taches, setTaches] = useState<Tache[]>([]);
  const [loading, setLoading] = useState(true);

  const chargerDonnees = async () => {
    try {
      setLoading(true);
      const data = await fetchTaches();
      setTaches(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { chargerDonnees(); }, []));

  const total = taches.length;
  const terminees = taches.filter(t => t.terminee).length;
  const aujourdhui = new Date().toISOString().split('T')[0];
  const enRetard = taches.filter(t => !t.terminee && t.dateLimite < aujourdhui).length;
  const progression = total > 0 ? (terminees / total) * 100 : 0;
  const prochainesEcheances = taches
    .filter(t => !t.terminee)
    .sort((a, b) => a.dateLimite.localeCompare(b.dateLimite))
    .slice(0, 3);

  if (loading) {
    return <View style={styles.centre}><ActivityIndicator size="large" color="#00235C" /></View>;
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titre}>CampusPlanner</Text>
      <Text style={styles.sousTitre}>Tableau de bord académique</Text>

      <BarreProgression pourcentage={progression} />

      <View style={styles.grilleStats}>
        <View style={styles.statBox}>
          <Text style={styles.numStat}>{total}</Text>
          <Text style={styles.labelStat}>Total</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.numStat, styles.vert]}>{terminees}</Text>
          <Text style={styles.labelStat}>Faites</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.numStat, styles.rouge]}>{enRetard}</Text>
          <Text style={styles.labelStat}>En retard</Text>
        </View>
      </View>

      <Text style={styles.sectionTitre}>Prochaines échéances</Text>
      {prochainesEcheances.map(t => (
        <CarteTache key={t.id} tache={t} />
      ))}

      <Link href="/taches/formulaire" asChild>
        <Pressable style={styles.boutonAjouter}>
          <Text style={styles.texteBouton}>+ Nouvelle tâche</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F7FD', padding: 16 },
  centre: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  titre: { fontSize: 24, fontWeight: 'bold', color: '#00235C' },
  sousTitre: { fontSize: 14, color: '#64748B', marginBottom: 10 },
  grilleStats: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 14 },
  statBox: { backgroundColor: '#FFFFFF', padding: 14, borderRadius: 10, width: '31%', alignItems: 'center', borderWidth: 1, borderColor: '#CBD5E1' },
  numStat: { fontSize: 20, fontWeight: 'bold', color: '#00235C' },
  vert: { color: '#167049' },
  rouge: { color: '#DC2626' },
  labelStat: { fontSize: 12, color: '#64748B', marginTop: 4 },
  sectionTitre: { fontSize: 16, fontWeight: 'bold', color: '#00235C', marginVertical: 12 },
  boutonAjouter: { backgroundColor: '#00235C', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 10, marginBottom: 30 },
  texteBouton: { color: '#FFF', fontWeight: 'bold' },
});