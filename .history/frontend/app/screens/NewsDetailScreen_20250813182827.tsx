// app/screens/NewsDetailScreen.tsx
import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import type { NewsItem } from '../types/news';

type NewsDetailRouteProp = RouteProp<RootStackParamList, 'NewsDetail'>;

interface Props {
  route: NewsDetailRouteProp;
}

const { height } = Dimensions.get('window');
const placeholderImage = 'https://via.placeholder.com/400x200.png?text=Snapbit+News';

export default function NewsDetailScreen({ route }: Props) {
  const { article } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: article.image || placeholderImage }}
        style={styles.image}
        resizeMode="cover"
      />
      <Text style={styles.title}>{article.title}</Text>
      {article.content && <Text style={styles.content}>{article.content}</Text>}
      <Text style={styles.meta}>
        {article.author ? `${article.author} | ` : ''}
        {article.source} •{' '}
        {article.publishedAt
          ? new Date(article.publishedAt).toLocaleString('en-IN', {
              dateStyle: 'medium',
              timeStyle: 'short',
            })
          : 'Unknown date'}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: height * 0.4 },
  title: { fontSize: 24, fontWeight: 'bold', padding: 10 },
  content: { fontSize: 16, padding: 10, lineHeight: 24 },
  meta: { fontSize: 12, color: 'gray', paddingHorizontal: 10, paddingBottom: 10 },
});
