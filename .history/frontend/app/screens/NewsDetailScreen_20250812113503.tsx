import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import {useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/stack';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/index.tsx'; // Ensure correct path

type NewsDetailParams = {
  NewsDetail: {
    article: {
      id: number;
      title: string;
      author: string;
      source: string;
      publishedAt: string;
      image: string;
    };
  };
};

export default function NewsDetailScreen() {
  const route = useRoute<RouteProp<NewsDetailParams, 'NewsDetail'>>();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const { article } = route.params;

  return (
    <View style={styles.container}>
      {/* Close Button */}
      <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
        <Text style={styles.closeText}>X</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image source={{ uri: article.image }} style={styles.image} />
        <Text style={styles.title}>{article.title}</Text>
        <Text style={styles.meta}>
          {article.author} | {article.source} • {article. publishedAt}
        </Text>
        <Text style={styles.content}>
          This is dummy content for the news article details. You can add a real description here fetched from API.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  closeButton: {
    position: 'absolute',
    top: 40, // Adjust for SafeArea if needed
    right: 20,
    zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
    borderRadius: 20,
  },
  closeText: {
    color: 'white',
    fontSize: 16,
  },
  scrollContent: {
    paddingTop: 80,
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  meta: {
    fontSize: 14,
    color: 'gray',
    marginBottom: 16,
  },
  content: {
    fontSize: 16,
    lineHeight: 22,
  },
});
