import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COULEURS } from '../theme/couleurs';

const STATUT_STYLES = {
  'En cours':   { fond: 'rgba(22, 163, 74, 0.1)', texte: '#16A34A' },
  'Confirmée':  { fond: 'rgba(22, 163, 74, 0.1)', texte: '#16A34A' },
  'Terminée':   { fond: 'rgba(107, 114, 128, 0.1)', texte: '#6B7280' },
  'Annulée':    { fond: 'rgba(220, 38, 38, 0.1)', texte: '#DC2626' },
  'En attente': { fond: 'rgba(245, 158, 11, 0.1)', texte: '#D97706' },
};

export default function BadgeStatut({ statut }) {
  const style = STATUT_STYLES[statut] || { fond: COULEURS.grisClair, texte: COULEURS.texteSecondaire };
  return (
    <View style={[styles.badge, { backgroundColor: style.fond }]}>
      <Text style={[styles.txt, { color: style.texte }]}>{statut}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  txt:   { fontSize: 12, fontWeight: '700' },
});