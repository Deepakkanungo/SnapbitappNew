import React, { useState } from 'react';
import { View, Image, ImageProps, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather'; // vector icon fallback

const SafeFastImage: React.FC<ImageProps> = ({ source, style, resizeMode }) => {
  const [error, setError] = useState(false);

  const isValidUri =
    source &&
    typeof source === 'object' &&
    'uri' in source &&
    typeof source.uri === 'string' &&
    source.uri.trim() !== '' &&
    source.uri.startsWith('http');

  if (!isValidUri || error) {
    return (
      <View style={[style, styles.fallback]}>
        <Icon name="image" size={40} color="#ccc" />
      </View>
    );
  }

  return (
    <Image
      style={style}
      source={source}
      resizeMode={resizeMode || 'cover'}
      onError={() => setError(true)}
    />
  );
};

const styles = StyleSheet.create({
  fallback: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eee',
  },
});

export default SafeFastImage;
