import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COULEURS } from '../../theme/couleurs';

export default function EcranInscription({ navigation }) {
  const [nomComplet, setNomComplet] = useState('');
  const [email, setEmail]           = useState('');
  const [telephone, setTelephone]   = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [afficherMdp, setAfficherMdp] = useState(false);
  const [chargement, setChargement] = useState(false);

  const handleInscription = async () => {
    if (!nomComplet || !email || !telephone || !motDePasse) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }
    setChargement(true);
    // TODO: appel API inscription
    setTimeout(() => {
      setChargement(false);
      navigation.navigate('EcranVerificationEmail', { email });
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COULEURS.blanc} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >

          {/* Bouton retour */}
          <TouchableOpacity style={styles.boutonRetour} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={COULEURS.bleuFonce} />
          </TouchableOpacity>

          {/* Titre centré */}
          <Text style={styles.titre}>Créer un compte</Text>

          {/* ── Nom complet ── */}
          <Text style={styles.label}>Nom complet</Text>
          <View style={styles.inputWrap}>
            <Ionicons name="person-outline" size={20} color={COULEURS.gris} style={styles.inputIcon} />
            <TextInput
              style={styles.champ}
              placeholder="Votre nom"
              placeholderTextColor={COULEURS.gris}
              value={nomComplet}
              onChangeText={setNomComplet}
              autoCapitalize="words"
            />
          </View>

          {/* ── Email ── */}
          <Text style={styles.label}>Email</Text>
          <View style={styles.inputWrap}>
            <Ionicons name="mail-outline" size={20} color={COULEURS.gris} style={styles.inputIcon} />
            <TextInput
              style={styles.champ}
              placeholder="votre@email.com"
              placeholderTextColor={COULEURS.gris}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          {/* ── Téléphone ── */}
          <Text style={styles.label}>Téléphone</Text>
          <View style={styles.inputWrap}>
            <Ionicons name="call-outline" size={20} color={COULEURS.gris} style={styles.inputIcon} />
            <TextInput
              style={styles.champ}
              placeholder="+216  XX XXX XXX"
              placeholderTextColor={COULEURS.gris}
              value={telephone}
              onChangeText={setTelephone}
              keyboardType="phone-pad"
            />
          </View>

          {/* ── Mot de passe ── */}
          <Text style={styles.label}>Mot de passe</Text>
          <View style={styles.inputWrap}>
            <Ionicons name="lock-closed-outline" size={20} color={COULEURS.gris} style={styles.inputIcon} />
            <TextInput
              style={styles.champMdp}
              placeholder="••••••••"
              placeholderTextColor={COULEURS.gris}
              value={motDePasse}
              onChangeText={setMotDePasse}
              secureTextEntry={!afficherMdp}
              autoCapitalize="none"
            />
            <TouchableOpacity onPress={() => setAfficherMdp(!afficherMdp)} style={styles.oeilBtn}>
              <Ionicons 
                name={afficherMdp ? "eye-off-outline" : "eye-outline"} 
                size={22} 
                color={COULEURS.gris} 
              />
            </TouchableOpacity>
          </View>

          {/* Bouton Créer mon compte */}
          <TouchableOpacity
            style={[styles.btnPrincipal, chargement && { opacity: 0.7 }]}
            onPress={handleInscription}
            disabled={chargement}
          >
            <Text style={styles.btnPrincipalTxt}>
              {chargement ? 'Création...' : 'Créer mon compte'}
            </Text>
          </TouchableOpacity>

          {/* Déjà un compte ? Se connecter */}
          <View style={styles.piedPage}>
            <Text style={styles.piedPageTxt}>Déjà un compte ?{'  '}</Text>
            <TouchableOpacity onPress={() => navigation.navigate('EcranConnexion')}>
              <Text style={styles.lien}>Se connecter</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea:  { flex: 1, backgroundColor: COULEURS.fond },
  container: { flexGrow: 1, paddingHorizontal: 28, paddingBottom: 40 },

  boutonRetour: { marginTop: 18, marginBottom: 4, width: 40 },

  titre: {
    fontSize: 28,
    fontWeight: '800',
    color: COULEURS.bleuFonce,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 32,
  },

  label: { fontSize: 14, fontWeight: '700', color: COULEURS.bleuFonce, marginBottom: 8, marginTop: 4 },

  inputWrap: {
    flexDirection: 'row', alignItems: 'center',
    height: 56, borderWidth: 1.5, borderColor: COULEURS.grisClair,
    borderRadius: 12, backgroundColor: COULEURS.blanc,
    paddingHorizontal: 16, marginBottom: 20,
  },
  inputIcon: { marginRight: 12 },
  champ: { flex: 1, fontSize: 15, color: COULEURS.texte },
  champMdp: { flex: 1, fontSize: 15, color: COULEURS.texte },
  oeilBtn:  { padding: 6 },

  btnPrincipal: {
    height: 56,
    backgroundColor: COULEURS.principal,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    marginBottom: 36,
    shadowColor: COULEURS.principal, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 3
  },
  btnPrincipalTxt: { fontSize: 16, fontWeight: '700', color: COULEURS.blanc },

  piedPage:    { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  piedPageTxt: { fontSize: 15, color: COULEURS.texteSecondaire },
  lien:        { fontSize: 15, color: COULEURS.principal, fontWeight: '700' },
});