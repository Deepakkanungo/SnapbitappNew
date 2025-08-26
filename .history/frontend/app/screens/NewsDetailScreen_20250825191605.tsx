import React, { useLayoutEffect } from "react";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import { WebView } from "react-native-webview";
import { useNavigation, RouteProp } from "@react-navigation/native";
import Icon from "react-native-vector-icons/Feather"; 
import type { RootStackParamList } from "../navigation/AppNavigator";

type NewsDetailRoute = RouteProp<RootStackParamList, "NewsDetail">;

interface Props {
  route: NewsDetailRoute;
}

const NewsDetailScreen: React.FC<Props> = ({ route }) => {
  const { article } = route.params;
  const navigation = useNavigation();
useLayoutEffect(() => {
    if (article.link) {
      try {
        // ✅ Extract domain name only (cleaner than full URL)
        const url = new URL(article.link);
        navigation.setOptions({
          headerTitle: url.hostname.replace("www.", ""), // e.g. "bbc.com"
          headerTitleAlign: "center", // ✅ center it
        });
      } catch (e) {
        navigation.setOptions({
          headerTitle: article.link,
          headerTitleAlign: "center",
        });
      }
    }
  }, [navigation, article.link]);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.iconButton}
        >
          <Icon name="arrow-left" size={22} color="#000" />
        </TouchableOpacity>

        

        <TouchableOpacity style={styles.iconButton}>
          <Icon name="share-2" size={20} color="#000" />
        </TouchableOpacity>
      </View>

      {/* WebView */}
      <WebView
        source={{ uri: article.link }}   // ✅ use link here
        style={{ flex: 1 }}
        startInLoadingState={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 50,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    elevation: 4, // Android shadow
    zIndex: 10,
  },
  iconButton: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
    marginHorizontal: 10,
    color: "#000",
  },
});

export default NewsDetailScreen;
