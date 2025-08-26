import React, { useEffect, useState } from "react";
import { SafeAreaProvider,SafeAreaView } from 'react-native-safe-area-context';
import RNBootSplash from "react-native-bootsplash";
import SplashScreen from "./app/screens/SplashScreen"; 
import TopBar from './app/components/TopBar';
import AppNavigator from "./app/navigation/AppNavigator";

export default function App() {
  const [isAppReady, setIsAppReady] = useState(false);
  const [showCustomSplash, setShowCustomSplash] = useState(true);
 const [language, setLanguage] = useState<"en" | "hi" | "od">("en");
  useEffect(() => {
    setTimeout(() => {
      setIsAppReady(true);
      RNBootSplash.hide({ fade: true }); 
    }, 2000); 
  }, []);

  if (!isAppReady) {
    return null;
  }

  const handleSplashFinish = () => {
    setShowCustomSplash(false);
  };
const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "hi" : prev === "hi" ? "od" : "en"));
  };

  return (
    <>
      {showCustomSplash ? (
        <SplashScreen onFinish={handleSplashFinish} />
      ) : (
        <SafeAreaProvider>
          <SafeAreaView style={{ flex: 1 }}>
            <TopBar language={language} onToggleLanguage={toggleLanguage} />
        <AppNavigator />
        </SafeAreaView>
        </SafeAreaProvider>
      )}
    </>
  );
}
