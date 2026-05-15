import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BadgeStatut from '../../composants/BadgeStatut';
import { COULEURS } from '../../theme/couleurs';

const MISSIONS_DEMO = [
  { id: '#MSN-627F', statut: 'En cours',  depart: 'Aéroport Tunis-Carthage (TUN)', arrivee: 'The Residence Tunis (La Marsa)', heure: '15:03', date: '25/05/2026' },
  { id: '#MSN-C8F8', statut: 'Confirmée', depart: 'Aéroport Djerba-Zarzis (DJE)',  arrivee: 'Hôtel Hasdrubal Thalassa & Spa',  heure: '17:45', date: '26/05/2026' },
  { id: '#MSN-12AA', statut: 'Terminée',  depart: 'Gare Tunis',                     arrivee: 'Hôtel Golden Tulip',              heure: '09:30', date: '18/05/2026' },
];

const ONGLETS = ['En cours', 'Confirmées', 'Terminées'];

export default function EcranMissions({ navigation }) {
  const [ongletActif, setOngletActif] = useState('En cours');

  const missionsFiltrees = MISSIONS_DEMO.filter(m => {
    if (ongletActif === 'En cours')   return m.statut === 'En cours';
    if (ongletActif === 'Confirmées') return m.statut === 'Confirmée';
    if (ongletActif === 'Terminées') return m.statut === 'Terminée';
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
        <Text style={styles.titre}>Mes missions</Text>
        <View style={{ width: 30 }} />
      </View>

      {/* Onglets */}
      <View style={styles.ongletsRow}>
        {ONGLETS.map(o => (
          <TouchableOpacity
            key={o}
            style={[styles.onglet, ongletActif === o && styles.ongletActif]}
            onPress={() => setOngletActif(o)}
          >
            <Text style={[styles.ongletTxt, ongletActif === o && styles.ongletTxtActif]}>
              {o}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Liste */}
      <FlatList
        data={missionsFiltrees}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.liste}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text style={styles.vide}>Aucune mission</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.carte}
            onPress={() => navigation.navigate('EcranDetailMissionChauffeur', { mission: item })}
          >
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
            <Text style={styles.carteDate}>{item.heure} - {item.date}</Text>
          </TouchableOpacity>
        )}
      />

      {/* Barre navigation bas */}
      <BarreNavChauffeur navigation={navigation} actif="Missions" />
    </SafeAreaView>
  );
}

export function BarreNavChauffeur({ navigation, actif }) {
  const items = [
    { nom: 'Missions',      ecran: 'EcranMissions',      icone: 'list-outline',      iconeActif: 'list' },
    { nom: 'Navigation',    ecran: 'EcranNavigation',    icone: 'navigate-outline',  iconeActif: 'navigate' },
    { nom: 'Notifications', ecran: 'EcranNotificationsChauffeur', icone: 'notifications-outline', iconeActif: 'notifications' },
  ];
  return (
    <View style={navStyles.barre}>
      {items.map(item => (
        <TouchableOpacity
          key={item.nom}
          style={navStyles.item}
          onPress={() => navigation.navigate(item.ecran)}
        >
          <Ionicons 
            name={actif === item.nom ? item.iconeActif : item.icone} 
            size={24} 
            color={actif === item.nom ? COULEURS.principal : COULEURS.gris} 
          />
          <Text style={[navStyles.label, actif === item.nom && navStyles.labelActif]}>
            {item.nom}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const navStyles = StyleSheet.create({
  barre:      { flexDirection: 'row', borderTopWidth: 1, borderTopColor: COULEURS.grisClair, backgroundColor: COULEURS.blanc, paddingBottom: 20, paddingTop: 12 },
  item:       { flex: 1, alignItems: 'center', gap: 4 },
  label:      { fontSize: 11, color: COULEURS.gris, fontWeight: '500' },
  labelActif: { color: COULEURS.principal, fontWeight: '700' },
});

const styles = StyleSheet.create({
  safeArea:       { flex: 1, backgroundColor: COULEURS.fond },
  enteteRow:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COULEURS.blanc },
  titre:          { fontSize: 18, fontWeight: '800', color: COULEURS.bleuFonce },
  ongletsRow:     { flexDirection: 'row', paddingHorizontal: 20, gap: 10, marginVertical: 16 },
  onglet:         { paddingHorizontal: 18, paddingVertical: 9, borderRadius: 24, borderWidth: 1.5, borderColor: COULEURS.grisClair, backgroundColor: COULEURS.blanc },
  ongletActif:    { backgroundColor: COULEURS.principal, borderColor: COULEURS.principal },
  ongletTxt:      { fontSize: 14, fontWeight: '600', color: COULEURS.texteSecondaire },
  ongletTxtActif: { color: COULEURS.blanc },
  liste:          { paddingHorizontal: 20, paddingBottom: 20 },
  vide:           { textAlign: 'center', color: COULEURS.gris, marginTop: 40, fontSize: 15 },
  carte:          { backgroundColor: COULEURS.blanc, borderRadius: 16, padding: 16, marginBottom: 14, borderWidth: 1, borderColor: COULEURS.grisClair, elevation: 2, shadowColor: COULEURS.bleuFonce, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8 },
  carteEntete:    { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  carteId:        { fontSize: 14, fontWeight: '700', color: COULEURS.principal },
  trajet:         { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  points:         { alignItems: 'center', marginRight: 12, height: 44, justifyContent: 'space-between' },
  pointPlein:     { width: 10, height: 10, borderRadius: 5, backgroundColor: COULEURS.principal },
  ligneTiret:     { width: 1.5, flex: 1, backgroundColor: COULEURS.grisClair, marginVertical: 2 },
  pointCreux:     { width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: COULEURS.principal },
  adresses:       { flex: 1, justifyContent: 'space-between', height: 44 },
  adresse:        { fontSize: 14, fontWeight: '600', color: COULEURS.bleuFonce },
  carteDate:      { fontSize: 13, color: COULEURS.texteSecondaire },
});