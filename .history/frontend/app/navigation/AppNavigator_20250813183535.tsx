// app/navigation/AppNavigator.tsx
import React from 'react';
import { enableScreens } from 'react-native-screens';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BottomTabNavigator } from './BottomTabNavigator'; 
import NewsDetailScreen from '../screens/NewsDetailScreen';
import type { NewsItem } from '../types/news';

enableScreens();

export type RootStackParamList = {
  MainTabs: undefined;                 // Bottom tabs
  NewsDetail: { article: NewsItem };   // Detail screen expects article
};
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="MainTabs"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
        <Stack.Screen name="NewsDetail" component={NewsDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
