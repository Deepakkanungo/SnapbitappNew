import React from 'react';
import { Dimensions, StyleSheet } from 'react-native';
import Animated, { SharedValue } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import type { NewsItem } from '../types/news.ts';

import { RootStackParamList } from '../navigation/index.tsx';
import { NewsCard } from './NewsCard.tsx';
import { useCardAnimation } from '../hooks/useCardAnimation.ts';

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
    height: height,
  },
});
