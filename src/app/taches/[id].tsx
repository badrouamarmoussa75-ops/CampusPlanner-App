import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Tache } from '../../types/tache';
import { fetchTacheParId, modifierTache, supprimerTache } from '../../services/api';

export default function DetailTacheScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [tache, setTache] = useState<Tache | null>(null);

  useEffect(() => {
    if (id) {
      fetchTacheParId(id).then(setTache).catch(() => setTache(null));
    }
  }, [id]);

  if (!tache) {
    return <View style={styles.centre}><Text style={styles.erreur}>Tâche introuvable.</Text></View>;
  }

  const handleToggle = async () => {
    const updated = await modifierTache(tache.id, { terminee: !tache.terminee });
    setTache(updated);
  };

  const handleSupprimer = () => {
    Alert.alert('Confirmation', 'Voulez-vous supprimer cette tâche ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: async () => {
          await supprimerTache(tache.id);
          router.back();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>{tache.titre}</Text>
      <Text style={styles.module}>Module : {tache.module}</Text>

      <View style={styles.carteInfo}>
        <Text style={styles.ligne}>Échéance : {tache.dateLimite}</Text>
        <Text style={styles.ligne}>Priorité : {tache.priorite}</Text>
        <Text style={[styles.ligne, tache.terminee ? styles.vert : styles.rouge]}>
          Statut : {tache.terminee ? 'Terminée' : 'En cours'}
        </Text>
      </View>

      <Pressable style={styles.btnAction} onPress={handleToggle}>
        <Text style={styles.txtBtn}>
          {tache.terminee ? 'Marquer comme en cours' : 'Marquer comme terminée'}
        </Text>
      </Pressable>

      <Pressable
        style={[styles.btnAction, styles.btnEdit]}
        onPress={() => router.push(`/taches/formulaire?id=${tache.id}`)}
      >
        <Text style={styles.txtBtn}>Modifier la tâche</Text>
      </Pressable>

      <Pressable style={[styles.btnAction, styles.btnDelete]} onPress={handleSupprimer}>
        <Text style={styles.txtBtn}>Supprimer la tâche</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F7FD', padding: 20 },
  centre: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  titre: { fontSize: 22, fontWeight: 'bold', color: '#00235C' },
  module: { fontSize: 14, color: '#64748B', marginBottom: 16 },
  carteInfo: { backgroundColor: '#FFF', padding: 16, borderRadius: 10, borderWidth: 1, borderColor: '#CBD5E1', marginBottom: 20 },
  ligne: { fontSize: 14, marginBottom: 6, color: '#334155' },
  vert: { color: '#167049', fontWeight: 'bold' },
  rouge: { color: '#DC2626', fontWeight: 'bold' },
  erreur: { color: '#DC2626', fontSize: 16 },
  btnAction: { backgroundColor: '#00235C', padding: 12, borderRadius: 8, alignItems: 'center', marginBottom: 10 },
  btnEdit: { backgroundColor: '#0284C7' },
  btnDelete: { backgroundColor: '#DC2626' },
  txtBtn: { color: '#FFF', fontWeight: 'bold' },
});