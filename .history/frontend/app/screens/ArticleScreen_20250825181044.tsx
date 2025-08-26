// app/screens/ArticleScreen.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { WebView } from "react-native-webview";
import Icon from "react-native-vector-icons/Feather";
import { RouteProp, useRoute, useNavigation } from "@react-navigation/native";

type ArticleScreenRoute = RouteProp<{ Article: { url: string; title: string } }, "Article">;

export const ArticleScreen: React.FC = () => {
  const { params } = useRoute<ArticleScreenRoute>();
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Custom Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {params.title || "Article"}
        </Text>
        <View style={{ width: 24 }} /> 
      </View>

      {/* WebView for full article */}
      <WebView source={{ uri: params.url }} style={{ flex: 1 }} />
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
