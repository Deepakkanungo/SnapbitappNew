import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet,Platform,StatusBar,Animated} from 'react-native';


interface TopBarProps {
  language: 'en' | 'hi' | 'od';
  onToggleLanguage: () => void;
  animatedStyle?: any;
}

const TopBar: React.FC<TopBarProps> = ({ language, onToggleLanguage,animatedStyle }) => {
  // 🗣️ Map language codes to labels
  const langLabel: Record<'en' | 'hi' | 'od', string> = {
    en: 'English',
    hi: 'हिंदी',
    od: 'ଓଡ଼ିଆ',
  };
  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <View style={styles.logoRow}>
  <Text style={styles.logo}>
    <Text style={styles.snap}>Snap</Text>
    <Text style={styles.bit}>bit</Text>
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
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 32 : 44,

    position: 'absolute',
    top: 0,
    width: '100%',
    zIndex: 100,
 
    
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    flexDirection: 'row',
  },
  snap: {
    color: '#000', // bold black
  },
  bit: {
    color: 'gray', // soft gray
  },
  dot: {
    color: '#FF3B30', // red dot
    fontSize: 26,
    position: 'absolute',

    right: -12,
  },
  langText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  logoRow: {
  flexDirection: 'row',
  alignItems: 'flex-start',
},
});
