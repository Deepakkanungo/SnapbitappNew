import React, { useEffect, useRef } from 'react';
import {
  StyleSheet,
  Animated,
  StatusBar,
  SafeAreaView,
} from 'react-native';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let isMounted = true;

    // Hide status bar during splash
    StatusBar.setHidden(true, 'fade');

    Animated.sequence([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.delay(1500),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start(() => {
      if (isMounted) {
        console.log('✅ Splash finished');
        onFinish();
      }
    });

    return () => {
      isMounted = false;
      StatusBar.setHidden(false, 'fade'); // restore status bar
    };
  }, [onFinish, opacity]);

  return (
    <SafeAreaView style={styles.container}>
      <Animated.Text style={[styles.logoText, { opacity }]}>
        Snapbit
      </Animated.Text>
      <Animated.Text style={[styles.tagline, { opacity }]}>
        News in 60. Culture in Color.
      </Animated.Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    color: '#000',
    fontSize: 48,
    fontWeight: '700',
    fontFamily: 'Poppins-Bold', // Ensure Poppins-Bold.ttf is linked
  },
  tagline: {
    color: '#131313',
    fontSize: 18,
    marginTop: 10,
    fontWeight: '500',
    fontFamily: 'Poppins-Bold',
  },
});
