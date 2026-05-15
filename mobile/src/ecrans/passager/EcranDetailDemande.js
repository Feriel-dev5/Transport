import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BadgeStatut from '../../composants/BadgeStatut';
import { COULEURS } from '../../theme/couleurs';

export default function EcranDetailDemande({ navigation, route }) {
  const demande = route?.params?.demande || {
    id: '#DMD-2026-125', statut: 'Terminée',
    depart: 'Aéroport Tunis-Carthage (TUN)',
    arrivee: 'The Residence Tunis (La Marsa)',
    date: '25/05/2026', heure: '15:03',
    passagers: 2, typeService: 'Standard',
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COULEURS.blanc} />
      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={styles.enteteRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={COULEURS.bleuFonce} />
          </TouchableOpacity>
          <Text style={styles.titre}>Détail demande</Text>
          <View style={{ width: 30 }} />
        </View>

        <View style={styles.body}>
          <View style={styles.idRow}>
            <Text style={styles.id}>{demande.id}</Text>
            <BadgeStatut statut={demande.statut} />
          </View>

          {/* Trajet */}
          <View style={styles.trajet}>
            <View style={styles.points}>
              <View style={styles.pointPlein} />
              <View style={styles.ligneTiret} />
              <View style={styles.pointCreux} />
            </View>
            <View style={styles.adresses}>
              <Text style={styles.adresse}>{demande.depart}</Text>
              <Text style={styles.heure}>{demande.heure}</Text>
              <Text style={styles.adresse}>{demande.arrivee}</Text>
            </View>
          </View>

          <View style={styles.dateRow}>
            <Ionicons name="calendar-outline" size={20} color={COULEURS.principal} style={{ marginRight: 10 }} />
            <Text style={styles.dateTxt}>{demande.date}</Text>
          </View>
          
          <View style={styles.sep} />

          <View style={styles.infoRow}>
            <View style={styles.infoLabelWrap}>
              <Ionicons name="people-outline" size={20} color={COULEURS.principal} style={{ marginRight: 10 }} />
              <Text style={styles.infoLabel}>Passagers</Text>
            </View>
            <Text style={styles.infoVal}>{demande.passagers || 2}</Text>
          </View>
          
          <View style={styles.sep} />

          <View style={styles.infoRow}>
            <View style={styles.infoLabelWrap}>
              <Ionicons name="car-outline" size={20} color={COULEURS.principal} style={{ marginRight: 10 }} />
              <Text style={styles.infoLabel}>Type de service</Text>
            </View>
            <Text style={styles.infoVal}>{demande.typeService || 'Standard'}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea:  { flex: 1, backgroundColor: COULEURS.fond },
  enteteRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COULEURS.blanc },
  titre:     { fontSize: 18, fontWeight: '800', color: COULEURS.bleuFonce },
  body:      { padding: 20 },
  idRow:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  id:        { fontSize: 17, fontWeight: '800', color: COULEURS.principal },
  trajet:    { flexDirection: 'row', marginBottom: 32 },
  points:    { alignItems: 'center', marginRight: 16, height: 80, justifyContent: 'space-between' },
  pointPlein:{ width: 12, height: 12, borderRadius: 6, backgroundColor: COULEURS.principal },
  ligneTiret:{ width: 2, flex: 1, backgroundColor: COULEURS.grisClair, marginVertical: 4 },
  pointCreux:{ width: 12, height: 12, borderRadius: 6, borderWidth: 2.5, borderColor: COULEURS.principal },
  adresses:  { flex: 1, justifyContent: 'space-between', height: 80 },
  adresse:   { fontSize: 16, fontWeight: '700', color: COULEURS.bleuFonce },
  heure:     { fontSize: 14, color: COULEURS.texteSecondaire },
  dateRow:   { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  dateTxt:   { fontSize: 15, color: COULEURS.bleuFonce, fontWeight: '600' },
  sep:       { height: 1, backgroundColor: COULEURS.grisClair, marginVertical: 12 },
  infoRow:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 4 },
  infoLabelWrap: { flexDirection: 'row', alignItems: 'center' },
  infoLabel: { fontSize: 15, color: COULEURS.bleuFonce },
  infoVal:   { fontSize: 15, color: COULEURS.texteSecondaire, fontWeight: '600' },
});
