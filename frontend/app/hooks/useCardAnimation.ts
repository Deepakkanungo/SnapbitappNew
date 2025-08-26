import { useAnimatedStyle, interpolate, SharedValue } from 'react-native-reanimated';
import { Dimensions } from 'react-native';

const { height } = Dimensions.get('window');

export const useCardAnimation = (
  index: number,
  scrollY: SharedValue<number>
) => {
  return useAnimatedStyle(() => {
    const position = index * height;
    const distanceFromCenter = scrollY.value - position;

    const rotateX = interpolate(
      distanceFromCenter,
      [-height, 0, height],
      [15, 0, -15],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );

    const scale = interpolate(
      Math.abs(distanceFromCenter),
      [0, height / 2],
      [1, 0.9],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );

    const opacity = interpolate(
      Math.abs(distanceFromCenter),
      [0, height / 2],
      [1, 0.6],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );

    return {
      transform: [{ perspective: 1000 }, { rotateX: `${rotateX}deg` }, { scale }],
      opacity,
    };
  });
};
