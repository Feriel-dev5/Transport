import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COULEURS } from '../theme/couleurs';

export default function Entete({ titre, navigation, afficherRetour = true }) {
  return (
    <View style={styles.entete}>
      {afficherRetour ? (
        <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.boutonRetour}>
          <Ionicons name="arrow-back" size={24} color={COULEURS.bleuFonce} />
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholder} />
      )}
      <Text style={styles.titre}>{titre}</Text>
      <View style={styles.placeholder} />
    </View>
  );
}

const styles = StyleSheet.create({
  entete:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: COULEURS.blanc },
  boutonRetour: { width: 40, height: 40, justifyContent: 'center', alignItems: 'flex-start' },
  titre:        { fontSize: 18, fontWeight: '800', color: COULEURS.bleuFonce, textAlign: 'center', flex: 1 },
  placeholder:  { width: 40 },
});