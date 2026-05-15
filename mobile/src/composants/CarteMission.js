import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BadgeStatut from './BadgeStatut';
import { COULEURS } from '../theme/couleurs';

export default function CarteMission({ mission, onPress }) {
  return (
    <TouchableOpacity style={styles.carte} onPress={onPress}>
      <View style={styles.entete}>
        <Text style={styles.id}>{mission.id}</Text>
        <BadgeStatut statut={mission.statut} />
      </View>
      <View style={styles.trajet}>
        <View style={styles.pointContainer}>
          <View style={styles.pointPlein} />
          <View style={styles.ligneTiret} />
          <View style={styles.pointCreux} />
        </View>
        <View style={styles.adresses}>
          <Text style={styles.adresse}>{mission.depart}</Text>
          <Text style={styles.adresse}>{mission.arrivee}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={COULEURS.gris} style={{ marginLeft: 8 }} />
      </View>
      <Text style={styles.date}>{mission.date} • {mission.heure}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  carte:          { backgroundColor: COULEURS.blanc, borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: COULEURS.grisClair, shadowColor: COULEURS.bleuFonce, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  entete:         { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  id:             { fontSize: 14, fontWeight: '700', color: COULEURS.principal },
  trajet:         { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  pointContainer: { alignItems: 'center', marginRight: 12, height: 44, justifyContent: 'space-between' },
  pointPlein:     { width: 10, height: 10, borderRadius: 5, backgroundColor: COULEURS.principal },
  ligneTiret:     { width: 1.5, flex: 1, backgroundColor: COULEURS.grisClair, marginVertical: 2 },
  pointCreux:     { width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: COULEURS.principal },
  adresses:       { flex: 1, justifyContent: 'space-between', height: 44 },
  adresse:        { fontSize: 14, fontWeight: '600', color: COULEURS.bleuFonce },
  date:           { fontSize: 13, color: COULEURS.texteSecondaire, marginTop: 4 },
});