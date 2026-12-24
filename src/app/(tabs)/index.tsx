import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, Pressable } from 'react-native';
import { useFocusEffect, Link } from 'expo-router';
import { fetchTaches } from '../../services/api';
import { Tache } from '../../types/tache';
import { BarreProgression } from '../../components/BarreProgression';
import { StatCard } from '../../components/StatCard';
import { CarteTache } from '../../components/CarteTache';

export default function HomeScreen() {
  const [taches, setTaches] = useState<Tache[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const chargerDonnees = async () => {
    try {
      const data = await fetchTaches();
      setTaches(data);
    } catch (error) {
      console.error('Erreur de chargement:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      chargerDonnees();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await chargerDonnees();
    setRefreshing(false);
  };

  const total = taches.length;
  const faites = taches.filter(t => t.terminee).length;
  const progression = total > 0 ? (faites / total) * 100 : 0;

  const aujourdhui = new Date().toISOString().split('T')[0];
  const enRetard = taches.filter(t => !t.terminee && t.dateLimite < aujourdhui).length;

  // أقرب 3 مهام غير مكتملة، مرتبة حسب التاريخ
  const prochainesEcheances = taches
    .filter(t => !t.terminee)
    .sort((a, b) => a.dateLimite.localeCompare(b.dateLimite))
    .slice(0, 3);

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <Text style={styles.titre}>CampusPlanner</Text>
      <Text style={styles.sousTitre}>Tableau de bord academique</Text>

      <BarreProgression pourcentage={progression} />

      <View style={styles.statsContainer}>
        <StatCard label="Total" valeur={total} />
        <StatCard label="Faites" valeur={faites} couleur="#10B981" />
        <StatCard label="En retard" valeur={enRetard} couleur="#EF4444" />
      </View>

      <Text style={styles.sectionTitre}>Prochaines echeances</Text>
      {prochainesEcheances.length > 0 ? (
        prochainesEcheances.map(t => (
          <CarteTache key={t.id} tache={t} />
        ))
      ) : (
        <Text style={styles.vide}>Aucune echeance a venir.</Text>
      )}

      <Link href="/taches/formulaire" asChild>
        <Pressable style={styles.boutonAjouter}>
          <Text style={styles.texteBouton}>+ Nouvelle tache</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F7FD', padding: 16 },
  titre: { fontSize: 24, fontWeight: 'bold', color: '#0F172A' },
  sousTitre: { fontSize: 14, color: '#64748B', marginBottom: 10 },
  statsContainer: { flexDirection: 'row', gap: 10, marginVertical: 14 },
  sectionTitre: { fontSize: 16, fontWeight: 'bold', color: '#0F172A', marginVertical: 12 },
  vide: { textAlign: 'center', color: '#64748B', marginVertical: 20 },
  boutonAjouter: {
    backgroundColor: '#00235C',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30
  },
  texteBouton: { color: '#FFF', fontWeight: 'bold', fontSize: 15 }
});