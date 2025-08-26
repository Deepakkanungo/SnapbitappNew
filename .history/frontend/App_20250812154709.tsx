import React, { useEffect, useState, useRef } from "react";
import { View, Text, Animated, StyleSheet } from "react-native";
import RNBootSplash from "react-native-bootsplash";
import AppNavigator from "./app/navigation/AppNavigator"; // apna root navigator yahan import karo

export default function App() {
  const [isAppReady, setIsAppReady] = useState(false);
  const [showCustomSplash, setShowCustomSplash] = useState(true);
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Simulate loading task (e.g., API calls, async storage, etc)
    setTimeout(() => {
      setIsAppReady(true);
      RNBootSplash.hide({ fade: true }); // native splash ko hide karo

      // Custom splash ko fade out karo
      Animated.timing(opacity, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }).start(() => setShowCustomSplash(false));
    }, 2000); // yahan apni loading time set kar sakte ho
  }, [opacity]);

  if (!isAppReady) {
    // Native splash dikh raha hai, isliye kuch render mat karo
    return null;
  }

  return (
    <>
      {showCustomSplash && (
        <Animated.View style={[styles.splashContainer, { opacity }]}>
          <Text style={styles.splashText}>Welcome to Your App!</Text>
          {/* Yahan tum apna splash animation, logo ya image daal sakte ho */}
        </Animated.View>
      )}
      {!showCustomSplash && <AppNavigator />}
    </>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  splashText: {
    fontSize: 28,
    fontWeight: "bold",
  },
});
