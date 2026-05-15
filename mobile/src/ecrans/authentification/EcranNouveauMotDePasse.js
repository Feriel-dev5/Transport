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

export default function EcranNouveauMotDePasse({ navigation }) {
  const [nouveauMdp, setNouveauMdp]       = useState('');
  const [confirmerMdp, setConfirmerMdp]   = useState('');
  const [afficherNouv, setAfficherNouv]   = useState(false);
  const [afficherConf, setAfficherConf]   = useState(false);
  const [chargement, setChargement]       = useState(false);

  const handleReinitialiser = () => {
    if (!nouveauMdp || !confirmerMdp) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }
    if (nouveauMdp !== confirmerMdp) {
      Alert.alert('Erreur', 'Les mots de passe ne correspondent pas.');
      return;
    }
    if (nouveauMdp.length < 8) {
      Alert.alert('Erreur', 'Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }
    setChargement(true);
    // TODO: appel API reset password
    setTimeout(() => {
      setChargement(false);
      Alert.alert(
        'Succès',
        'Votre mot de passe a été réinitialisé.',
        [{ text: 'Se connecter', onPress: () => navigation.navigate('EcranConnexion') }]
      );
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
          <Text style={styles.titre}>Nouveau mot de passe</Text>
          <Text style={styles.description}>
            Choisissez un nouveau mot de passe{'\n'}sécurisé pour votre compte.
          </Text>

          {/* ── Nouveau mot de passe ── */}
          <Text style={styles.label}>Nouveau mot de passe</Text>
          <View style={styles.inputWrap}>
            <Ionicons name="lock-closed-outline" size={20} color={COULEURS.gris} style={styles.inputIcon} />
            <TextInput
              style={styles.champMdp}
              placeholder="••••••••••••"
              placeholderTextColor={COULEURS.gris}
              value={nouveauMdp}
              onChangeText={setNouveauMdp}
              secureTextEntry={!afficherNouv}
              autoCapitalize="none"
            />
            <TouchableOpacity onPress={() => setAfficherNouv(!afficherNouv)} style={styles.oeilBtn}>
              <Ionicons 
                name={afficherNouv ? "eye-off-outline" : "eye-outline"} 
                size={22} 
                color={COULEURS.gris} 
              />
            </TouchableOpacity>
          </View>

          {/* ── Confirmer le mot de passe ── */}
          <Text style={styles.label}>Confirmer le mot de passe</Text>
          <View style={styles.inputWrap}>
            <Ionicons name="lock-closed-outline" size={20} color={COULEURS.gris} style={styles.inputIcon} />
            <TextInput
              style={styles.champMdp}
              placeholder="••••••••••••"
              placeholderTextColor={COULEURS.gris}
              value={confirmerMdp}
              onChangeText={setConfirmerMdp}
              secureTextEntry={!afficherConf}
              autoCapitalize="none"
            />
            <TouchableOpacity onPress={() => setAfficherConf(!afficherConf)} style={styles.oeilBtn}>
              <Ionicons 
                name={afficherConf ? "eye-off-outline" : "eye-outline"} 
                size={22} 
                color={COULEURS.gris} 
              />
            </TouchableOpacity>
          </View>

          {/* Bouton Réinitialiser */}
          <TouchableOpacity
            style={[styles.btnPrincipal, chargement && { opacity: 0.7 }]}
            onPress={handleReinitialiser}
            disabled={chargement}
          >
            <Text style={styles.btnPrincipalTxt}>
              {chargement ? 'Réinitialisation...' : 'Réinitialiser le mot de passe'}
            </Text>
          </TouchableOpacity>

          {/* ── ou ── */}
          <View style={styles.separateurRow}>
            <View style={styles.ligne} />
            <Text style={styles.ouTxt}>ou</Text>
            <View style={styles.ligne} />
          </View>

          {/* Retourner à la connexion */}
          <TouchableOpacity
            style={styles.retourWrap}
            onPress={() => navigation.navigate('EcranConnexion')}
          >
            <Text style={styles.retourTxt}>Retourner à la connexion</Text>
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
    fontSize: 28, fontWeight: '800', color: COULEURS.bleuFonce,
    textAlign: 'center', marginTop: 20, marginBottom: 12,
  },
  description: {
    fontSize: 15, color: COULEURS.texteSecondaire,
    textAlign: 'center', lineHeight: 23, marginBottom: 36,
  },

  label: { fontSize: 14, fontWeight: '700', color: COULEURS.bleuFonce, marginBottom: 8, marginTop: 4 },

  inputWrap: {
    flexDirection: 'row', alignItems: 'center',
    height: 56, borderWidth: 1.5, borderColor: COULEURS.grisClair,
    borderRadius: 12, backgroundColor: COULEURS.blanc,
    paddingHorizontal: 16, marginBottom: 24,
  },
  inputIcon: { marginRight: 12 },
  champMdp: { flex: 1, fontSize: 15, color: COULEURS.texte },
  oeilBtn:  { padding: 6 },

  btnPrincipal: {
    height: 56,
    backgroundColor: COULEURS.principal,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    marginBottom: 28,
    shadowColor: COULEURS.principal, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 3
  },
  btnPrincipalTxt: { fontSize: 16, fontWeight: '700', color: COULEURS.blanc },

  separateurRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  ligne:         { flex: 1, height: 1, backgroundColor: COULEURS.grisClair },
  ouTxt:         { marginHorizontal: 14, fontSize: 14, color: COULEURS.gris },

  retourWrap: { alignItems: 'center' },
  retourTxt:  { fontSize: 15, color: COULEURS.principal, fontWeight: '600' },
});