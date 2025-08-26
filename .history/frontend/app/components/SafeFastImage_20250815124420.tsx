import React, { useState } from 'react';
import { View, StyleSheet, StyleProp,Image } from 'react-native';
import FastImage, { Source, ResizeMode, ImageStyle as FastImageStyle } from 'react-native-fast-image';
import Icon from 'react-native-vector-icons/Feather';
import LottieView from 'lottie-react-native';
interface SafeFastImageProps {
  source: Source | { uri: string };
  fallback?: number; // local require
  style?: StyleProp<FastImageStyle>;
  resizeMode?: ResizeMode;
  placeholder?: object;
}

const SafeFastImage: React.FC<SafeFastImageProps> = ({
  source,
  fallback,
  style,
  resizeMode = FastImage.resizeMode.cover,
}) => {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  const isValidUri =
    source &&
    typeof source === 'object' &&
    'uri' in source &&
    typeof source.uri === 'string' &&
    source.uri.trim() !== '' &&
    source.uri.startsWith('http');

  // fallback if invalid URL or error
  if (!isValidUri || error) {
    return (
      <FastImage
        style={StyleSheet.flatten([style, styles.fallback])}
        source={fallback || require('../assets/images/fallback.png')}
        resizeMode={resizeMode}
      />
    );
  }

  const fastSource: Source =
    'uri' in source
      ? {
          uri: source.uri,
          priority: FastImage.priority.normal,
          cache: FastImage.cacheControl.immutable,
        }
      : source;

  return (
    <View style={style}>
      {loading && (
        <View style={[StyleSheet.absoluteFill, styles.placeholder]}>
          <Icon name="image" size={40} color="#ccc" />
        </View>
      )}
      <FastImage
        style={style}
        source={fastSource}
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
  fallback: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eee',
  },
  placeholder: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
});

export default SafeFastImage;
