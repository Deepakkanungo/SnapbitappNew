import React, { useState } from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import FastImage, { Source, ResizeMode, ImageStyle as FastImageStyle } from 'react-native-fast-image';
import LottieView, { AnimationObject } from 'lottie-react-native';
import fallbackAnim from '../assets/images/Itp68Z3E1p.json';

interface SafeFastImageProps {
  source: Source | { uri: string };
  style?: StyleProp<FastImageStyle>;
  resizeMode?: ResizeMode;
  placeholder?: string | AnimationObject; // Lottie animation while loading
  fallback?: string | AnimationObject; // Lottie animation for fallback/error
}

const SafeFastImage: React.FC<SafeFastImageProps> = ({
  source,
  style,
  resizeMode = FastImage.resizeMode.cover,
  placeholder,
  fallback,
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

  // Fallback if invalid URL or error
  if (!isValidUri || error) {
    return (
      <View style={[style, styles.fallback]}>
        <LottieView
          source={fallback || fallbackAnim}
          autoPlay
          loop
          resizeMode="cover" // ensures it fills container
          style={StyleSheet.absoluteFill}
        />
      </View>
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
    <View style={style as ViewStyle}>
      {loading && (
        <View style={[StyleSheet.absoluteFill, styles.placeholder]}>
          <LottieView
            source={placeholder || fallbackAnim}
            autoPlay
            loop
            resizeMode="cover" // auto-scale to container
            style={StyleSheet.absoluteFill}
          />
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
    overflow: 'hidden',
  },
  placeholder: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    overflow: 'hidden',
  },
});

export default SafeFastImage;
