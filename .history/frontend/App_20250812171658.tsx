import React, { useEffect, useState } from "react";
import { SafeAreaProvider,SafeAreaView } from 'react-native-safe-area-context';
import RNBootSplash from "react-native-bootsplash";
import SplashScreen from "./app/screens/SplashScreen";  // tumhara custom splash component
import AppNavigator from "./app/navigation/AppNavigator";

export default function App() {
  const [isAppReady, setIsAppReady] = useState(false);
  const [showCustomSplash, setShowCustomSplash] = useState(true);

  useEffect(() => {
    // Simulate loading task (e.g., API calls, async storage, etc)
    setTimeout(() => {
      setIsAppReady(true);
      RNBootSplash.hide({ fade: true }); // native splash ko hide karo
    }, 2000); // yahan apni loading time set kar sakte ho
  }, []);

  if (!isAppReady) {
    // Native splash visible hai, React Native kuch render nahi karega
    return null;
  }

  // Jab custom splash animation khatam ho, ye call hoga:
  const handleSplashFinish = () => {
    setShowCustomSplash(false);
  };

  return (
    <>
      {showCustomSplash ? (
        <SplashScreen onFinish={handleSplashFinish} />
      ) : (
        <SafeAreaProvider>
          <SafeAreaView style={{ flex: 1 }}>
        <AppNavigator />
        </SafeAreaView>
        </SafeAreaProvider>
      )}
    </>
  );
}
