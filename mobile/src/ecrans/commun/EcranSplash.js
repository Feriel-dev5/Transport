import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  StatusBar,
  Dimensions,
  ImageBackground,
  Image,
  Platform,
} from 'react-native';

const { height } = Dimensions.get('window');

export default function EcranSplash({ navigation }) {
  const logoOpacity     = useRef(new Animated.Value(0)).current;
  const logoScale       = useRef(new Animated.Value(0.7)).current;
  const textOpacity     = useRef(new Animated.Value(0)).current;
  const textTranslateY  = useRef(new Animated.Value(20)).current;
  const subtitleOpacity = useRef(new Animated.Value(0)).current;
  const dotsOpacity     = useRef(new Animated.Value(0)).current;

  // useNativeDriver: false => compatible web ET mobile
  const animConfig = { useNativeDriver: false };

  useEffect(() => {
    Animated.sequence([
      // 1. Logo
      Animated.parallel([
        Animated.timing(logoOpacity,  { toValue: 1, duration: 800, ...animConfig }),
        Animated.timing(logoScale,    { toValue: 1, duration: 700, ...animConfig }),
      ]),
      // 2. Nom AirOps
      Animated.parallel([
        Animated.timing(textOpacity,     { toValue: 1, duration: 500, ...animConfig }),
        Animated.timing(textTranslateY,  { toValue: 0, duration: 500, ...animConfig }),
      ]),
      // 3. Tagline + dots
      Animated.parallel([
        Animated.timing(subtitleOpacity, { toValue: 1, duration: 400, ...animConfig }),
        Animated.timing(dotsOpacity,     { toValue: 1, duration: 400, ...animConfig }),
      ]),
    ]).start();

    const timer = setTimeout(() => {
      navigation?.replace('EcranConnexion');
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <ImageBackground
      source={require('../../../assets/splash_bg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Overlay */}
      <View style={styles.overlay} />

      <View style={styles.content}>

        {/* Logo */}
        <Animated.Image
          source={require('../../../assets/logo_airops.png')}
          style={[
            styles.logoImage,
            { opacity: logoOpacity, transform: [{ scale: logoScale }] },
          ]}
          resizeMode="contain"
          blendMode="screen"
        />

        {/* AirOps */}
        <Animated.Text
          style={[
            styles.appName,
            { opacity: textOpacity, transform: [{ translateY: textTranslateY }] },
          ]}
        >
          AirOps
        </Animated.Text>

        {/* Tagline */}
        <Animated.Text style={[styles.tagline, { opacity: subtitleOpacity }]}>
          Gestion intelligente{'\n'}du transport au sol
        </Animated.Text>

        {/* Bullet points */}
        <Animated.View style={[styles.dotsRow, { opacity: dotsOpacity }]}>
          <View style={styles.dot} />
          <Text style={styles.dotText}>Sécurisé</Text>
          <View style={styles.dot} />
          <Text style={styles.dotText}>Rapide</Text>
          <View style={styles.dot} />
          <Text style={styles.dotText}>Professionnel</Text>
        </Animated.View>

      </View>

      <View style={styles.homeIndicator} />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, width: '100%', height: '100%' },

  overlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(5, 18, 60, 0.40)',
  },

  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingBottom: 60,
  },

  logoImage: {
    width: 160,
    height: 160,
    marginBottom: 20,
  },

  appName: {
    fontSize: 52,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 2,
    marginBottom: 14,
    // textShadow format correct pour react-native-web
    textShadow: '0px 2px 12px rgba(0, 100, 255, 0.6)',
  },

  tagline: {
    fontSize: 18,
    fontWeight: '600',
    color: '#D0E8FF',
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: 24,
  },

  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 5, height: 5, borderRadius: 3,
    backgroundColor: '#4DB8FF',
  },
  dotText: {
    fontSize: 13,
    color: '#A8D4F5',
    fontWeight: '500',
  },

  homeIndicator: {
    alignSelf: 'center',
    width: 134, height: 5,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 3,
    marginBottom: 10,
  },
});