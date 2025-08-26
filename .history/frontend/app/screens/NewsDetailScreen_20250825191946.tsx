import React from "react";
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

  // ✅ Extract clean domain
  let domain = article.link;
  try {
    domain = new URL(article.link).hostname.replace("www.", "");
  } catch (e) {}

  return (
    <View style={styles.container}>
      {/* Custom Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.iconButton}
        >
          <Icon name="arrow-left" size={22} color="#000" />
        </TouchableOpacity>

        {/* ✅ Domain centered */}
        <Text style={styles.headerTitle} numberOfLines={1}>
          {domain}
        </Text>

        <TouchableOpacity style={styles.iconButton}>
          <Icon name="share-2" size={20} color="#000" />
        </TouchableOpacity>
      </View>

      {/* WebView */}
      <WebView
        source={{ uri: article.link }}
        style={{ flex: 1, marginTop: 50 }} // ✅ push down so header doesn’t overlap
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
    color: "#000",
    flex: 1,
    textAlign: "center", // ✅ center it
  },
});

export default NewsDetailScreen;
