import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  Animated,
  Easing,
  Dimensions,
} from 'react-native';
import FastImage, {
  Source,
  ResizeMode,
  ImageStyle as FastImageStyle,
} from 'react-native-fast-image';

interface SafeFastImageProps {
  source: Source | { uri: string };
  style?: StyleProp<FastImageStyle>;
  resizeMode?: ResizeMode;
  fallbackColor?: string; // background color when loading or on error
  highlightColor?: string; // shimmer highlight color
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const SafeFastImage: React.FC<SafeFastImageProps> = ({
  source,
  style,
  resizeMode = FastImage.resizeMode.cover,
  fallbackColor = '#e0e0e0',
  highlightColor = 'rgba(255,255,255,0.3)',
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

  const shimmerAnim = useRef(new Animated.Value(-SCREEN_WIDTH)).current;

 useEffect(() => {
  if (loading) {
    Animated.loop(
      Animated.timing(shimmerAnim, {
        toValue: SCREEN_WIDTH,
        duration: 1600,
        easing: Easing.inOut(Easing.linear),
        useNativeDriver: true,
      })
    ).start();
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [loading]);


  if (!isValidUri || error) {
    return (
      <View
        style={[style, styles.fallback, { backgroundColor: fallbackColor }]}
      />
    );
  }

  return (
    <View style={style as ViewStyle}>
      {loading && (
        <View
          style={[
            StyleSheet.absoluteFill,
            styles.placeholder,
            { backgroundColor: fallbackColor },
          ]}
        >
          {/* Main shimmer bar */}
          <Animated.View
            style={[
              {
                position: 'absolute',
                top: -SCREEN_HEIGHT * 0.5,
                left: 0,
                width: SCREEN_WIDTH / 2,
                height: SCREEN_HEIGHT * 2,
                borderRadius: 100,
                backgroundColor: highlightColor,
                transform: [{ translateX: shimmerAnim }, { rotate: '25deg' }],
              },
            ]}
          />
          {/* Secondary softer bar for gradient effect */}
          <Animated.View
            style={[
              {
                position: 'absolute',
                top: -SCREEN_HEIGHT * 0.5,
                left: 0,
                width: SCREEN_WIDTH / 3,
                height: SCREEN_HEIGHT * 2,
                borderRadius: 100,
                backgroundColor: highlightColor.replace(/0\.3\)/, '0.15)'), // softer opacity
                transform: [
                  {
                    translateX: Animated.add(
                      shimmerAnim,
                      new Animated.Value(50),
                    ),
                  },
                  { rotate: '25deg' },
                ],
              },
            ]}
          />
        </View>
      )}
      <FastImage
        style={style}
        source={source as Source}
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
    overflow: 'hidden',
  },
  placeholder: {
    overflow: 'hidden',
  },
});

export default SafeFastImage;
