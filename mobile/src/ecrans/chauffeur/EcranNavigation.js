import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, TextInput,
  SafeAreaView, StatusBar, Linking, Alert, Platform, ScrollView, ActivityIndicator,
  useWindowDimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { BarreNavChauffeur } from './EcranMissions';
import { COULEURS } from '../../theme/couleurs';

// Dynamic import for react-native-maps
let MapView, Marker, Polyline, PROVIDER_GOOGLE;
if (Platform.OS !== 'web') {
  const Maps = require('react-native-maps');
  MapView = Maps.default;
  Marker = Maps.Marker;
  Polyline = Maps.Polyline;
  PROVIDER_GOOGLE = Maps.PROVIDER_GOOGLE;
}

const MISSIONS_RECUP = [
  { id: '#MSN-627F', trajet: 'TUN → La Marsa', depart: 'Aéroport Tunis-Carthage (TUN)', arrivee: 'The Residence Tunis (La Marsa)', lat: 36.8837, lng: 10.3344 },
  { id: '#MSN-C8F8', trajet: 'DJE → Hôtel',    depart: 'Aéroport Djerba-Zarzis (DJE)',  arrivee: 'Hôtel Hasdrubal Thalassa',       lat: 33.8075, lng: 10.9875 },
];

export default function EcranNavigation({ navigation, route }) {
  const { width } = useWindowDimensions();
  const isWide = width > 900;
  const isWeb = Platform.OS === 'web';

  const missionParam = route?.params?.mission;
  
  const [depart, setDepart]           = useState(missionParam?.depart || '');
  const [arrivee, setArrivee]         = useState(missionParam?.arrivee || 'Aéroport Tunis-Carthage');
  const [latArrivee, setLatArrivee]   = useState(missionParam?.latArrivee || 36.8510);
  const [lngArrivee, setLngArrivee]   = useState(missionParam?.lngArrivee || 10.2272);

  const [positionActuelle, setPositionActuelle] = useState({ latitude: 36.8190, longitude: 10.1658 });
  const [gpsStatus, setGpsStatus]               = useState('searching');
  const [chargementMap, setChargementMap]       = useState(true);
  const [routeReady, setRouteReady]             = useState(!!missionParam);
  const [distance, setDistance]                 = useState('8,4 km');
  const [duree, setDuree]                       = useState('15 min');
  
  const mapRef = useRef(null);
  const watchId = useRef(null);

  useEffect(() => {
    demanderPermission();
    return () => { if (watchId.current) watchId.current.remove(); };
  }, []);

  const demanderPermission = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setGpsStatus('error');
        setChargementMap(false);
        return;
      }
      let location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      updatePosition(location.coords);
      setGpsStatus('ok');
      setChargementMap(false);

      watchId.current = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, distanceInterval: 10 },
        (loc) => updatePosition(loc.coords)
      );
    } catch {
      setGpsStatus('error');
      setChargementMap(false);
    }
  };

  const updatePosition = (coords) => {
    const pos = { latitude: coords.latitude, longitude: coords.longitude };
    setPositionActuelle(pos);
    if (routeReady) calculerDistanceDuree(pos);
  };

  const calculerDistanceDuree = (dep) => {
    const R = 6371;
    const dLat = (latArrivee - dep.latitude) * Math.PI / 180;
    const dLon = (lngArrivee - dep.longitude) * Math.PI / 180;
    const a = Math.sin(dLat/2)**2 + Math.cos(dep.latitude*Math.PI/180)*Math.cos(latArrivee*Math.PI/180)*Math.sin(dLon/2)**2;
    const dist = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    setDistance(`${dist.toFixed(1)} km`);
    setDuree(`${Math.round(dist * 2)} min`);
  };

  const calculerTrajetReel = async (destAddr) => {
    try {
      setChargementMap(true);
      // 1. Geocodage (Photon OSM)
      const geoRes = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(destAddr)}&limit=1`);
      const geoData = await geoRes.json();
      
      if (!geoData.features || geoData.features.length === 0) {
        throw new Error('Destination non trouvée');
      }

      const [lon, lat] = geoData.features[0].geometry.coordinates;
      setLatArrivee(lat);
      setLngArrivee(lon);

      // 2. Calcul d'itinéraire (OSRM)
      const routeRes = await fetch(`http://router.project-osrm.org/route/v1/driving/${positionActuelle.longitude},${positionActuelle.latitude};${lon},${lat}?overview=false`);
      const routeData = await routeRes.json();

      if (routeData.code === 'Ok' && routeData.routes.length > 0) {
        const { distance: d, duration: t } = routeData.routes[0];
        setDistance(`${(d / 1000).toFixed(1)} km`);
        setDuree(`${Math.round(t / 60)} min`);
        setRouteReady(true);
      } else {
        // Fallback simulation si OSRM échoue
        calculerDistanceDuree({ latitude: positionActuelle.latitude, longitude: positionActuelle.longitude });
        setRouteReady(true);
      }
    } catch (error) {
      console.log('Erreur calcul réel:', error);
      Alert.alert('Erreur', 'Impossible de calculer l\'itinéraire réel. Utilisation de la simulation.');
      setRouteReady(true);
    } finally {
      setChargementMap(false);
    }
  };

  const handleCalculer = () => {
    if (!arrivee.trim()) {
      Alert.alert('Erreur', 'Veuillez saisir une destination.');
      return;
    }
    calculerTrajetReel(arrivee);
  };

  const selectionnerMission = (m) => {
    setDepart(m.depart);
    setArrivee(m.arrivee);
    // On laisse calculerTrajetReel trouver les coordonnées ou on utilise celles de la mission
    if (m.lat && m.lng) {
      setLatArrivee(m.lat);
      setLngArrivee(m.lng);
      calculerTrajetReel(m.arrivee);
    } else {
      calculerTrajetReel(m.arrivee);
    }
  };

  const ouvrirGoogleMaps = () => {
    const url = Platform.select({
      ios: `maps://app?saddr=${positionActuelle.latitude},${positionActuelle.longitude}&daddr=${latArrivee},${lngArrivee}&dirflg=d`,
      android: `google.navigation:q=${latArrivee},${lngArrivee}`,
      default: `https://www.google.com/maps/dir/?api=1&origin=${positionActuelle.latitude},${positionActuelle.longitude}&destination=${latArrivee},${lngArrivee}`,
    });
    Linking.openURL(url).catch(() => Alert.alert('Erreur', 'Impossible d\'ouvrir Google Maps.'));
  };

  const renderMap = () => {
    if (isWeb) {
      const query = routeReady 
        ? `saddr=${encodeURIComponent(depart || 'Tunis')}&daddr=${encodeURIComponent(arrivee)}` 
        : `q=${encodeURIComponent(positionActuelle.latitude + ',' + positionActuelle.longitude)}`;
      const embedUrl = `https://maps.google.com/maps?${query}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
      return (
        <View style={styles.webMapContainer}>
          <iframe title="Navigation" src={embedUrl} width="100%" height="100%" style={{ border: 0 }} allowFullScreen />
        </View>
      );
    }

    if (chargementMap && !routeReady) {
      return (
        <View style={styles.loadingContainer}><ActivityIndicator size="large" color={COULEURS.principal} /></View>
      );
    }

    return (
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: positionActuelle.latitude, longitude: positionActuelle.longitude,
          latitudeDelta: 0.05, longitudeDelta: 0.05,
        }}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        {routeReady && (
          <>
            <Marker coordinate={{ latitude: latArrivee, longitude: lngArrivee }}>
              <View style={styles.markerDest}><Ionicons name="location" size={32} color={COULEURS.danger} /></View>
            </Marker>
            <Polyline coordinates={[positionActuelle, { latitude: latArrivee, longitude: lngArrivee }]} strokeColor={COULEURS.principal} strokeWidth={5} />
          </>
        )}
      </MapView>
    );
  };

  const renderContent = () => (
    <>
      <View style={styles.plannerCard}>
        <View style={styles.inputRow}>
          <View style={styles.dotStart} />
          <TextInput style={styles.input} placeholder="Ma position" value={depart || 'Ma position actuelle'} editable={false} placeholderTextColor={COULEURS.gris} />
        </View>
        <View style={styles.inputLine} />
        <View style={styles.inputRow}>
          <View style={styles.dotEnd} />
          <TextInput style={styles.input} placeholder="Destination..." value={arrivee} onChangeText={setArrivee} placeholderTextColor={COULEURS.gris} />
        </View>
        <TouchableOpacity style={styles.btnGo} onPress={handleCalculer}>
          <Text style={styles.btnGoTxt}>Calculer le trajet</Text>
          <Ionicons name="navigate" size={18} color={COULEURS.blanc} />
        </TouchableOpacity>
      </View>

      {routeReady && (
        <View style={styles.infoRow}>
          <View style={styles.infoItem}><Text style={styles.infoVal}>{distance}</Text><Text style={styles.infoLbl}>Distance</Text></View>
          <View style={styles.infoDivider} />
          <View style={styles.infoItem}><Text style={styles.infoVal}>{duree}</Text><Text style={styles.infoLbl}>Durée</Text></View>
        </View>
      )}

      {routeReady && (
        <View style={styles.stepsCard}>
          <Text style={styles.sectionTitle}>Étapes du trajet</Text>
          <View style={styles.stepItem}>
            <View style={[styles.stepDot, { backgroundColor: COULEURS.principal }]}><Text style={styles.stepDotTxt}>D</Text></View>
            <Text style={styles.stepTxt}>Départ : {depart || 'Ma position'}</Text>
          </View>
          <View style={styles.stepLine} />
          <View style={styles.stepItem}>
            <View style={[styles.stepDot, { backgroundColor: COULEURS.bleuFonce }]}><Text style={styles.stepDotTxt}>1</Text></View>
            <Text style={styles.stepTxt}>Prendre la route principale vers le nord</Text>
          </View>
          <View style={styles.stepLine} />
          <View style={styles.stepItem}>
            <View style={[styles.stepDot, { backgroundColor: COULEURS.danger }]}><Text style={styles.stepDotTxt}>A</Text></View>
            <Text style={styles.stepTxt}>Arrivée : {arrivee}</Text>
          </View>
        </View>
      )}

      <View style={styles.missionsSection}>
        <Text style={styles.sectionTitle}>MISSIONS ACTIVES</Text>
        {MISSIONS_RECUP.map(m => (
          <TouchableOpacity key={m.id} style={styles.missionShortcut} onPress={() => selectionnerMission(m)}>
            <View style={styles.msIcon}><Ionicons name="car-outline" size={20} color={COULEURS.principal} /></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.msId}>{m.id}</Text>
              <Text style={styles.msTrajet} numberOfLines={1}>{m.trajet}</Text>
            </View>
            <View style={styles.msBadge}><Text style={styles.msBadgeTxt}>Itinéraire</Text></View>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COULEURS.blanc} />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={24} color={COULEURS.bleuFonce} /></TouchableOpacity>
        <Text style={styles.headerTitle}>Navigation</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={[styles.mainLayout, isWide && styles.mainLayoutWide]}>
        {isWide ? (
          <>
            <View style={styles.sidebar}>
              <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 15 }}>
                {renderContent()}
              </ScrollView>
            </View>
            <View style={styles.mapContainerWide}>{renderMap()}</View>
          </>
        ) : (
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 15, paddingBottom: 100 }}>
            {renderContent()}
            <View style={styles.mapWrapMobile}>
              {renderMap()}
              {routeReady && !isWeb && (
                <TouchableOpacity style={styles.floatBtn} onPress={ouvrirGoogleMaps}>
                  <Ionicons name="open-outline" size={20} color={COULEURS.principal} /><Text style={styles.floatBtnTxt}>Lancer Maps</Text>
                </TouchableOpacity>
              )}
            </View>
          </ScrollView>
        )}
      </View>

      <BarreNavChauffeur navigation={navigation} actif="Navigation" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COULEURS.fond },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 15, backgroundColor: COULEURS.blanc, borderBottomWidth: 1, borderBottomColor: COULEURS.grisClair },
  headerTitle: { fontSize: 18, fontWeight: '800', color: COULEURS.bleuFonce },

  mainLayout: { flex: 1 },
  mainLayoutWide: { flexDirection: 'row' },
  sidebar: { width: 360, backgroundColor: COULEURS.blanc, borderRightWidth: 1, borderRightColor: COULEURS.grisClair },
  mapContainerWide: { flex: 1, backgroundColor: COULEURS.grisClair },
  
  mapWrapMobile: { height: 350, borderRadius: 16, overflow: 'hidden', backgroundColor: COULEURS.grisClair, marginTop: 15, position: 'relative' },
  map: { flex: 1 },
  webMapContainer: { flex: 1 },
  
  plannerCard: { backgroundColor: COULEURS.blanc, borderRadius: 16, padding: 16, marginBottom: 15, elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  dotStart: { width: 10, height: 10, borderRadius: 5, backgroundColor: COULEURS.principal },
  dotEnd: { width: 10, height: 10, borderRadius: 5, backgroundColor: COULEURS.danger },
  inputLine: { width: 2, height: 18, backgroundColor: COULEURS.grisClair, marginLeft: 4, marginVertical: 2 },
  input: { flex: 1, height: 40, fontSize: 15, color: COULEURS.texte },
  btnGo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: COULEURS.principal, borderRadius: 12, height: 50, marginTop: 15 },
  btnGoTxt: { color: COULEURS.blanc, fontWeight: '700', fontSize: 15 },

  infoRow: { flexDirection: 'row', backgroundColor: COULEURS.blanc, borderRadius: 16, padding: 18, marginBottom: 15, justifyContent: 'space-around', alignItems: 'center', elevation: 2 },
  infoItem: { alignItems: 'center' },
  infoVal: { fontSize: 18, fontWeight: '800', color: COULEURS.bleuFonce },
  infoLbl: { fontSize: 11, color: COULEURS.texteSecondaire, marginTop: 2, textTransform: 'uppercase' },
  infoDivider: { width: 1, height: 25, backgroundColor: COULEURS.grisClair },

  stepsCard: { backgroundColor: COULEURS.blanc, borderRadius: 16, padding: 16, marginBottom: 15 },
  sectionTitle: { fontSize: 13, fontWeight: '800', color: COULEURS.bleuFonce, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 },
  stepItem: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stepDot: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  stepDotTxt: { color: COULEURS.blanc, fontSize: 11, fontWeight: '800' },
  stepTxt: { fontSize: 13, color: COULEURS.texte, fontWeight: '500' },
  stepLine: { width: 1, height: 15, backgroundColor: COULEURS.grisClair, marginLeft: 11.5, marginVertical: 4 },

  missionsSection: { marginTop: 10 },
  missionShortcut: { flexDirection: 'row', alignItems: 'center', backgroundColor: COULEURS.blanc, borderRadius: 14, padding: 12, marginBottom: 8, gap: 12, borderWidth: 1, borderColor: COULEURS.grisClair },
  msIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: '#eff6ff', alignItems: 'center', justifyContent: 'center' },
  msId: { fontSize: 11, fontWeight: '800', color: COULEURS.principal },
  msTrajet: { fontSize: 13, fontWeight: '600', color: COULEURS.bleuFonce },
  msBadge: { backgroundColor: '#eff6ff', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  msBadgeTxt: { fontSize: 11, fontWeight: '700', color: COULEURS.principal },

  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  floatBtn: { position: 'absolute', top: 12, right: 12, flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: COULEURS.blanc, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8, elevation: 5 },
  floatBtnTxt: { fontSize: 12, fontWeight: '700', color: COULEURS.principal },
  markerDest: { alignItems: 'center', justifyContent: 'center' },
});


