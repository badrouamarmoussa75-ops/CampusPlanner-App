import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { Tache } from '../types/tache';

type Props = {
  tache: Tache;
  onToggleStatus?: (id: string, statutActuel: boolean) => void;
};

export function CarteTache({ tache, onToggleStatus }: Props) {
  const aujourdhui = new Date().toISOString().split('T')[0];
  const enRetard = !tache.terminee && tache.dateLimite < aujourdhui;

  const carteStyle = StyleSheet.flatten([
    styles.carte,
    tache.terminee && styles.carteTerminee,
    enRetard && styles.carteRetard,
  ]);

  return (
    <View style={carteStyle}>
      <Link href={`/taches/${tache.id}`} asChild>
        <Pressable style={styles.contenu}>
          <Text style={[styles.titre, tache.terminee && styles.texteBarre]}>{tache.titre}</Text>
          <Text style={styles.module}>{tache.module}</Text>
          <Text style={[styles.date, enRetard && styles.texteRetard]}>
            Échéance : {tache.dateLimite} {enRetard ? '(En retard !)' : ''}
          </Text>
        </Pressable>
      </Link>

      <View style={styles.actions}>
        <View style={[styles.badgePriorite, styles[tache.priorite]]}>
          <Text style={styles.texteBadge}>{tache.priorite}</Text>
        </View>
        {onToggleStatus && (
          <Pressable
            style={[styles.boutonStatut, tache.terminee ? styles.boutonRouvrir : styles.boutonValider]}
            onPress={() => onToggleStatus(tache.id, tache.terminee)}
          >
            <Text style={styles.texteBoutonStatut}>{tache.terminee ? '✓' : 'O'}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  carte: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  carteTerminee: { backgroundColor: '#F8FAFC', opacity: 0.8 },
  carteRetard: { borderColor: '#FCA5A5', backgroundColor: '#FEF2F2' },
  contenu: { flex: 1, paddingRight: 10 },
  titre: { fontSize: 16, fontWeight: 'bold', color: '#00235C' },
  texteBarre: { textDecorationLine: 'line-through', color: '#94A3B8' },
  module: { fontSize: 13, color: '#64748B', marginTop: 2 },
  date: { fontSize: 12, color: '#475569', marginTop: 4 },
  texteRetard: { color: '#DC2626', fontWeight: 'bold' },
  actions: { alignItems: 'flex-end', gap: 8 },
  badgePriorite: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  texteBadge: { fontSize: 11, fontWeight: 'bold', color: '#FFFFFF', textTransform: 'uppercase' },
  basse: { backgroundColor: '#64748B' },
  moyenne: { backgroundColor: '#D97706' },
  haute: { backgroundColor: '#DC2626' },
  boutonStatut: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  boutonValider: { backgroundColor: '#DCFCE7' },
  boutonRouvrir: { backgroundColor: '#F1F5F9' },
  texteBoutonStatut: { fontSize: 14, fontWeight: 'bold', color: '#166534' },
});
