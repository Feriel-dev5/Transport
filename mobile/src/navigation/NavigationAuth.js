import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import EcranConnexion        from '../ecrans/authentification/EcranConnexion';
import EcranInscription      from '../ecrans/authentification/EcranInscription';
import EcranMotDePasseOublie from '../ecrans/authentification/EcranMotDePasseOublie';
import EcranNouveauMotDePasse from '../ecrans/authentification/EcranNouveauMotDePasse';
import EcranVerificationEmail from '../ecrans/authentification/EcranVerificationEmail';

const Stack = createNativeStackNavigator();

export default function NavigationAuth() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="EcranConnexion"         component={EcranConnexion} />
      <Stack.Screen name="EcranInscription"       component={EcranInscription} />
      <Stack.Screen name="EcranMotDePasseOublie"  component={EcranMotDePasseOublie} />
      <Stack.Screen name="EcranNouveauMotDePasse" component={EcranNouveauMotDePasse} />
      <Stack.Screen name="EcranVerificationEmail" component={EcranVerificationEmail} />
    </Stack.Navigator>
  );
}