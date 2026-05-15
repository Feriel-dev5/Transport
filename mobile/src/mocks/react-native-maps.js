// Mock complet de react-native-maps pour le web
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const MapView = React.forwardRef(({ style, children }, ref) => (
  <View style={[styles.container, style]}>
    <Text style={styles.txt}>🗺️ Carte disponible sur mobile</Text>
    {children}
  </View>
));

const Marker    = () => null;
const Polyline  = () => null;
const Callout   = () => null;
const Circle    = () => null;
const Polygon   = () => null;
const PROVIDER_GOOGLE  = 'google';
const PROVIDER_DEFAULT = null;

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#E8EFF8',
    alignItems: 'center', justifyContent: 'center',
  },
  txt: { fontSize: 16, color: '#555555' },
});

export default MapView;
export {
  Marker, Polyline, Callout, Circle, Polygon,
  PROVIDER_GOOGLE, PROVIDER_DEFAULT,
};