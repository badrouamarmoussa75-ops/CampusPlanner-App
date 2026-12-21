import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function InfosScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titre}>CampusPlanner</Text>
      <Text style={styles.sousTitre}>Application de gestion académique</Text>

      <View style={styles.carte}>
        <Text style={styles.sectionTitre}>Informations Académiques</Text>
        <Text style={styles.texte}>
          <Text style={styles.gras}>Établissement :</Text> Faculté des Sciences Appliquées (FSA Ouarzazate)
        </Text>
        <Text style={styles.texte}>
          <Text style={styles.gras}>Université :</Text> Université Ibn Zohr
        </Text>
        <Text style={styles.texte}>
          <Text style={styles.gras}>Filière :</Text> IAIL S5
        </Text>
        <Text style={styles.texte}>
          <Text style={styles.gras}>Module :</Text> Développement Mobile (React Native & Expo)
        </Text>
        <Text style={styles.texte}>
          <Text style={styles.gras}>Encadrant :</Text> Pr. OMARI Kamal
        </Text>
      </View>

      <View style={[styles.carte, styles.carteEtudiant]}>
        <Text style={styles.sectionTitre}>Développé par</Text>
        <Text style={styles.texte}>
          <Text style={styles.gras}>Étudiant :</Text> BADR OUAMAR MOUSSA
        </Text>
        <Text style={styles.remarque}>Projet de fin de module - Année Universitaire 2026/2027</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F2F7FD' },
  titre: { fontSize: 24, fontWeight: 'bold', color: '#00235C' },
  sousTitre: { fontSize: 14, color: '#64748B', marginBottom: 20 },
  carte: { backgroundColor: '#FFFFFF', padding: 16, borderRadius: 10, borderWidth: 1, borderColor: '#CBD5E1', marginBottom: 14 },
  carteEtudiant: { backgroundColor: '#E0EEFF', borderColor: '#93C5FD' },
  sectionTitre: { fontSize: 16, fontWeight: 'bold', color: '#00235C', marginBottom: 10 },
  texte: { fontSize: 14, color: '#334155', marginBottom: 6 },
  gras: { fontWeight: 'bold', color: '#00235C' },
  remarque: { fontSize: 12, color: '#64748B', marginTop: 8, fontStyle: 'italic' },
});