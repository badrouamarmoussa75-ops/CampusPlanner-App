import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Priorite } from '../../types/tache';
import { ajouterTache, fetchTacheParId, modifierTache } from '../../services/api';

export default function FormulaireScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

  const [titre, setTitre] = useState('');
  const [module, setModule] = useState('');
  const [dateLimite, setDateLimite] = useState('');
  const [priorite, setPriorite] = useState<Priorite>('moyenne');

  useEffect(() => {
    if (id) {
      fetchTacheParId(id).then(t => {
        setTitre(t.titre);
        setModule(t.module);
        setDateLimite(t.dateLimite);
        setPriorite(t.priorite);
      });
    }
  }, [id]);

  const handleSubmit = async () => {
    if (!titre.trim() || !module.trim() || !dateLimite.trim()) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires.');
      return;
    }

    try {
      if (id) {
        await modifierTache(id, { titre, module, dateLimite, priorite });
      } else {
        await ajouterTache({ titre, module, dateLimite, priorite });
      }
      router.back();
    } catch (e) {
      Alert.alert('Erreur', 'Impossible de sauvegarder la tâche.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>{id ? 'Modifier la tâche' : 'Nouvelle tâche'}</Text>

      <Text style={styles.label}>Titre de la tâche *</Text>
      <TextInput
        style={styles.input}
        value={titre}
        onChangeText={setTitre}
        placeholder="ex: TP5 Expo Router"
      />

      <Text style={styles.label}>Module *</Text>
      <TextInput
        style={styles.input}
        value={module}
        onChangeText={setModule}
        placeholder="ex: Développement Mobile"
      />

      <Text style={styles.label}>Date limite (YYYY-MM-DD) *</Text>
      <TextInput
        style={styles.input}
        value={dateLimite}
        onChangeText={setDateLimite}
        placeholder="2027-01-15"
      />

      <Text style={styles.label}>Priorité</Text>
      <View style={styles.rowPriorite}>
        {(['basse', 'moyenne', 'haute'] as const).map(p => (
          <Pressable
            key={p}
            style={[styles.btnP, priorite === p && styles.btnPActif]}
            onPress={() => setPriorite(p)}
          >
            <Text style={[styles.txtP, priorite === p && styles.txtPActif]}>{p}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.btnValider} onPress={handleSubmit}>
        <Text style={styles.txtValider}>
          {id ? 'Enregistrer les modifications' : 'Créer la tâche'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F7FD', padding: 20 },
  titre: { fontSize: 20, fontWeight: 'bold', color: '#00235C', marginBottom: 16 },
  label: { fontSize: 13, color: '#334155', marginBottom: 4, fontWeight: '600' },
  input: { backgroundColor: '#FFF', padding: 10, borderRadius: 8, borderWidth: 1, borderColor: '#CBD5E1', marginBottom: 12 },
  rowPriorite: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  btnP: { flex: 1, padding: 10, borderRadius: 6, backgroundColor: '#E2E8F0', alignItems: 'center' },
  btnPActif: { backgroundColor: '#00235C' },
  txtP: { fontSize: 12, color: '#334155', textTransform: 'capitalize' },
  txtPActif: { color: '#FFF', fontWeight: 'bold' },
  btnValider: { backgroundColor: '#167049', padding: 14, borderRadius: 8, alignItems: 'center' },
  txtValider: { color: '#FFF', fontWeight: 'bold', fontSize: 15 },
});