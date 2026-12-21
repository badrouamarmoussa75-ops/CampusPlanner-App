import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TextInput, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Tache } from '../../types/tache';
import { fetchTaches, modifierTache } from '../../services/api';
import { CarteTache } from '../../components/CarteTache';

export default function ListeTachesScreen() {
  const [taches, setTaches] = useState<Tache[]>([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<'all' | 'pending' | 'completed'>('all');
  const [loading, setLoading] = useState(true);

  const charger = async () => {
    try {
      setLoading(true);
      const data = await fetchTaches(search, undefined, status === 'all' ? undefined : status);
      setTaches(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { charger(); }, [search, status]));

  const handleToggle = async (id: string, actuel: boolean) => {
    await modifierTache(id, { terminee: !actuel });
    charger();
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.recherche}
        placeholder="Rechercher une tâche ou un module..."
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.filtres}>
        {(['all', 'pending', 'completed'] as const).map(s => (
          <Pressable
            key={s}
            style={[styles.btnFiltre, status === s && styles.btnFiltreActif]}
            onPress={() => setStatus(s)}
          >
            <Text style={[styles.txtFiltre, status === s && styles.txtFiltreActif]}>
              {s === 'all' ? 'Toutes' : s === 'pending' ? 'En cours' : 'Faites'}
            </Text>
          </Pressable>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#00235C" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={taches}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <CarteTache tache={item} onToggleStatus={handleToggle} />}
          ListEmptyComponent={<Text style={styles.vide}>Aucune tâche trouvée.</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F7FD', padding: 16 },
  recherche: { backgroundColor: '#FFF', padding: 10, borderRadius: 8, borderWidth: 1, borderColor: '#CBD5E1', marginBottom: 10 },
  filtres: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  btnFiltre: { flex: 1, padding: 8, borderRadius: 6, backgroundColor: '#E2E8F0', alignItems: 'center' },
  btnFiltreActif: { backgroundColor: '#00235C' },
  txtFiltre: { fontSize: 12, color: '#334155' },
  txtFiltreActif: { color: '#FFF', fontWeight: 'bold' },
  vide: { textAlign: 'center', color: '#64748B', marginTop: 30 },
});