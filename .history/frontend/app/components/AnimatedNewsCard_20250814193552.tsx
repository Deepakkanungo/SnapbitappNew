import React from 'react';
import { Dimensions, StyleSheet } from 'react-native';
import Animated, { SharedValue } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { NewsCard } from './NewsCard';
import { useCardAnimation } from '../hooks/useCardAnimation';
import type { NewsItem } from '../types/news';
import { RootStackParamList } from '../navigation/AppNavigator';

const { height } = Dimensions.get('window');

interface AnimatedNewsCardProps {
  item: NewsItem;
  index: number;
  scrollY: SharedValue<number>;
}

export const AnimatedNewsCard: React.FC<AnimatedNewsCardProps> = ({ item, index, scrollY }) => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const animatedStyle = useCardAnimation(index, scrollY);

  return (
    <Animated.View style={[styles.cardContainer, animatedStyle]}>
      <NewsCard
        article={item}
        onPress={() => navigation.navigate('NewsDetail', { article: item })}
        fullScreen
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    height: height, // full screen for snapping
    flex:1,
  },
});
