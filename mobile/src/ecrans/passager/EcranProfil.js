import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BarreNavPassager } from './EcranReservation';
import { COULEURS } from '../../theme/couleurs';

export default function EcranProfil({ navigation }) {
  const utilisateur = {
    nom: 'Fériel Boujneh',
    telephone: '+216 99 999 999',
    email: 'feriel.boujneh@email.com',
    passport: 'X12345678',
    adresse: 'Tunis, Tunisie',
  };

  const handleDeconnexion = () => {
    Alert.alert('Déconnexion', 'Voulez-vous vraiment vous déconnecter ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Déconnecter', style: 'destructive', onPress: () => navigation.replace('EcranConnexion') },
    ]);
  };

  const InfoRow = ({ label, valeur, icone }) => (
    <TouchableOpacity style={styles.infoRow}>
      <View style={styles.infoGauche}>
        <Ionicons name={icone} size={20} color={COULEURS.principal} style={{ width: 24 }} />
        <Text style={styles.infoLabel}>{label}</Text>
      </View>
      <View style={styles.infoDroite}>
        <Text style={styles.infoVal}>{valeur}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COULEURS.blanc} />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Entete */}
        <View style={styles.enteteRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={COULEURS.bleuFonce} />
          </TouchableOpacity>
          <Text style={styles.titre}>Mon profil</Text>
          <TouchableOpacity>
            <Ionicons name="settings-outline" size={24} color={COULEURS.bleuFonce} />
          </TouchableOpacity>
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={50} color={COULEURS.gris} />
            </View>
            <TouchableOpacity style={styles.cameraBtn}>
              <Ionicons name="camera" size={16} color={COULEURS.principal} />
            </TouchableOpacity>
          </View>
          <Text style={styles.nomTxt}>{utilisateur.nom}</Text>
          <Text style={styles.telTxt}>{utilisateur.telephone}</Text>
        </View>

        {/* Infos personnelles */}
        <View style={styles.section}>
          <Text style={styles.sectionTitre}>Informations personnelles</Text>
          <View style={styles.card}>
            <InfoRow label="Nom complet"       valeur={utilisateur.nom}       icone="person-outline" />
            <View style={styles.sep} />
            <InfoRow label="Email"             valeur={utilisateur.email}     icone="mail-outline" />
            <View style={styles.sep} />
            <InfoRow label="Téléphone"         valeur={utilisateur.telephone} icone="call-outline" />
            <View style={styles.sep} />
            <InfoRow label="Numéro passport"   valeur={utilisateur.passport}  icone="card-outline" />
            <View style={styles.sep} />
            <InfoRow label="Adresse"           valeur={utilisateur.adresse}   icone="location-outline" />
          </View>
        </View>

        {/* Déconnexion */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.deconnexionCard} onPress={handleDeconnexion}>
            <Ionicons name="log-out-outline" size={20} color={COULEURS.danger} />
            <Text style={styles.deconnexionTxt}>Se déconnecter</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>

      <BarreNavPassager navigation={navigation} actif="Profil" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea:          { flex: 1, backgroundColor: COULEURS.fond },
  enteteRow:         { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COULEURS.blanc },
  titre:             { fontSize: 18, fontWeight: '800', color: COULEURS.bleuFonce },
  avatarSection:     { alignItems: 'center', paddingVertical: 32, backgroundColor: COULEURS.blanc, marginBottom: 16 },
  avatarWrap:        { position: 'relative', marginBottom: 12 },
  avatar:            { width: 100, height: 100, borderRadius: 50, backgroundColor: COULEURS.grisClair, alignItems: 'center', justifyContent: 'center' },
  cameraBtn:         { position: 'absolute', bottom: 0, right: 0, width: 32, height: 32, borderRadius: 16, backgroundColor: COULEURS.blanc, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: COULEURS.grisClair },
  nomTxt:            { fontSize: 20, fontWeight: '800', color: COULEURS.bleuFonce, marginBottom: 4 },
  telTxt:            { fontSize: 14, color: COULEURS.texteSecondaire },
  section:           { paddingHorizontal: 20, marginBottom: 16 },
  sectionTitre:      { fontSize: 14, fontWeight: '700', color: COULEURS.bleuFonce, marginBottom: 12 },
  card:              { backgroundColor: COULEURS.blanc, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: COULEURS.grisClair },
  infoRow:           { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 16 },
  infoGauche:        { flexDirection: 'row', alignItems: 'center', gap: 12 },
  infoLabel:         { fontSize: 15, color: COULEURS.bleuFonce, fontWeight: '500' },
  infoDroite:        { flexDirection: 'row', alignItems: 'center', gap: 8 },
  infoVal:           { fontSize: 14, color: COULEURS.texteSecondaire },
  sep:               { height: 1, backgroundColor: COULEURS.grisClair, marginHorizontal: 16 },
  deconnexionCard:   { backgroundColor: COULEURS.blanc, borderRadius: 16, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 18, gap: 12, borderWidth: 1, borderColor: COULEURS.grisClair },
  deconnexionTxt:    { flex: 1, fontSize: 15, color: COULEURS.danger, fontWeight: '600' },
});