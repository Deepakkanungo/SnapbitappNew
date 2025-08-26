import { Platform, StatusBar } from 'react-native';
import {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

export const useHideOnScroll = () => {
  const scrollY = useSharedValue(0);
  const lastScrollY = useSharedValue(0);
  const topBarTranslateY = useSharedValue(0);

  const topBarHeight =
    60 + (Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 44);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      const currentY = event.contentOffset.y;
      scrollY.value = currentY;

      if (currentY > lastScrollY.value && currentY > topBarHeight) {
        // Hide TopBar
        topBarTranslateY.value = withTiming(-topBarHeight, { duration: 200 });
      } else if (currentY < lastScrollY.value) {
        // Show TopBar
        topBarTranslateY.value = withTiming(0, { duration: 200 });
      }

      lastScrollY.value = currentY;
    },
  });

  const topBarStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: topBarTranslateY.value }],
  }));

  return {
    scrollY,
    scrollHandler,
    topBarStyle,
    topBarHeight,
  };
};
