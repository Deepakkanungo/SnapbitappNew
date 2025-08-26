// app/navigation/CustomBottomTab.tsx
import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface TabButtonProps {
  routeName: string;
  isFocused: boolean;
  onPress: () => void;
}

const TabButton: React.FC<TabButtonProps> = ({ routeName, isFocused, onPress }) => {
  const iconName =
    {
      Home: 'home-outline',
      Categories: 'grid-outline',
      Bookmarks: 'bookmark-outline',
      Profile: 'person-outline',
    }[routeName] || 'ellipse-outline';

  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(isFocused ? 1.2 : 1) }],
  }), [isFocused]);

  return (
    <TouchableOpacity style={styles.tabButton} onPress={onPress}>
      <Animated.View style={animatedIconStyle}>
        <Ionicons name={iconName} size={24} color={isFocused ? '#ff6b00' : '#777'} />
      </Animated.View>
      <Text style={[styles.tabText, isFocused && styles.tabTextActive]}>
        {routeName}
      </Text>
    </TouchableOpacity>
  );
};

const CustomBottomTab = ({ state, navigation }: any) => {
  return (
    <View style={styles.tabContainer}>
      {state.routes.map((route: any, index: number) => {
        const isFocused = state.index === index;

        return (
          <TabButton
            key={route.key}
            routeName={route.name}
            isFocused={isFocused}
            onPress={() => navigation.navigate(route.name)}
          />
        );
      })}
    </View>
  );
};

export default CustomBottomTab;

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    height: 60,
    backgroundColor: '#fff',
    elevation: 5,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
  },
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabText: {
    fontSize: 12,
    color: '#777',
  },
  tabTextActive: {
    color: '#ff6b00',
    fontWeight: 'bold',
  },
});
