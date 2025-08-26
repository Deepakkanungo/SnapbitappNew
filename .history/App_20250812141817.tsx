import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import RNBootSplash from 'react-native-bootsplash';
import AppNavigator from './src/navigation/AppNavigator'; // We'll create this next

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
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <AppNavigator />
    </>
  );
};

export default App;
