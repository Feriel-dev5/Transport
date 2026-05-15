import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar, Alert, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BadgeStatut from '../../composants/BadgeStatut';
import { COULEURS } from '../../theme/couleurs';

export default function EcranDetailMissionChauffeur({ navigation, route }) {
  const mission = route?.params?.mission || {
    id: '#MSN-527F', statut: 'En cours',
    depart: 'Aéroport Tunis-Carthage (TUN)',
    arrivee: 'The Residence Tunis (La Marsa)',
    heure: '15:03', date: '25/05/2026',
    passagers: 2, typeService: 'Standard',
  };

  const handleDemarrer = () => {
    Alert.alert('Mission démarrée', 'La mission a été démarrée avec succès.');
  };

  const handleIncident = () => {
    navigation.navigate('EcranIncident', { missionId: mission.id });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COULEURS.blanc} />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Entete */}
        <View style={styles.enteteRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={COULEURS.bleuFonce} />
          </TouchableOpacity>
          <Text style={styles.titre}>Détail mission</Text>
          <View style={{ width: 30 }} />
        </View>

        <View style={styles.body}>

          {/* ID + Badge */}
          <View style={styles.idRow}>
            <Text style={styles.id}>{mission.id}</Text>
            <BadgeStatut statut={mission.statut} />
          </View>

          {/* Trajet */}
          <View style={styles.trajetCard}>
            <View style={styles.trajet}>
              <View style={styles.points}>
                <View style={styles.pointPlein} />
                <View style={styles.ligneTiret} />
                <View style={styles.pointCreux} />
              </View>
              <View style={styles.adresses}>
                <Text style={styles.adresse}>{mission.depart}</Text>
                <Text style={styles.heure}>{mission.heure}</Text>
                <Text style={styles.adresse}>{mission.arrivee}</Text>
              </View>
            </View>
          </View>

          {/* Date */}
          <View style={styles.infoRow}>
            <Ionicons name="calendar-outline" size={20} color={COULEURS.principal} style={{ marginRight: 12 }} />
            <Text style={styles.infoTxt}>{mission.date}</Text>
          </View>

          <View style={styles.separateur} />

          {/* Passagers */}
          <View style={styles.infoRow}>
            <Ionicons name="people-outline" size={20} color={COULEURS.principal} style={{ marginRight: 12 }} />
            <Text style={styles.infoLabel}>Passagers</Text>
            <Text style={styles.infoValeur}>{mission.passagers || 2}</Text>
          </View>

          <View style={styles.separateur} />

          {/* Type de service */}
          <View style={styles.infoRow}>
            <Ionicons name="car-outline" size={20} color={COULEURS.principal} style={{ marginRight: 12 }} />
            <Text style={styles.infoLabel}>Type de service</Text>
            <Text style={styles.infoValeur}>{mission.typeService || 'Standard'}</Text>
          </View>

        </View>
      </ScrollView>

      {/* Boutons bas */}
      <View style={styles.boutonsContainer}>
        <TouchableOpacity style={styles.btnDemarrer} onPress={handleDemarrer}>
          <Text style={styles.btnDemarrerTxt}>Démarrer la mission</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnIncident} onPress={handleIncident}>
          <Ionicons name="warning-outline" size={20} color={COULEURS.danger} />
          <Text style={styles.btnIncidentTxt}>Signaler un incident</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea:         { flex: 1, backgroundColor: COULEURS.fond },
  enteteRow:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COULEURS.blanc },
  titre:            { fontSize: 18, fontWeight: '800', color: COULEURS.bleuFonce },
  body:             { paddingHorizontal: 20, paddingBottom: 180, paddingTop: 20 },
  idRow:            { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  id:               { fontSize: 17, fontWeight: '800', color: COULEURS.principal },
  trajetCard:       { marginBottom: 20, backgroundColor: COULEURS.blanc, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: COULEURS.grisClair },
  trajet:           { flexDirection: 'row' },
  points:           { alignItems: 'center', marginRight: 16, height: 80, justifyContent: 'space-between' },
  pointPlein:       { width: 12, height: 12, borderRadius: 6, backgroundColor: COULEURS.principal },
  ligneTiret:       { width: 2, flex: 1, backgroundColor: COULEURS.grisClair, marginVertical: 2 },
  pointCreux:       { width: 12, height: 12, borderRadius: 6, borderWidth: 2.5, borderColor: COULEURS.principal },
  adresses:         { flex: 1, justifyContent: 'space-between', height: 80 },
  adresse:          { fontSize: 15, fontWeight: '700', color: COULEURS.bleuFonce },
  heure:            { fontSize: 13, color: COULEURS.texteSecondaire, marginTop: 2 },
  infoRow:          { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },
  infoTxt:          { fontSize: 15, color: COULEURS.bleuFonce, fontWeight: '500' },
  infoLabel:        { fontSize: 15, color: COULEURS.bleuFonce, flex: 1 },
  infoValeur:       { fontSize: 15, color: COULEURS.texteSecondaire, fontWeight: '600' },
  separateur:       { height: 1, backgroundColor: COULEURS.grisClair },
  boutonsContainer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: COULEURS.blanc, borderTopWidth: 1, borderTopColor: COULEURS.grisClair, paddingBottom: 30 },
  btnDemarrer:      { height: 54, backgroundColor: COULEURS.succes, borderRadius: 27, alignItems: 'center', justifyContent: 'center', marginBottom: 12, shadowColor: COULEURS.succes, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 3 },
  btnDemarrerTxt:   { fontSize: 16, fontWeight: '700', color: COULEURS.blanc },
  btnIncident:      { height: 54, borderWidth: 2, borderColor: COULEURS.danger, borderRadius: 27, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  btnIncidentTxt:   { fontSize: 16, fontWeight: '600', color: COULEURS.danger },
});