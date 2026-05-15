import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COULEURS } from '../theme/couleurs';

export default function BoutonPrincipal({ titre, onPress, couleur = COULEURS.principal, disabled = false, style = {} }) {
  return (
    <TouchableOpacity
      style={[styles.btn, { backgroundColor: couleur }, disabled && styles.desactive, style]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.txt}>{titre}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn:      { height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 16, shadowColor: COULEURS.principal, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 3 },
  desactive:{ opacity: 0.6, backgroundColor: COULEURS.gris },
  txt:      { fontSize: 16, fontWeight: '700', color: COULEURS.blanc },
});