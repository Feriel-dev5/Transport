import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';

// ── Splash ────────────────────────────────────────────────
import EcranSplash from './src/ecrans/commun/EcranSplash';

// ── Authentification ──────────────────────────────────────
import EcranConnexion         from './src/ecrans/authentification/EcranConnexion';
import EcranInscription       from './src/ecrans/authentification/EcranInscription';
import EcranMotDePasseOublie  from './src/ecrans/authentification/EcranMotDePasseOublie';
import EcranNouveauMotDePasse from './src/ecrans/authentification/EcranNouveauMotDePasse';
import EcranVerificationEmail from './src/ecrans/authentification/EcranVerificationEmail';

// ── Passager ──────────────────────────────────────────────
import EcranReservation   from './src/ecrans/passager/EcranReservation';
import EcranDemandes      from './src/ecrans/passager/EcranDemandes';
import EcranDetailDemande   from './src/ecrans/passager/EcranDetailDemande';
import EcranNotifications from './src/ecrans/passager/EcranNotifications';
import EcranProfil        from './src/ecrans/passager/EcranProfil';

// ── Chauffeur ─────────────────────────────────────────────
import EcranMissions                  from './src/ecrans/chauffeur/EcranMissions';
import EcranDetailMissionChauffeur    from './src/ecrans/chauffeur/EcranDetailMissionChauffeur';
import EcranIncident                  from './src/ecrans/chauffeur/EcranIncident';
import EcranHistorique                from './src/ecrans/chauffeur/EcranHistorique';
import EcranNavigation                from './src/ecrans/chauffeur/EcranNavigation';
import EcranNotificationsChauffeur    from './src/ecrans/chauffeur/EcranNotificationsChauffeur';

const Stack = createNativeStackNavigator();

// ╔══════════════════════════════════════════════════╗
// ║  MODE_TEST = true  → menu de test               ║
// ║  MODE_TEST = false → vraie app (EcranSplash)    ║
// ╚══════════════════════════════════════════════════╝
const MODE_TEST = true;

// ── Menu de test ──────────────────────────────────────────
function MenuTest({ navigation }) {

  const Section = ({ titre, couleur, ecrans }) => (
    <View style={styles.section}>
      <Text style={[styles.sectionTitre, { color: couleur }]}>{titre}</Text>
      {ecrans.map(({ label, ecran }) => (
        <TouchableOpacity
          key={ecran}
          style={[styles.bouton, { borderColor: couleur }]}
          onPress={() => navigation.navigate(ecran)}
        >
          <Text style={[styles.boutonTxt, { color: couleur }]}>{label}</Text>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F6FA" />
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitre}>✈️ AirOps</Text>
          <Text style={styles.headerSousTitre}>Menu de test des interfaces</Text>
        </View>

        {/* Splash */}
        <Section
          titre="🚀 Splash"
          couleur="#6366F1"
          ecrans={[
            { label: 'Écran Splash', ecran: 'EcranSplash' },
          ]}
        />

        {/* Auth */}
        <Section
          titre="🔐 Authentification"
          couleur="#2D5BE3"
          ecrans={[
            { label: 'Connexion',            ecran: 'EcranConnexion' },
            { label: 'Inscription',          ecran: 'EcranInscription' },
            { label: 'Mot de passe oublié',  ecran: 'EcranMotDePasseOublie' },
            { label: 'Nouveau mot de passe', ecran: 'EcranNouveauMotDePasse' },
            { label: 'Vérification email',   ecran: 'EcranVerificationEmail' },
          ]}
        />

        {/* Passager */}
        <Section
          titre="👤 Passager"
          couleur="#0D9488"
          ecrans={[
            { label: 'Réservation',    ecran: 'EcranReservation' },
            { label: 'Mes demandes',   ecran: 'EcranDemandes' },
            { label: 'Détail demande', ecran: 'EcranDetailDemande' },
            { label: 'Notifications',  ecran: 'EcranNotifications' },
            { label: 'Mon profil',     ecran: 'EcranProfil' },
          ]}
        />

        {/* Chauffeur */}
        <Section
          titre="🚗 Chauffeur"
          couleur="#E65100"
          ecrans={[
            { label: 'Mes missions',         ecran: 'EcranMissions' },
            { label: 'Détail mission',       ecran: 'EcranDetailMissionChauffeur' },
            { label: 'Navigation GPS',       ecran: 'EcranNavigation' },
            { label: 'Signaler un incident', ecran: 'EcranIncident' },
            { label: 'Historique missions',  ecran: 'EcranHistorique' },
            { label: 'Notifications',        ecran: 'EcranNotificationsChauffeur' },
          ]}
        />

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea:        { flex: 1, backgroundColor: '#F5F6FA' },
  container:       { paddingHorizontal: 20, paddingBottom: 40 },
  header:          { alignItems: 'center', paddingVertical: 28 },
  headerTitre:     { fontSize: 32, fontWeight: '900', color: '#0D1B5E', marginBottom: 6 },
  headerSousTitre: { fontSize: 14, color: '#999999' },
  section:         { marginBottom: 24 },
  sectionTitre:    { fontSize: 16, fontWeight: '800', marginBottom: 10 },
  bouton: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF', borderRadius: 12,
    paddingHorizontal: 16, paddingVertical: 14,
    marginBottom: 8, borderWidth: 1.5, elevation: 1,
  },
  boutonTxt: { fontSize: 15, fontWeight: '600' },
  chevron:   { fontSize: 20, color: '#CCCCCC' },
});

// ── App principale ─────────────────────────────────────────
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={MODE_TEST ? 'MenuTest' : 'EcranSplash'}
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: '#FFFFFF' },
        }}
      >
        {/* Menu test */}
        {MODE_TEST && <Stack.Screen name="MenuTest" component={MenuTest} />}

        {/* Splash */}
        <Stack.Screen name="EcranSplash" component={EcranSplash} options={{ animation: 'none' }} />

        {/* Auth */}
        <Stack.Screen name="EcranConnexion"         component={EcranConnexion} />
        <Stack.Screen name="EcranInscription"       component={EcranInscription} />
        <Stack.Screen name="EcranMotDePasseOublie"  component={EcranMotDePasseOublie} />
        <Stack.Screen name="EcranNouveauMotDePasse" component={EcranNouveauMotDePasse} />
        <Stack.Screen name="EcranVerificationEmail" component={EcranVerificationEmail} />

        {/* Passager */}
        <Stack.Screen name="EcranReservation"   component={EcranReservation} />
        <Stack.Screen name="EcranDemandes"      component={EcranDemandes} />
        <Stack.Screen name="EcranDetailDemande" component={EcranDetailDemande} />
        <Stack.Screen name="EcranNotifications" component={EcranNotifications} />
        <Stack.Screen name="EcranProfil"        component={EcranProfil} />

        {/* Chauffeur */}
        <Stack.Screen name="EcranMissions"               component={EcranMissions} />
        <Stack.Screen name="EcranDetailMissionChauffeur" component={EcranDetailMissionChauffeur} />
        <Stack.Screen name="EcranNavigation"             component={EcranNavigation} />
        <Stack.Screen name="EcranIncident"               component={EcranIncident} />
        <Stack.Screen name="EcranHistorique"             component={EcranHistorique} />
        <Stack.Screen name="EcranNotificationsChauffeur" component={EcranNotificationsChauffeur} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}