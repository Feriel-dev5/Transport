import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COULEURS } from '../../theme/couleurs';

export default function EcranVerificationEmail({ navigation, route }) {
  const email = route?.params?.email || 'votre@email.com';

  const handleRenvoyer = () => {
    Alert.alert('Email envoyé', 'Un nouvel email a été envoyé.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COULEURS.blanc} />
      <View style={styles.container}>

        {/* Bouton retour */}
        <TouchableOpacity style={styles.boutonRetour} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COULEURS.bleuFonce} />
        </TouchableOpacity>

        {/* Icone enveloppe */}
        <View style={styles.iconeWrap}>
          <View style={styles.iconeFond}>
            <Ionicons name="mail-open-outline" size={60} color={COULEURS.principal} />
            <View style={styles.badgeCheck}>
              <Ionicons name="checkmark" size={16} color={COULEURS.blanc} />
            </View>
          </View>
        </View>

        {/* Titre */}
        <Text style={styles.titre}>Vérifiez votre email</Text>

        {/* Description */}
        <Text style={styles.description}>
          Nous venons de vous envoyer un lien{'\n'}
          de réinitialisation à l'adresse
        </Text>
        <Text style={styles.emailTxt}>{email}</Text>

        {/* Carte info */}
        <View style={styles.carte}>
          <View style={styles.carteEntete}>
            <Ionicons name="information-circle-outline" size={24} color={COULEURS.principal} />
            <Text style={styles.carteTitre}>{"Vous n'avez pas reçu l'email ?"}</Text>
          </View>
          <Text style={styles.carteDesc}>
            {"Vérifiez vos spams ou renvoyez l'email."}
          </Text>
          <TouchableOpacity onPress={handleRenvoyer}>
            <Text style={styles.renvoyerTxt}>{"Renvoyer l'email"}</Text>
          </TouchableOpacity>
        </View>

        {/* ou + retour connexion */}
        <View style={styles.separateurRow}>
          <View style={styles.ligne} />
          <Text style={styles.ouTxt}>ou</Text>
          <View style={styles.ligne} />
        </View>

        <TouchableOpacity onPress={() => navigation.navigate('EcranConnexion')}>
          <Text style={styles.retourTxt}>Retourner à la connexion</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea:  { flex: 1, backgroundColor: COULEURS.fond },
  container: { flex: 1, paddingHorizontal: 28, alignItems: 'center' },

  boutonRetour: { alignSelf: 'flex-start', marginTop: 18, marginBottom: 28, width: 40 },

  iconeWrap: { marginBottom: 32, marginTop: 20 },
  iconeFond: {
    width: 120, height: 120, borderRadius: 60,
    backgroundColor: '#EEF2FF',
    alignItems: 'center', justifyContent: 'center',
    position: 'relative',
  },
  badgeCheck: {
    position: 'absolute', bottom: 10, right: 10,
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: COULEURS.principal,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 3, borderColor: COULEURS.blanc,
  },

  titre: {
    fontSize: 26, fontWeight: '800', color: COULEURS.bleuFonce,
    textAlign: 'center', marginBottom: 14,
  },
  description: {
    fontSize: 15, color: COULEURS.texteSecondaire,
    textAlign: 'center', lineHeight: 22, marginBottom: 4,
  },
  emailTxt: {
    fontSize: 15, fontWeight: '800', color: COULEURS.bleuFonce,
    marginBottom: 40,
  },

  carte: {
    width: '100%',
    backgroundColor: COULEURS.blanc,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: COULEURS.grisClair,
    shadowColor: COULEURS.bleuFonce, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2
  },
  carteEntete: {
    flexDirection: 'row', alignItems: 'center',
    gap: 8, marginBottom: 12,
  },
  carteTitre: { fontSize: 15, fontWeight: '700', color: COULEURS.bleuFonce, flexShrink: 1 },
  carteDesc:  { fontSize: 14, color: COULEURS.texteSecondaire, textAlign: 'center', marginBottom: 16 },
  renvoyerTxt:{ fontSize: 15, color: COULEURS.principal, fontWeight: '700' },

  separateurRow: {
    flexDirection: 'row', alignItems: 'center',
    width: '100%', marginBottom: 20,
  },
  ligne: { flex: 1, height: 1, backgroundColor: COULEURS.grisClair },
  ouTxt: { marginHorizontal: 14, fontSize: 14, color: COULEURS.gris },

  retourTxt: { fontSize: 15, color: COULEURS.principal, fontWeight: '600' },
});