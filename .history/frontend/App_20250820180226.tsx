import React, { useEffect, useState } from "react";
import { SafeAreaProvider,SafeAreaView } from 'react-native-safe-area-context';
import RNBootSplash from "react-native-bootsplash";
import SplashScreen from "./app/screens/SplashScreen"; 
import TopBar from './app/components/TopBar';
import AppNavigator from "./app/navigation/AppNavigator";
import { useNewsStore } from "./app/store/useNewsStore";


export default function App() {
  const [isAppReady, setIsAppReady] = useState(false);
  const [showCustomSplash, setShowCustomSplash] = useState(true);

  // ✅ from zustand store
  const currentLang = useNewsStore((s) => s.currentLang);
  const setLang = useNewsStore((s) => s.setLang);
  const restoreFromCache = useNewsStore((s) => s.restoreFromCache);
  const fetchNews = useNewsStore((s) => s.fetchNews);

  // 🔹 App startup
  useEffect(() => {
    const prepareApp = async () => {
      // restore cached news
      restoreFromCache();

      // wait 2 sec splash
      setTimeout(() => {
        setIsAppReady(true);
        RNBootSplash.hide({ fade: true });
      }, 2000);

      // always refresh from server in background
      fetchNews();
    };

    prepareApp();
  }, [restoreFromCache, fetchNews]);

  if (!isAppReady) {
    return null;
  }

  const handleSplashFinish = () => {
    setShowCustomSplash(false);
  };

  // 🔹 Toggle language globally
  const toggleLanguage = () => {
    const next = currentLang === "en" ? "hi" : currentLang === "hi" ? "od" : "en";
    setLang(next);
    fetchNews(next); // fetch fresh news in new language
  };

  return (
    <>
      {showCustomSplash ? (
        <SplashScreen onFinish={handleSplashFinish} />
      ) : (
        <SafeAreaProvider>
          <SafeAreaView style={{ flex: 1 }}>
            <TopBar language={currentLang} onToggleLanguage={toggleLanguage} />
            <AppNavigator />
          </SafeAreaView>
        </SafeAreaProvider>
      )}
    </>
  );
}