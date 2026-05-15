import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COULEURS } from '../../theme/couleurs';

export default function EcranReservation({ navigation }) {
  const [typeService, setTypeService] = useState('Standard');
  const [depart, setDepart]           = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate]               = useState('');
  const [heure, setHeure]             = useState('');
  const [passagers, setPassagers]     = useState('2 Passagers');
  const [chargement, setChargement]   = useState(false);

  const handleContinuer = () => {
    if (!depart || !destination || !date || !heure) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.'); return;
    }
    setChargement(true);
    setTimeout(() => {
      setChargement(false);
      Alert.alert('Réservation envoyée', 'Votre demande a bien été enregistrée.',
        [{ text: 'OK', onPress: () => navigation.navigate('EcranDemandes') }]);
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COULEURS.blanc} />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

        {/* Entete */}
        <View style={styles.enteteRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={COULEURS.bleuFonce} />
          </TouchableOpacity>
          <Text style={styles.titre}>Réserver</Text>
          <View style={{ width: 30 }} />
        </View>

        {/* Choisir un type */}
        <Text style={styles.label}>Choisir un type</Text>
        <View style={styles.typeRow}>
          {/* Standard */}
          <TouchableOpacity
            style={[styles.typeCard, typeService === 'Standard' && styles.typeCardActifBleu]}
            onPress={() => setTypeService('Standard')}
          >
            <Text style={[styles.typeNom, typeService === 'Standard' && { color: COULEURS.principal }]}>Standard</Text>
            <Text style={styles.typeDesc}>Groupe de 2 à 50{'\n'}passagers{'\n'}(regroupement possible)</Text>
            <Ionicons name="bus-outline" size={28} color={typeService === 'Standard' ? COULEURS.principal : COULEURS.gris} style={{ alignSelf: 'flex-end' }} />
          </TouchableOpacity>

          {/* VIP */}
          <TouchableOpacity
            style={[styles.typeCard, typeService === 'VIP' && styles.typeCardActifOrange]}
            onPress={() => setTypeService('VIP')}
          >
            <Text style={[styles.typeNom, typeService === 'VIP' && { color: COULEURS.alerte }]}>VIP</Text>
            <Text style={styles.typeDesc}>1 ou plusieurs passagers{'\n'}(pas de regroupement){'\n'}Confortable{'\n'}Luxueux</Text>
            <Ionicons name="star-outline" size={28} color={typeService === 'VIP' ? COULEURS.alerte : COULEURS.gris} style={{ alignSelf: 'flex-end' }} />
          </TouchableOpacity>
        </View>

        {/* Point de départ */}
        <Text style={styles.label}>Point de départ</Text>
        <View style={styles.champIcon}>
          <TextInput style={styles.champFlex} placeholder="Choisir le point de départ" placeholderTextColor={COULEURS.gris} value={depart} onChangeText={setDepart} />
          <Ionicons name="location-outline" size={20} color={COULEURS.principal} />
        </View>

        {/* Destination */}
        <Text style={styles.label}>Destination</Text>
        <View style={styles.champIcon}>
          <TextInput style={styles.champFlex} placeholder="Choisir la destination" placeholderTextColor={COULEURS.gris} value={destination} onChangeText={setDestination} />
          <Ionicons name="navigate-outline" size={20} color={COULEURS.principal} />
        </View>

        {/* Date d'arrivée */}
        <Text style={styles.label}>Date d'arrivée</Text>
        <View style={styles.champIcon}>
          <TextInput style={styles.champFlex} placeholder="Choisir la date d'arrivée" placeholderTextColor={COULEURS.gris} value={date} onChangeText={setDate} />
          <Ionicons name="calendar-outline" size={20} color={COULEURS.principal} />
        </View>

        {/* Heure d'arrivée */}
        <Text style={styles.label}>Heure d'arrivée</Text>
        <View style={styles.champIcon}>
          <TextInput style={styles.champFlex} placeholder="Choisir l'heure d'arrivée" placeholderTextColor={COULEURS.gris} value={heure} onChangeText={setHeure} />
          <Ionicons name="time-outline" size={20} color={COULEURS.principal} />
        </View>

        {/* Passagers */}
        <Text style={styles.label}>Passagers</Text>
        <View style={styles.champIcon}>
          <Text style={styles.champFlex2}>2 Passagers</Text>
          <Ionicons name="people-outline" size={20} color={COULEURS.principal} />
        </View>

        {/* Bouton Continuer */}
        <TouchableOpacity
          style={[styles.btnContinuer, chargement && { opacity: 0.7 }]}
          onPress={handleContinuer}
          disabled={chargement}
        >
          <Text style={styles.btnContinuerTxt}>{chargement ? 'Envoi...' : 'Continuer'}</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* Barre nav passager */}
      <BarreNavPassager navigation={navigation} actif="Réserver" />
    </SafeAreaView>
  );
}

export function BarreNavPassager({ navigation, actif }) {
  const items = [
    { nom: 'Réserver',      ecran: 'EcranReservation',    icone: 'calendar-outline', iconeActif: 'calendar' },
    { nom: 'Mes demandes',  ecran: 'EcranDemandes',        icone: 'list-outline',     iconeActif: 'list' },
    { nom: 'Notifications', ecran: 'EcranNotifications',   icone: 'notifications-outline', iconeActif: 'notifications' },
    { nom: 'Profil',        ecran: 'EcranProfil',          icone: 'person-outline',   iconeActif: 'person' },
  ];
  return (
    <View style={navStyles.barre}>
      {items.map(item => (
        <TouchableOpacity key={item.nom} style={navStyles.item} onPress={() => navigation.navigate(item.ecran)}>
          <Ionicons 
            name={actif === item.nom ? item.iconeActif : item.icone} 
            size={22} 
            color={actif === item.nom ? COULEURS.principal : COULEURS.gris} 
          />
          <Text style={[navStyles.label, actif === item.nom && navStyles.labelActif]}>{item.nom}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const navStyles = StyleSheet.create({
  barre:     { flexDirection: 'row', borderTopWidth: 1, borderTopColor: COULEURS.grisClair, backgroundColor: COULEURS.blanc, paddingBottom: 20, paddingTop: 12 },
  item:      { flex: 1, alignItems: 'center', gap: 3 },
  label:     { fontSize: 10, color: COULEURS.gris, fontWeight: '500' },
  labelActif:{ color: COULEURS.principal, fontWeight: '700' },
});

const styles = StyleSheet.create({
  safeArea:          { flex: 1, backgroundColor: COULEURS.fond },
  container:         { flexGrow: 1, paddingHorizontal: 20, paddingBottom: 100 },
  enteteRow:         { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14, backgroundColor: COULEURS.blanc, marginHorizontal: -20, paddingHorizontal: 20, marginBottom: 16 },
  titre:             { fontSize: 18, fontWeight: '800', color: COULEURS.bleuFonce },
  label:             { fontSize: 14, fontWeight: '700', color: COULEURS.bleuFonce, marginBottom: 10, marginTop: 6 },
  typeRow:           { flexDirection: 'row', gap: 12, marginBottom: 20 },
  typeCard:          { flex: 1, borderWidth: 1.5, borderColor: COULEURS.grisClair, borderRadius: 16, padding: 14, minHeight: 140, backgroundColor: COULEURS.blanc },
  typeCardActifBleu: { borderColor: COULEURS.principal, borderWidth: 2 },
  typeCardActifOrange:{ borderColor: COULEURS.alerte, borderWidth: 2 },
  typeNom:           { fontSize: 16, fontWeight: '800', color: COULEURS.bleuFonce, marginBottom: 8 },
  typeDesc:          { fontSize: 12, color: COULEURS.texteSecondaire, lineHeight: 18, flex: 1 },
  champIcon:         { flexDirection: 'row', alignItems: 'center', height: 54, borderWidth: 1.5, borderColor: COULEURS.grisClair, borderRadius: 12, backgroundColor: COULEURS.blanc, paddingHorizontal: 16, marginBottom: 16 },
  champFlex:         { flex: 1, fontSize: 15, color: COULEURS.texte },
  champFlex2:        { flex: 1, fontSize: 15, color: COULEURS.texte, lineHeight: 54 },
  btnContinuer:      { height: 56, backgroundColor: COULEURS.principal, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginTop: 16, shadowColor: COULEURS.principal, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 3 },
  btnContinuerTxt:   { fontSize: 16, fontWeight: '700', color: COULEURS.blanc },
});