// app/screens/NewsDetailScreen.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { WebView } from "react-native-webview";
import Icon from "react-native-vector-icons/Feather";
import { RouteProp, useNavigation } from "@react-navigation/native";
import type { RootStackParamList } from "../navigation/AppNavigator";

type NewsDetailRoute = RouteProp<RootStackParamList, "NewsDetail">;

const NewsDetailScreen: React.FC<{ route: NewsDetailRoute }> = ({ route }) => {
  const { article } = route.params;
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {article.title}
        </Text>
        <TouchableOpacity>
          <Icon name="share-2" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* WebView for original article */}
      <WebView source={{ uri: article.link }} style={{ flex: 1 }} />

    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  header: {
    height: 56,
    backgroundColor: "#111",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
    marginLeft: 12,
  },
});

export default NewsDetailScreen;
