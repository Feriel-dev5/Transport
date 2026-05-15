import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BadgeStatut from '../../composants/BadgeStatut';
import { BarreNavPassager } from './EcranReservation';
import { COULEURS } from '../../theme/couleurs';

const DEMANDES = [
  { id: '#DMD-2026-125', statut: 'Terminée',   depart: 'Aéroport Tunis-Carthage (TUN)', arrivee: 'The Residence Tunis (La Marsa)', date: '25/05/2026', heure: '15:03' },
  { id: '#DMD-2026-124', statut: 'En cours',   depart: 'Aéroport Djerba-Zarzis (DJE)',  arrivee: 'Hôtel Hasdrubal Thalassa & Spa', date: '20/05/2026', heure: '09:15' },
  { id: '#DMD-2026-123', statut: 'En attente', depart: 'Gare Tunis',                     arrivee: 'Hôtel Golden Tulip',             date: '18/05/2026', heure: '18:20' },
];

const ONGLETS = ['Toutes', 'En attente', 'En cours', 'Terminées', 'Annulées'];

export default function EcranDemandes({ navigation }) {
  const [ongletActif, setOngletActif] = useState('Toutes');

  const filtrees = DEMANDES.filter(d => {
    if (ongletActif === 'Toutes')     return true;
    if (ongletActif === 'En attente') return d.statut === 'En attente';
    if (ongletActif === 'En cours')   return d.statut === 'En cours';
    if (ongletActif === 'Terminées')  return d.statut === 'Terminée';
    if (ongletActif === 'Annulées')   return d.statut === 'Annulée';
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
        <Text style={styles.titre}>Mes demandes</Text>
        <View style={{ width: 30 }} />
      </View>

      {/* Onglets */}
      <View style={styles.ongletsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.ongletsScroll}>
          {ONGLETS.map(o => (
            <TouchableOpacity key={o} style={[styles.onglet, ongletActif === o && styles.ongletActif]} onPress={() => setOngletActif(o)}>
              <Text style={[styles.ongletTxt, ongletActif === o && styles.ongletTxtActif]}>{o}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Liste */}
      <FlatList
        data={filtrees}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.liste}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text style={styles.vide}>Aucune demande</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.carte} onPress={() => navigation.navigate('EcranDetailDemande', { demande: item })}>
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
                <Text style={styles.adresse}>{item.depart}</Text>
                <Text style={styles.adresse}>{item.arrivee}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COULEURS.gris} />
            </View>
            <Text style={styles.date}>{item.date} • {item.heure}</Text>
          </TouchableOpacity>
        )}
      />

      {/* Bouton Nouvelle réservation */}
      <View style={styles.btnContainer}>
        <TouchableOpacity style={styles.btnNouvelle} onPress={() => navigation.navigate('EcranReservation')}>
          <Text style={styles.btnNouvelleTxt}>+ Nouvelle réservation</Text>
        </TouchableOpacity>
      </View>

      <BarreNavPassager navigation={navigation} actif="Mes demandes" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea:    { flex: 1, backgroundColor: COULEURS.fond },
  enteteRow:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COULEURS.blanc },
  titre:       { fontSize: 18, fontWeight: '800', color: COULEURS.bleuFonce },
  ongletsContainer: { marginVertical: 16 },
  ongletsScroll:    { paddingHorizontal: 20, gap: 8 },
  onglet:      { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 24, borderWidth: 1.5, borderColor: COULEURS.grisClair, backgroundColor: COULEURS.blanc },
  ongletActif: { backgroundColor: COULEURS.principal, borderColor: COULEURS.principal },
  ongletTxt:   { fontSize: 13, fontWeight: '600', color: COULEURS.texteSecondaire },
  ongletTxtActif: { color: COULEURS.blanc },
  liste:       { paddingHorizontal: 20, paddingBottom: 20 },
  vide:        { textAlign: 'center', color: COULEURS.gris, marginTop: 40, fontSize: 15 },
  carte:       { backgroundColor: COULEURS.blanc, borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: COULEURS.grisClair, elevation: 2, shadowColor: COULEURS.bleuFonce, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8 },
  carteEntete: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  carteId:     { fontSize: 14, fontWeight: '700', color: COULEURS.principal },
  trajet:      { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  points:      { alignItems: 'center', marginRight: 12, height: 44, justifyContent: 'space-between' },
  pointPlein:  { width: 10, height: 10, borderRadius: 5, backgroundColor: COULEURS.principal },
  ligneTiret:  { width: 1.5, flex: 1, backgroundColor: COULEURS.grisClair, marginVertical: 2 },
  pointCreux:  { width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: COULEURS.principal },
  adresses:    { flex: 1, justifyContent: 'space-between', height: 44 },
  adresse:     { fontSize: 14, fontWeight: '600', color: COULEURS.bleuFonce },
  date:        { fontSize: 13, color: COULEURS.texteSecondaire },
  btnContainer:{ paddingHorizontal: 20, paddingVertical: 12, backgroundColor: 'transparent' },
  btnNouvelle: { height: 54, backgroundColor: COULEURS.principal, borderRadius: 27, alignItems: 'center', justifyContent: 'center', shadowColor: COULEURS.principal, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 3 },
  btnNouvelleTxt: { fontSize: 16, fontWeight: '700', color: COULEURS.blanc },
});