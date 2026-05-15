import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COULEURS } from '../../theme/couleurs';

export default function EcranMotDePasseOublie({ navigation }) {
  const [email, setEmail]           = useState('');
  const [chargement, setChargement] = useState(false);

  const handleEnvoyer = () => {
    if (!email) {
      Alert.alert('Erreur', 'Veuillez entrer votre adresse email.');
      return;
    }
    setChargement(true);
    // TODO: appel API reset password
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
        <View style={styles.container}>

          {/* Bouton retour */}
          <TouchableOpacity style={styles.boutonRetour} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={COULEURS.bleuFonce} />
          </TouchableOpacity>

          {/* Titre */}
          <Text style={styles.titre}>Mot de passe oublié</Text>

          {/* Description */}
          <Text style={styles.description}>
            Pas de souci, cela arrive à tout le monde.{'\n'}
            Entrez votre adresse email pour recevoir{'\n'}
            les instructions de réinitialisation.
          </Text>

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

          {/* Bouton Envoyer les instructions */}
          <TouchableOpacity
            style={[styles.btnPrincipal, chargement && { opacity: 0.7 }]}
            onPress={handleEnvoyer}
            disabled={chargement}
          >
            <Text style={styles.btnPrincipalTxt}>
              {chargement ? 'Envoi...' : 'Envoyer les instructions'}
            </Text>
          </TouchableOpacity>

          {/* ── Séparateur + Retour à la connexion ── */}
          <View style={styles.separateurRow}>
            <View style={styles.ligne} />
          </View>

          <TouchableOpacity
            style={styles.retourWrap}
            onPress={() => navigation.navigate('EcranConnexion')}
          >
            <Text style={styles.retourTxt}>Retour à la connexion</Text>
          </TouchableOpacity>

        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea:  { flex: 1, backgroundColor: COULEURS.fond },
  container: { flex: 1, paddingHorizontal: 28, paddingBottom: 32 },

  boutonRetour: { marginTop: 18, marginBottom: 8, width: 40 },

  titre: {
    fontSize: 28,
    fontWeight: '800',
    color: COULEURS.bleuFonce,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 16,
  },

  description: {
    fontSize: 15,
    color: COULEURS.texteSecondaire,
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 40,
  },

  label: { fontSize: 14, fontWeight: '700', color: COULEURS.bleuFonce, marginBottom: 8 },

  inputWrap: {
    flexDirection: 'row', alignItems: 'center',
    height: 56, borderWidth: 1.5, borderColor: COULEURS.grisClair,
    borderRadius: 12, backgroundColor: COULEURS.blanc,
    paddingHorizontal: 16, marginBottom: 28,
  },
  inputIcon: { marginRight: 12 },
  champ: { flex: 1, fontSize: 15, color: COULEURS.texte },

  btnPrincipal: {
    height: 56,
    backgroundColor: COULEURS.principal,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    shadowColor: COULEURS.principal, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 3
  },
  btnPrincipalTxt: { fontSize: 16, fontWeight: '700', color: COULEURS.blanc },

  separateurRow: { marginBottom: 20 },
  ligne:         { height: 1, backgroundColor: COULEURS.grisClair },

  retourWrap: { alignItems: 'center' },
  retourTxt:  { fontSize: 15, color: COULEURS.principal, fontWeight: '600' },
});