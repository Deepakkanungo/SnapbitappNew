import React from "react";
import { View, Image, Text } from "react-native";

const TestImage = () => {
  let img;
  try {
    // Try requiring your fallback.png
    img = require("../assets/images/");
    console.log("✅ Image resolved:", img);
  } catch (e) {
    console.log("❌ Image not found:", e);
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      {img ? (
        <>
          <Text>Image loaded successfully 🎉</Text>
          <Image source={img} style={{ width: 200, height: 200 }} />
        </>
      ) : (
        <Text>Image could not be resolved ⚠️</Text>
      )}
    </View>
  );
};

export default TestImage;
