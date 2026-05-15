import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BadgeStatut from '../../composants/BadgeStatut';
import { BarreNavChauffeur } from './EcranMissions';
import { COULEURS } from '../../theme/couleurs';

const HISTORIQUE = [
  { id: '#MSN-12AA', statut: 'Terminée', depart: 'Gare Tunis',                     arrivee: 'Hôtel Golden Tulip',              date: '18/05/2025', heure: '09:10' },
  { id: '#MSN-5871', statut: 'Terminée', depart: 'Aéroport Tunis-Carthage',         arrivee: 'La Marsa',                        date: '15/05/2025', heure: '14:20' },
  { id: '#MSN-228C', statut: 'Terminée', depart: 'Hôtel',                           arrivee: 'Aéroport Djerba-Zarzis',          date: '12/05/2025', heure: '11:30' },
];

const ONGLETS = ['Toutes', 'Confirmées', 'Terminées', 'Annulées'];

export default function EcranHistorique({ navigation }) {
  const [ongletActif, setOngletActif] = useState('Toutes');

  const filtrees = HISTORIQUE.filter(m => {
    if (ongletActif === 'Toutes')     return true;
    if (ongletActif === 'Confirmées') return m.statut === 'Confirmée';
    if (ongletActif === 'Terminées')  return m.statut === 'Terminée';
    if (ongletActif === 'Annulées')   return m.statut === 'Annulée';
    return true;
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COULEURS.blanc} />

      {/* Entete */}
      <View style={styles.enteteRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COULEURS.bleuFonce} />
        </TouchableOpacity>
        <Text style={styles.titre}>Historique missions</Text>
        <View style={{ width: 30 }} />
      </View>

      {/* Onglets scrollables */}
      <View style={styles.ongletsRow}>
        {ONGLETS.map(o => (
          <TouchableOpacity
            key={o}
            style={[styles.onglet, ongletActif === o && styles.ongletActif]}
            onPress={() => setOngletActif(o)}
          >
            <Text style={[styles.ongletTxt, ongletActif === o && styles.ongletTxtActif]}>{o}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Liste */}
      <FlatList
        data={filtrees}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.liste}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text style={styles.vide}>Aucune mission</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.carte} onPress={() => {}}>
            <View style={styles.carteEntete}>
              <Text style={styles.carteId}>{item.id}</Text>
              <BadgeStatut statut={item.statut} />
            </View>
            <View style={styles.trajet}>
              <View style={styles.points}>
                <View style={styles.pointPlein} />
                <View style={styles.ligneTiret} />
                <View style={styles.pointCreux} />
              </View>
              <View style={styles.adresses}>
                <Text style={styles.adresse}>{item.depart} → {item.arrivee}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COULEURS.gris} />
            </View>
            <Text style={styles.date}>{item.date} • {item.heure}</Text>
          </TouchableOpacity>
        )}
      />

      <BarreNavChauffeur navigation={navigation} actif="Missions" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea:    { flex: 1, backgroundColor: COULEURS.fond },
  enteteRow:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COULEURS.blanc },
  titre:       { fontSize: 18, fontWeight: '800', color: COULEURS.bleuFonce },
  ongletsRow:  { flexDirection: 'row', paddingHorizontal: 20, gap: 8, marginVertical: 16, flexWrap: 'wrap' },
  onglet:      { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 24, borderWidth: 1.5, borderColor: COULEURS.grisClair, backgroundColor: COULEURS.blanc },
  ongletActif: { backgroundColor: COULEURS.principal, borderColor: COULEURS.principal },
  ongletTxt:   { fontSize: 13, fontWeight: '600', color: COULEURS.texteSecondaire },
  ongletTxtActif: { color: COULEURS.blanc },
  liste:       { paddingHorizontal: 20, paddingBottom: 20 },
  vide:        { textAlign: 'center', color: COULEURS.gris, marginTop: 40, fontSize: 15 },
  carte:       { backgroundColor: COULEURS.blanc, borderRadius: 16, padding: 16, marginBottom: 14, borderWidth: 1, borderColor: COULEURS.grisClair, elevation: 2, shadowColor: COULEURS.bleuFonce, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8 },
  carteEntete: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  carteId:     { fontSize: 14, fontWeight: '700', color: COULEURS.principal },
  trajet:      { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  points:      { alignItems: 'center', marginRight: 12, height: 36, justifyContent: 'space-between' },
  pointPlein:  { width: 8, height: 8, borderRadius: 4, backgroundColor: COULEURS.principal },
  ligneTiret:  { width: 1.5, flex: 1, backgroundColor: COULEURS.grisClair },
  pointCreux:  { width: 8, height: 8, borderRadius: 4, borderWidth: 2, borderColor: COULEURS.principal },
  adresses:    { flex: 1 },
  adresse:     { fontSize: 14, fontWeight: '600', color: COULEURS.bleuFonce },
  date:        { fontSize: 13, color: COULEURS.texteSecondaire },
});