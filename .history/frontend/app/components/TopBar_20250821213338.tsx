import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface TopBarProps {
  language: 'en' | 'hi' | 'od';
  onToggleLanguage: () => void;
  animatedStyle?: any;
}

const TopBar: React.FC<TopBarProps> = ({ language, onToggleLanguage, animatedStyle }) => {
  const insets = useSafeAreaInsets();

  const langLabel: Record<'en' | 'hi' | 'od', string> = {
    en: 'English',
    hi: 'हिंदी',
    od: 'ଓଡ଼ିଆ',
  };

  return (
    <Animated.View style={[styles.container, { paddingTop: insets.top }, animatedStyle]}>
      <View style={styles.logoRow}>
        <Text style={styles.logo}>
          <Text style={styles.snap}>Inpinch</Text>
        </Text>
        <Text style={styles.dot}>.</Text>
      </View>
      <TouchableOpacity onPress={onToggleLanguage}>
        <Text style={styles.langText}>{langLabel[language]}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default TopBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',

    position: 'absolute',
    top: 0,
    width: '100%',
    zIndex: 100,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    position: 'relative', // important for absolute dot
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  snap: {
    color: '#000',
  },
  dot: {
    color: '#FF3B30',
    fontSize: 26,
    position: 'absolute',
    right: -12,
  },
  langText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
});
