import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BarreNavPassager } from './EcranReservation';
import { COULEURS } from '../../theme/couleurs';

const NOTIFS = [
  { id: '1', type: 'confirm', titre: 'Votre demande #DMD-2026-124 est confirmée.', temps: 'Il y a 2 min' },
  { id: '2', type: 'voiture', titre: 'Votre chauffeur est en route.',               temps: 'Il y a 5 min' },
  { id: '3', type: 'attente', titre: 'Votre demande #DMD-2026-123 est en attente.', temps: 'Il y a 11 h' },
  { id: '4', type: 'message', titre: 'Nouveau message du chauffeur.',                temps: 'Il y a 2 h' },
];

const ICONE_MAP = {
  confirm: { bg: '#E8F5E9', name: 'checkmark-circle-outline', color: '#2E7D32' },
  voiture: { bg: '#E3EDFF', name: 'car-outline', color: '#1252AA' },
  attente: { bg: '#FFF3E0', name: 'time-outline', color: '#E65100' },
  message: { bg: '#EDE7FF', name: 'chatbubble-outline', color: '#6A1B9A' },
};

export default function EcranNotifications({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COULEURS.blanc} />

      <View style={styles.enteteRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COULEURS.bleuFonce} />
        </TouchableOpacity>
        <Text style={styles.titre}>Notifications</Text>
        <View style={{ width: 30 }} />
      </View>

      {/* Onglet Toutes */}
      <View style={styles.ongletsRow}>
        <View style={styles.ongletActif}>
          <Text style={styles.ongletActifTxt}>Toutes</Text>
        </View>
      </View>

      <FlatList
        data={NOTIFS}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.liste}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const ic = ICONE_MAP[item.type] || { bg: '#F0F0F0', name: 'notifications-outline', color: COULEURS.gris };
          return (
            <TouchableOpacity style={styles.carte}>
              <View style={[styles.iconeWrap, { backgroundColor: ic.bg }]}>
                <Ionicons name={ic.name} size={22} color={ic.color} />
              </View>
              <View style={styles.texteWrap}>
                <Text style={styles.notifTitre}>{item.titre}</Text>
                <Text style={styles.notifTemps}>{item.temps}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <BarreNavPassager navigation={navigation} actif="Notifications" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea:      { flex: 1, backgroundColor: COULEURS.fond },
  enteteRow:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COULEURS.blanc },
  titre:         { fontSize: 18, fontWeight: '800', color: COULEURS.bleuFonce },
  ongletsRow:    { paddingHorizontal: 20, marginVertical: 16 },
  ongletActif:   { alignSelf: 'flex-start', backgroundColor: COULEURS.principal, paddingHorizontal: 20, paddingVertical: 9, borderRadius: 24 },
  ongletActifTxt:{ fontSize: 14, fontWeight: '700', color: COULEURS.blanc },
  liste:         { paddingHorizontal: 20, paddingBottom: 20 },
  carte:         { flexDirection: 'row', alignItems: 'center', backgroundColor: COULEURS.blanc, borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: COULEURS.grisClair, elevation: 2, shadowColor: COULEURS.bleuFonce, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8 },
  iconeWrap:     { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  texteWrap:     { flex: 1 },
  notifTitre:    { fontSize: 14, fontWeight: '700', color: COULEURS.bleuFonce, marginBottom: 4, lineHeight: 20 },
  notifTemps:    { fontSize: 13, color: COULEURS.texteSecondaire },
});