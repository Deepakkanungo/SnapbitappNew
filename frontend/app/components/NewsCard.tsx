// 1. Image: fade-in, placeholder, fallback
// 2. Content: title, description, meta
// 3. Bottom row: Like | Dislike | Comment | Share | More
// 4. Full-screen ready

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated as RNAnimated,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import type { NewsItem } from '../types/news';
import { formatPublishedAt } from '../utils/formatDate';
import { useNavigation } from "@react-navigation/native";
import type { RootStackParamList } from "../navigation/AppNavigator";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const IMAGE_HEIGHT = SCREEN_HEIGHT * 0.45;

interface NewsCardProps {
  article: NewsItem;
  onPress?: () => void;
  fullScreen?: boolean;
  fallbackImage?: { uri: string };
}

export const NewsCard: React.FC<NewsCardProps> = ({
  article,
  fullScreen = false,
  fallbackImage = {
    uri: 'https://drive.google.com/uc?export=view&id=1tljh9_UgH0e6y0ZmJYfdiUJN0WYJXy3T',
  },
}) => {
   const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const imageOpacity = useRef(new RNAnimated.Value(0)).current;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    imageOpacity.setValue(0);
    setLoading(true);
    setError(false);
  }, [article.image, imageOpacity]);

  const onLoad = () => {
    setLoading(false);
    RNAnimated.timing(imageOpacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const imageSource =
    article.image && !error ? { uri: article.image } : fallbackImage;

  return (
    <TouchableOpacity
      style={[styles.card, fullScreen && { height: SCREEN_HEIGHT }]}
      activeOpacity={0.9}
      onPress={() => navigation.navigate("NewsDetail", { article })}
    >
      {/* Image */}
      <View style={styles.imageWrapper}>
        {loading && (
          <View style={styles.placeholder}>
            <ActivityIndicator size="large" color="#888" />
          </View>
        )}
        <RNAnimated.Image
          source={imageSource}
          style={[styles.image, { opacity: imageOpacity }]}
          resizeMode="cover"
          onLoad={onLoad}
          onError={() => {
            setLoading(false);
            setError(true);
          }}
        />
        {/* Top Row: Logo + Voice + Bookmark */}
      <View style={styles.topRow}>
        {/* App Logo (can be an image or text) */}
        <Text style={styles.logoText}>Inpinch</Text>
        <View style={styles.topIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Icon name="volume-2" size={22} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Icon name="bookmark" size={22} color="#333" />
          </TouchableOpacity>
        </View>
      </View>
      </View>


      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {article.title}
        </Text>
        {article.content && (
          <Text
            style={styles.description}
            numberOfLines={8}
            ellipsizeMode="tail"
          >
            {article.content}
          </Text>
        )}
        <Text style={styles.meta}>
          {formatPublishedAt(article.publishedAt)} | {article.author || "Unknown"} | {article.source}
        </Text>
      </View>
      {/* Bottom Action Row */}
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
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    overflow: 'hidden',
    marginBottom: 12,
    flexDirection: 'column',
    flex: 1,
  },
  imageWrapper: {
    height: IMAGE_HEIGHT,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: "cover",
  },
  placeholder: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ddd',
  },
   topRow: {
   position: "absolute",
  bottom: 0, // 🔥 stick to bottom of image
  left: 0,
  right: 0,
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  paddingHorizontal: 12,
  paddingVertical: 8,
    
  },
  logoText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
    borderRadius: 6,
    marginRight: 6,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginTop: 4,
  },
  topIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap:16,
    borderRadius: 6,
    backgroundColor: "#f2f2f2",
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginTop: 4,
  },
  iconButton: {
    marginLeft: 0,
  },
  content: {
    flex: 0.4,
    padding: 12,
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 6,
    paddingTop: 12,
  },
  description: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
    justifyContent: 'space-between',
    paddingTop: 6,
  },
  meta: {
    fontSize: 12,
    color: 'gray',
  
  },
  actionRow: {
    flex: 0.10,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    marginTop: 'auto',
    
   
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
  border: {
    borderTopWidth: 0.5,
    borderTopColor: '#ccc',
    paddingVertical: 8,
  },
});
