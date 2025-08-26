import React, { useEffect } from 'react';
import { StatusBar, SafeAreaView, StyleSheet } from 'react-native';
import RNBootSplash from 'react-native-bootsplash';
import AppNavigator from './app/navigation/AppNavigator';

const App = () => {
  useEffect(() => {
    const init = async () => {
      // Any startup logic (auth check, fonts, etc.)
    };

    init().finally(() => {
      RNBootSplash.hide({ fade: true });
    });
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <AppNavigator />
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
