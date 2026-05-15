import React from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BarreNavChauffeur } from './EcranMissions';
import { COULEURS } from '../../theme/couleurs';

const NOTIFS = [
  {
    id: '1',
    type: 'mission',
    titre: 'Nouvelle mission assignée',
    sousTitre: '#MSN-6CP9 • Aéroport Djerba-Zarzis',
    temps: 'Il y a 5 min',
    lu: false,
  },
  {
    id: '2',
    type: 'commence',
    titre: 'Mission commencée',
    sousTitre: '#MSN-6CP9',
    temps: 'Il y a 30 min',
    lu: true,
  },
  {
    id: '3',
    type: 'incident',
    titre: 'Incident signalé',
    sousTitre: 'Votre signalement a été reçu.',
    temps: 'Il y a 50 min',
    lu: true,
  },
];

// Config icones par type
const ICONE_CONFIG = {
  mission:  { bg: '#E3EDFF', name: 'car-outline', color: COULEURS.principal },
  commence: { bg: '#E8F5E9', name: 'checkmark-circle-outline', color: COULEURS.succes },
  incident: { bg: '#FFF3E0', name: 'alert-circle-outline', color: COULEURS.alerte },
};

export default function EcranNotificationsChauffeur({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COULEURS.blanc} />

      {/* Entête */}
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

      {/* Liste notifications */}
      <FlatList
        data={NOTIFS}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.liste}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const config = ICONE_CONFIG[item.type] || { bg: '#F3F4F6', name: 'notifications-outline', color: COULEURS.gris };
          return (
            <TouchableOpacity style={styles.carte}>
              {/* Icône */}
              <View style={[styles.iconeWrap, { backgroundColor: config.bg }]}>
                <Ionicons name={config.name} size={24} color={config.color} />
              </View>

              {/* Textes */}
              <View style={styles.texteWrap}>
                <Text style={styles.notifTitre}>{item.titre}</Text>
                {item.sousTitre ? (
                  <Text style={styles.notifSousTitre}>{item.sousTitre}</Text>
                ) : null}
                <Text style={styles.notifTemps}>{item.temps}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      {/* Barre navigation chauffeur */}
      <BarreNavChauffeur navigation={navigation} actif="Notifications" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea:      { flex: 1, backgroundColor: COULEURS.fond },

  enteteRow: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 14,
    backgroundColor: COULEURS.blanc
  },
  titre:  { fontSize: 18, fontWeight: '800', color: COULEURS.bleuFonce },

  ongletsRow: { paddingHorizontal: 20, marginVertical: 16 },
  ongletActif: {
    alignSelf: 'flex-start',
    backgroundColor: COULEURS.principal,
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderRadius: 24,
  },
  ongletActifTxt: { fontSize: 14, fontWeight: '700', color: COULEURS.blanc },

  liste: { paddingHorizontal: 20, paddingBottom: 20 },

  carte: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COULEURS.blanc,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COULEURS.grisClair,
    elevation: 2,
    shadowColor: COULEURS.bleuFonce,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },

  iconeWrap: {
    width: 48, height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  texteWrap:      { flex: 1 },
  notifTitre:     { fontSize: 15, fontWeight: '700', color: COULEURS.bleuFonce, marginBottom: 3 },
  notifSousTitre: { fontSize: 13, color: COULEURS.texteSecondaire, marginBottom: 4 },
  notifTemps:     { fontSize: 12, color: COULEURS.gris },
});