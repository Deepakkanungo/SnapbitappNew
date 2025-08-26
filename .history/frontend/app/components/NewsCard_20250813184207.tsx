// app/components/NewsCard.tsx
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import type { NewsItem } from '../types/news';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

const { height } = Dimensions.get('window');
const placeholderImage = 'https://via.placeholder.com/400x200.png?text=Snapbit+News';

interface NewsCardProps {
  article: NewsItem;
  fullScreen?: boolean;
}

// ✅ Navigation type
type NewsCardNavigationProp = NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;

export const NewsCard: React.FC<NewsCardProps> = React.memo(({ article, onPress, fullScreen = false }) => {
  const navigation = useNavigation<NewsCardNavigationProp>();

  const cardWrapper = [styles.card, fullScreen && styles.fullScreenCard];
  const imageStyle = [styles.image, fullScreen && styles.fullScreenImage];
  const titleStyle = [styles.title, fullScreen && styles.fullScreenTitle];

  const handlePress = () => {
    navigation.navigate('NewsDetail', { article });
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.9} style={styles.touchable}>
      <View style={cardWrapper}>
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: article.image || placeholderImage }}
            style={imageStyle}
            resizeMode="cover"
            onError={(e) => console.log('Image Load Error:', e.nativeEvent.error)}
          />
        </View>

        <Text style={titleStyle}>{article.title}</Text>

        {article.content && (
          <Text style={styles.description} numberOfLines={6} ellipsizeMode="tail">
            {article.content}
          </Text>
        )}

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
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  touchable: { flex: 1 },
  card: {
    margin: 10,
    borderRadius: 10,
    backgroundColor: '#fff',
    overflow: 'hidden',
    elevation: 4,
    flex: 1,
    justifyContent: 'space-between',
  },
  fullScreenCard: { flex: 1, margin: 0, borderRadius: 0, elevation: 0, shadowOpacity: 0 },
  imageWrapper: { height: '35%', backgroundColor: '#ddd' },
  image: { width: '100%', height: 276, resizeMode: 'cover' },
  fullScreenImage: { height: height * 0.5 },
  title: { fontSize: 24, fontWeight: 'bold', padding: 10 },
  fullScreenTitle: { fontSize: 20 },
  description: { fontSize: 16, color: '#333', lineHeight: 24, padding: 10 },
  meta: { fontSize: 12, color: 'gray', paddingHorizontal: 10, paddingBottom: 10 },
});
