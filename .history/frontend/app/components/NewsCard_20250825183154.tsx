// app/components/NewsCard.tsx
import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated as RNAnimated,
  ActivityIndicator,
} from "react-native";
import Icon from "react-native-vector-icons/Feather";
import type { NewsItem } from "../types/news";
import { formatPublishedAt } from "../utils/formatDate";
import { useNavigation } from "@react-navigation/native";
import type { RootStackParamList } from "../navigation/AppNavigator";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");
const IMAGE_HEIGHT = SCREEN_HEIGHT * 0.45;

interface NewsCardProps {
  article: NewsItem;
  fullScreen?: boolean;
  fallbackImage?: { uri: string };
}

export const NewsCard: React.FC<NewsCardProps> = ({
  article,
  fullScreen = false,
  fallbackImage = {
    uri: "https://drive.google.com/uc?export=view&id=1tljh9_UgH0e6y0ZmJYfdiUJN0WYJXy3T",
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

        {/* Overlay Row (logo + icons) */}
        <View style={styles.topRow}>
          <Text style={styles.logoText}>Inpinch</Text>
          <View style={styles.topIcons}>
            <TouchableOpacity style={styles.iconButton}>
              <Icon name="volume-2" size={20} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Icon name="bookmark" size={20} color="#000" />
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
          <Text style={styles.description} numberOfLines={8} ellipsizeMode="tail">
            {article.content}
          </Text>
        )}
        <Text style={styles.meta}>
          {formatPublishedAt(article.publishedAt)} |{" "}
          {article.author || "Unknown"} | {article.source}
        </Text>
      </View>

      {/* Bottom Action Row */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="thumbs-up" size={18} color="#555" />
          <Text style={styles.actionText}>Like</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="thumbs-down" size={18} color="#555" />
          <Text style={styles.actionText}>Dislike</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="message-circle" size={18} color="#555" />
          <Text style={styles.actionText}>Comment</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="share-2" size={18} color="#555" />
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="more-vertical" size={18} color="#555" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    overflow: "hidden",
    marginBottom: 12,
    flexDirection: "column",
    flex: 1,
  },
  imageWrapper: {
    height: IMAGE_HEIGHT,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  placeholder: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ddd",
  },
  topRow: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "rgba(255,255,255,0.7)", // ✅ overlay for readability
  },
  logoText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111",
  },
  topIcons: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconButton: {
    marginLeft: 12,
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 6,
  },
  description: {
    fontSize: 15,
    color: "#333",
    lineHeight: 22,
    marginBottom: 6,
  },
  meta: {
    fontSize: 12,
    color: "gray",
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingVertical: 8,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionText: {
    marginLeft: 4,
    fontSize: 12,
    color: "#555",
  },
});
