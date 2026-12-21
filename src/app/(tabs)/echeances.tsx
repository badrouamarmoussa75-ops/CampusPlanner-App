import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Tache } from '../../types/tache';
import { fetchTaches } from '../../services/api';
import { CarteTache } from '../../components/CarteTache';

export default function EcheancesScreen() {
  const [taches, setTaches] = useState<Tache[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(useCallback(() => {
    fetchTaches().then(data => {
      const triees = data
        .filter(t => !t.terminee)
        .sort((a, b) => a.dateLimite.localeCompare(b.dateLimite));
      setTaches(triees);
      setLoading(false);
    });
  }, []));

  return (
    <View style={styles.container}>
      <Text style={styles.info}>Planning chronologique des tâches à rendre :</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#00235C" />
      ) : (
        <FlatList
          data={taches}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <CarteTache tache={item} />}
          ListEmptyComponent={<Text style={styles.vide}>Aucune échéance à venir.</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F7FD', padding: 16 },
  info: { fontSize: 13, color: '#475569', marginBottom: 12, fontWeight: '600' },
  vide: { textAlign: 'center', color: '#64748B', marginTop: 30 },
});