// components/BottomTabNavigator.tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {HomeScreen} from '../screens/HomeScreen.tsx';
import StatusScreen from '../screens/CategoriesScreen.tsx';
import VideoScreen from '../screens/VideoScreen.tsx';
import MenuScreen from '../screens/MenuScreen.tsx';

const Tab = createBottomTabNavigator();

// ✅ Return FontAwesome icon names
const getIconName = (routeName: string): string => {
  switch (routeName) {
    case 'Home':
      return 'home';
    case 'Status':
      return 'trending-up';
    case 'Video':
      return 'videocam';
    case 'Menu':
      return 'menu';
    default:
      return 'circle'; // fallback icon
  }
};

// ✅ Render FontAwesome icons
const renderTabBarIcon = (routeName: string, color: string, size: number) => {
  const iconName = getIconName(routeName);
  return <MaterialIcons name={iconName} size={size} color={color} />;
};
export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => renderTabBarIcon(route.name, color, size),
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Status" component={StatusScreen} />
      <Tab.Screen name="Video" component={VideoScreen} />
      <Tab.Screen name="Menu" component={MenuScreen} />
    </Tab.Navigator>
  );
};
