import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { COULEURS } from '../theme/couleurs';

export default function Chargeur({ couleur = COULEURS.principal }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={couleur} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COULEURS.fond },
});