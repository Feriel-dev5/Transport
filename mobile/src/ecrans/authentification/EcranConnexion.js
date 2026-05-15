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

export default function EcranConnexion({ navigation }) {
  const [email, setEmail]             = useState('');
  const [motDePasse, setMotDePasse]   = useState('');
  const [afficherMdp, setAfficherMdp] = useState(false);
  const [chargement, setChargement]   = useState(false);

  const handleConnexion = () => {
    if (!email || !motDePasse) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }
    setChargement(true);
    // TODO: appel API connexion
    setTimeout(() => {
      setChargement(false);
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

          {/* Titre + sous-titre */}
          <View style={styles.header}>
            <Text style={styles.titre}>Connexion</Text>
            <Text style={styles.sousTitre}>Bienvenue chez AirOps</Text>
          </View>

          {/* Email */}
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

          {/* Mot de passe */}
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

          {/* Mot de passe oublié ? */}
          <TouchableOpacity
            style={styles.mdpOublieWrap}
            onPress={() => navigation.navigate('EcranMotDePasseOublie')}
          >
            <Text style={styles.mdpOublieTxt}>Mot de passe oublié ?</Text>
          </TouchableOpacity>

          {/* Bouton Se connecter */}
          <TouchableOpacity
            style={[styles.btnPrincipal, chargement && { opacity: 0.7 }]}
            onPress={handleConnexion}
            disabled={chargement}
          >
            <Text style={styles.btnPrincipalTxt}>
              {chargement ? 'Connexion...' : 'Se connecter'}
            </Text>
          </TouchableOpacity>

          {/* ou continuer avec */}
          <View style={styles.separateurRow}>
            <View style={styles.ligne} />
            <Text style={styles.separateurTxt}>ou continuer avec</Text>
            <View style={styles.ligne} />
          </View>

          {/* Bouton Google */}
          <TouchableOpacity style={styles.btnGoogle}>
            <Ionicons name="logo-google" size={20} color="#4285F4" style={{ marginRight: 10 }} />
            <Text style={styles.btnGoogleTxt}>Google</Text>
          </TouchableOpacity>

          {/* Pas encore de compte ? */}
          <View style={styles.piedPage}>
            <Text style={styles.piedPageTxt}>Pas encore de compte ?  </Text>
            <TouchableOpacity onPress={() => navigation.navigate('EcranInscription')}>
              <Text style={styles.lien}>S'inscrire</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea:  { flex: 1, backgroundColor: COULEURS.fond },
  container: { flexGrow: 1, paddingHorizontal: 28, paddingBottom: 40, paddingTop: 40 },

  header: { marginBottom: 40 },
  titre: {
    fontSize: 28, fontWeight: '800', color: COULEURS.bleuFonce,
    textAlign: 'center', marginBottom: 8,
  },
  sousTitre: {
    fontSize: 15, color: COULEURS.texteSecondaire,
    textAlign: 'center',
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

  mdpOublieWrap: { alignItems: 'flex-end', marginBottom: 32 },
  mdpOublieTxt:  { fontSize: 14, color: COULEURS.principal, fontWeight: '600' },

  btnPrincipal: {
    height: 56, backgroundColor: COULEURS.principal,
    borderRadius: 28, alignItems: 'center',
    justifyContent: 'center', marginBottom: 28,
    shadowColor: COULEURS.principal, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 3
  },
  btnPrincipalTxt: { fontSize: 16, fontWeight: '700', color: COULEURS.blanc },

  separateurRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  ligne:         { flex: 1, height: 1, backgroundColor: COULEURS.grisClair },
  separateurTxt: { marginHorizontal: 12, fontSize: 13, color: COULEURS.gris },

  btnGoogle: {
    height: 56, borderWidth: 1.5, borderColor: COULEURS.grisClair,
    borderRadius: 28, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: COULEURS.blanc, marginBottom: 36,
  },
  btnGoogleTxt: { fontSize: 16, fontWeight: '600', color: COULEURS.bleuFonce },

  piedPage:    { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  piedPageTxt: { fontSize: 15, color: COULEURS.texteSecondaire },
  lien:        { fontSize: 15, color: COULEURS.principal, fontWeight: '700' },
});