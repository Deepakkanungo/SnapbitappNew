import React, { useState } from 'react';
import { View, StyleSheet, StyleProp, Dimensions } from 'react-native';
import FastImage, { Source, ResizeMode, ImageStyle as FastImageStyle } from '@d11/react-native-fast-image';
import Icon from 'react-native-vector-icons/Feather';

interface SafeFastImageProps {
  source: Source | { uri: string };
  fallback?: Source | { uri: string }; // optional remote fallback
  style?: StyleProp<FastImageStyle>;
  resizeMode?: ResizeMode;
  width?: number;
  height?: number;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const SafeFastImage: React.FC<SafeFastImageProps> = ({
  source,
  fallback,
  style,
  resizeMode = FastImage.resizeMode.cover,
  width = SCREEN_WIDTH, // default width
  height = 220, // default height
}) => {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check if the source URI is valid
  const isValidUri =
    source &&
    typeof source === 'object' &&
    'uri' in source &&
    typeof source.uri === 'string' &&
    source.uri.trim() !== '' &&
    (source.uri.startsWith('http://') || source.uri.startsWith('https://'));

  // Final fallback: prop > remote URL
  const finalFallback =
    fallback ||
    { uri: 'https://via.placeholder.com/400x200.png?text=No+Image' };

  const finalSource = !isValidUri || error
    ? finalFallback
    : 'uri' in source
      ? {
          uri: source.uri,
           headers: { 'User-Agent': 'Mozilla/5.0' },
          priority: FastImage.priority.normal,
          cache: FastImage.cacheControl.immutable,
        }
      : source;

  return (
    <View style={[{ width, height }, style]}>
      {loading && (
        <View style={[StyleSheet.absoluteFill, styles.placeholder]}>
          <Icon name="image" size={40} color="#ccc" />
        </View>
      )}
      <FastImage
        style={[StyleSheet.absoluteFill, styles.image]}
        source={finalSource}
        resizeMode={resizeMode}
        onLoadEnd={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  placeholder: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});

export default SafeFastImage;
