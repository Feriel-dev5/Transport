import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COULEURS } from '../../theme/couleurs';

const CATEGORIES = [
  'Problème avec le client',
  'Incident de véhicule',
  'Retard de paiement',
  'Mauvaise attribution de mission',
  'Conditions de travail',
  "Problème d'itinéraire",
  'Autre',
];

export default function EcranIncident({ navigation, route }) {
  const [categorieSelectionnee, setCategorieSelectionnee] = useState('');
  const [dropdownOuvert, setDropdownOuvert]               = useState(false);
  const [description, setDescription]                     = useState('');
  const [chargement, setChargement]                       = useState(false);

  const handleEnvoyer = () => {
    if (!categorieSelectionnee) { Alert.alert('Erreur', 'Veuillez sélectionner une catégorie.'); return; }
    if (!description)           { Alert.alert('Erreur', 'Veuillez décrire le problème.');        return; }
    setChargement(true);
    setTimeout(() => {
      setChargement(false);
      Alert.alert('Signalement envoyé', 'Votre signalement a bien été reçu.', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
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
          <Text style={styles.titre}>Signaler un incident</Text>
          <View style={{ width: 30 }} />
        </View>

        {/* Type d'incident */}
        <Text style={styles.label}>Type d'incident</Text>

        {/* Select dropdown */}
        <TouchableOpacity
          style={styles.selectBtn}
          onPress={() => setDropdownOuvert(!dropdownOuvert)}
        >
          <Text style={[styles.selectTxt, !categorieSelectionnee && { color: COULEURS.gris }]}>
            {categorieSelectionnee || '— Sélectionner une catégorie —'}
          </Text>
          <Ionicons name={dropdownOuvert ? "chevron-up" : "chevron-down"} size={20} color={COULEURS.gris} />
        </TouchableOpacity>

        {/* Dropdown ouvert */}
        {dropdownOuvert && (
          <View style={styles.dropdown}>
            {/* Option placeholder */}
            <TouchableOpacity
              style={[styles.dropdownItem, styles.dropdownItemActif]}
              onPress={() => { setCategorieSelectionnee(''); setDropdownOuvert(false); }}
            >
              <Text style={[styles.dropdownTxt, { color: COULEURS.blanc }]}>— Sélectionner une catégorie —</Text>
            </TouchableOpacity>
            {CATEGORIES.map(cat => (
              <TouchableOpacity
                key={cat}
                style={styles.dropdownItem}
                onPress={() => { setCategorieSelectionnee(cat); setDropdownOuvert(false); }}
              >
                <Text style={styles.dropdownTxt}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Description */}
        <Text style={[styles.label, { marginTop: 24 }]}>Description</Text>
        <TextInput
          style={styles.textarea}
          placeholder="Décrivez le problème..."
          placeholderTextColor={COULEURS.gris}
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={6}
          textAlignVertical="top"
        />

        {/* Bouton envoyer */}
        <TouchableOpacity
          style={[styles.btnEnvoyer, chargement && { opacity: 0.7 }]}
          onPress={handleEnvoyer}
          disabled={chargement}
        >
          <Text style={styles.btnEnvoyerTxt}>
            {chargement ? 'Envoi...' : 'Envoyer le signalement'}
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea:           { flex: 1, backgroundColor: COULEURS.fond },
  container:          { flexGrow: 1, paddingBottom: 40 },
  enteteRow:          { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COULEURS.blanc, marginBottom: 16 },
  titre:              { fontSize: 18, fontWeight: '800', color: COULEURS.bleuFonce },
  label:              { fontSize: 14, fontWeight: '700', color: COULEURS.bleuFonce, marginBottom: 10, paddingHorizontal: 20 },
  selectBtn:          { marginHorizontal: 20, height: 54, borderWidth: 1.5, borderColor: COULEURS.grisClair, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, backgroundColor: COULEURS.blanc },
  selectTxt:          { fontSize: 15, color: COULEURS.texte },
  dropdown:           { marginHorizontal: 20, borderWidth: 1.5, borderColor: COULEURS.grisClair, borderRadius: 12, overflow: 'hidden', backgroundColor: COULEURS.blanc, marginTop: 4, elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  dropdownItem:       { paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: COULEURS.grisClair },
  dropdownItemActif:  { backgroundColor: COULEURS.principal },
  dropdownTxt:        { fontSize: 15, color: COULEURS.bleuFonce },
  textarea:           { marginHorizontal: 20, height: 160, borderWidth: 1.5, borderColor: COULEURS.grisClair, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 15, color: COULEURS.texte, backgroundColor: COULEURS.blanc },
  btnEnvoyer:         { marginHorizontal: 20, height: 54, backgroundColor: COULEURS.danger, borderRadius: 27, alignItems: 'center', justifyContent: 'center', marginTop: 32, shadowColor: COULEURS.danger, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 3 },
  btnEnvoyerTxt:      { fontSize: 16, fontWeight: '700', color: COULEURS.blanc },
});