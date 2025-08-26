import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import type { NewsItem } from '../types/news.ts';

const { height } = Dimensions.get('window');
const placeholderImage = 'https://via.placeholder.com/400x200.png?text=Snapbit+News';


interface NewsCardProps {
  article: NewsItem;
  onPress?: () => void;
  fullScreen?: boolean;
  
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, onPress, fullScreen = false }) => {
  const cardWrapper = [
    styles.card,
    fullScreen && {
      flex: 1,
      margin: 0,
      borderRadius: 0,
      elevation: 0,
      shadowOpacity: 0,
    },
  ];

  const imageStyle = [
    styles.image,
    fullScreen && { height: height * 0.5 },
  ];

  const titleStyle = [
    styles.title,
    fullScreen && { fontSize: 20 },
  ];


  return (
    <View style={cardWrapper}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={{ flex: 1 }}>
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
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: 10,
    borderRadius: 10,
    backgroundColor: '#fff',
    overflow: 'hidden',
    elevation: 4,
    flex: 1,
    justifyContent: 'space-between',
  },
  imageWrapper: {
    height: '35%',
    backgroundColor: '#ddd',
  },
  image: {
    width: '100%',
    height: 276,
    resizeMode: 'cover',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    padding: 10,
  },
  meta: {
    fontSize: 12,
    color: 'gray',
    paddingHorizontal: 10,
    paddingBottom: 10,
    padding:10,
  },
   description: {
    fontSize: 20,
    color: '#333',
    lineHeight: 30,
    padding:10,
    
  },
  containerStyle:{
    flex: 1,
    padding: 10,
    margin: 10,
    backgroundColor: '#fff',
  }

  
});
