// app/navigation/AppNavigator.tsx
import React from "react";
import { enableScreens } from "react-native-screens";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MainNavigator from "./MainNavigator";
import NewsDetailScreen from "../screens/NewsDetailScreen"; // Example

enableScreens();

export type RootStackParamList = {
  Main: undefined;
  NewsDetail: { articleId: string }; // Example param
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Main"
        screenOptions={{ headerShown: false }}
      >
        {/* Bottom Tabs inside */}
        <Stack.Screen name="Main" component={MainNavigator} />

        {/* Any stack-only screens */}
        <Stack.Screen
          name="NewsDetail"
          component={NewsDetailScreen}
          options={{ headerShown: true, title: "News Detail" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
