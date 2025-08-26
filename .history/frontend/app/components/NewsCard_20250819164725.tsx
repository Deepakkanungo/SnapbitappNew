import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import type { NewsItem } from '../types/news';
import { Timestamp } from '@react-native-firebase/firestore';
import SafeFastImage from './SafeFastImage';
import Icon from 'react-native-vector-icons/Feather';

const { height } = Dimensions.get('window');
const CARD_HEIGHT = height * 0.9; // card fits screen height
const placeholderImage = 'https://via.placeholder.com/400x200.png?text=Jaano+News';

interface NewsCardProps {
  article: NewsItem;
  onPress?: () => void;
}

export const NewsCard: React.FC<NewsCardProps> = React.memo(
  ({ article, onPress = () => {} }) => {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.touchable}>
        <View style={styles.card}>
          {/* Image */}
          <SafeFastImage
            source={{ uri: article.image || placeholderImage }}
            style={styles.image}
            resizeMode="cover"
          />

          {/* Content */}
          <View style={styles.content}>
            <Text style={styles.title} numberOfLines={2}>
              {article.title}
            </Text>

            {article.content && (
              <Text style={styles.description} numberOfLines={4} ellipsizeMode="tail">
                {article.content}
              </Text>
            )}

            <Text style={styles.meta}>
              {article.author ? `${article.author} | ` : ''}
              {article.source} •{' '}
              {article.publishedAt
                ? (() => {
                    let date:Date;
                    if (article.publishedAt instanceof Timestamp) {
                      date = article.publishedAt.toDate();
                    } else if (article.publishedAt instanceof Date) {
                      date = article.publishedAt;
                    } else {
                      date = new Date(article.publishedAt as string);
                    }
                    return date.toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    });
                  })()
                : 'Unknown date'}
            </Text>
          </View>

          {/* Action Icons */}
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.actionButton}>
              <Icon name="thumbs-up" size={20} color="#555" />
              <Text style={styles.actionText}>Like</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Icon name="thumbs-down" size={20} color="#555" />
              <Text style={styles.actionText}>Dislike</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Icon name="message-circle" size={20} color="#555" />
              <Text style={styles.actionText}>Comment</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Icon name="share-2" size={20} color="#555" />
              <Text style={styles.actionText}>Share</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Icon name="more-vertical" size={20} color="#555" />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  }
);

const styles = StyleSheet.create({
  touchable: {
    flex: 1,
  },
  card: {
    height: CARD_HEIGHT,
    margin: 10,
    borderRadius: 10,
    backgroundColor: '#fff',
    overflow: 'hidden',
    elevation: 4,
    flexDirection: 'column',
  },
  image: {
   width: '100%',
  aspectRatio: 16 / 9,   // keeps consistent size across all cards
  borderTopLeftRadius: 10,
  borderTopRightRadius: 10,
  },
  content: {
    flex: 0.4, // 40% of card height
    padding: 10,
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  description: {
    fontSize: 18,
    color: '#333',
    lineHeight: 22,
  },
  meta: {
    fontSize: 12,
    color: 'gray',
    marginTop: 8,
  },
  actionRow: {
    flex: 0.15, // 15% of card height
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 0.5,
    borderTopColor: '#ccc',
    paddingVertical: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#555',
  },
});
