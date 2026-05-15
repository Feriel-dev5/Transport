import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COULEURS } from '../theme/couleurs';

export default function ChampTexte({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
  editable = true,
}) {
  const [afficher, setAfficher] = useState(false);
  const estMdp = secureTextEntry;

  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={styles.champWrap}>
        <TextInput
          style={styles.champ}
          placeholder={placeholder}
          placeholderTextColor={COULEURS.gris}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={estMdp && !afficher}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          editable={editable}
        />
        {estMdp && (
          <TouchableOpacity onPress={() => setAfficher(!afficher)} style={styles.oeilBtn}>
            <Ionicons 
              name={afficher ? "eye-off-outline" : "eye-outline"} 
              size={22} 
              color={COULEURS.texteSecondaire} 
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:  { marginBottom: 20 },
  label:      { fontSize: 14, fontWeight: '600', color: COULEURS.bleuFonce, marginBottom: 8 },
  champWrap:  {
    flexDirection: 'row', alignItems: 'center',
    height: 54, borderWidth: 1.5, borderColor: COULEURS.grisClair,
    borderRadius: 12, backgroundColor: COULEURS.fond, paddingHorizontal: 16,
  },
  champ:      { flex: 1, fontSize: 15, color: COULEURS.texte },
  oeilBtn:    { padding: 6 },
});