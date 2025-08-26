// app/navigation/CustomBottomTab.tsx
import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import Animated, { useAnimatedStyle, withSpring } from "react-native-reanimated";
import Ionicons from "react-native-vector-icons/Ionicons";

const CustomBottomTab = ({ state, descriptors, navigation }: any) => {
  return (
    <View style={styles.tabContainer}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const iconName = {
          Home: "home-outline",
          Categories: "grid-outline",
          Bookmarks: "bookmark-outline",
          Profile: "person-outline",
        }[route.name] || "ellipse-outline";

        const animatedIconStyle = useAnimatedStyle(() => ({
          transform: [{ scale: withSpring(isFocused ? 1.2 : 1) }],
        }));

        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => navigation.navigate(route.name)}
            style={styles.tabButton}
          >
            <Animated.View style={animatedIconStyle}>
              <Ionicons
                name={iconName}
                size={24}
                color={isFocused ? "#ff6b00" : "#777"}
              />
            </Animated.View>
            <Text style={[styles.tabText, isFocused && styles.tabTextActive]}>
              {route.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default CustomBottomTab;

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: "row",
    height: 60,
    backgroundColor: "#fff",
    elevation: 5,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: "hidden",
  },
  tabButton: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  tabText: {
    fontSize: 12,
    color: "#777",
  },
  tabTextActive: {
    color: "#ff6b00",
    fontWeight: "bold",
  },
});
