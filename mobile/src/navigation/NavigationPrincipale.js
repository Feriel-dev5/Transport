import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// ── Passager ──────────────────────────────────────────
import EcranReservation    from '../ecrans/passager/EcranReservation';
import EcranDemandes       from '../ecrans/passager/EcranDemandes';
import EcranDetailDemande  from '../ecrans/passager/EcranDetailDemande';
import EcranNotifications  from '../ecrans/passager/EcranNotifications';
import EcranProfil         from '../ecrans/passager/EcranProfil';

// ── Chauffeur ─────────────────────────────────────────
import EcranMissions                from '../ecrans/chauffeur/EcranMissions';
import EcranDetailMissionChauffeur  from '../ecrans/chauffeur/EcranDetailMissionChauffeur';
import EcranIncident                from '../ecrans/chauffeur/EcranIncident';
import EcranHistorique              from '../ecrans/chauffeur/EcranHistorique';

const Stack = createNativeStackNavigator();

export default function NavigationPrincipale() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      {/* ── Passager ── */}
      <Stack.Screen name="EcranReservation"   component={EcranReservation} />
      <Stack.Screen name="EcranDemandes"      component={EcranDemandes} />
      <Stack.Screen name="EcranDetailDemande" component={EcranDetailDemande} />
      <Stack.Screen name="EcranNotifications" component={EcranNotifications} />
      <Stack.Screen name="EcranProfil"        component={EcranProfil} />

      {/* ── Chauffeur ── */}
      <Stack.Screen name="EcranMissions"               component={EcranMissions} />
      <Stack.Screen name="EcranDetailMissionChauffeur" component={EcranDetailMissionChauffeur} />
      <Stack.Screen name="EcranIncident"               component={EcranIncident} />
      <Stack.Screen name="EcranHistorique"             component={EcranHistorique} />
    </Stack.Navigator>
  );
}