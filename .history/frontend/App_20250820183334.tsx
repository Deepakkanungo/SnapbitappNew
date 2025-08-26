import React, { useEffect, useState } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import RNBootSplash from "react-native-bootsplash";
import SplashScreen from "./app/screens/SplashScreen"; 
import TopBar from "./app/components/TopBar";
import AppNavigator from "./app/navigation/AppNavigator";
import { useNewsStore, hydrateNewsStore } from "./app/store/useNewsStore";

export default function App() {
  const [isAppReady, setIsAppReady] = useState(false);
  const [showCustomSplash, setShowCustomSplash] = useState(true);

  const currentLang = useNewsStore((s) => s.currentLang);
  const setLang = useNewsStore((s) => s.setLang);
  const fetchNews = useNewsStore((s) => s.fetchNews);

  useEffect(() => {
    const prepareApp = async () => {
      try {
        // 1️⃣ Restore cache safely
        await hydrateNewsStore();

        // 2️⃣ Fetch latest news in background (current language from cache)
        await fetchNews();

        // 3️⃣ Wait a minimum splash duration (optional, e.g., 1.5 sec)
        await new Promise((r) => setTimeout(r, 1500));

        // 4️⃣ Mark app ready
        setIsAppReady(true);

        // 5️⃣ Hide native splash
        RNBootSplash.hide({ fade: true });
      } catch (e) {
        console.warn("⚠️ App startup failed:", e);
        setIsAppReady(true);
        RNBootSplash.hide({ fade: true });
      }
    };

    prepareApp();
  }, [fetchNews]);

  const handleSplashFinish = () => setShowCustomSplash(false);

  const toggleLanguage = async () => {
    const next = currentLang === "en" ? "hi" : currentLang === "hi" ? "od" : "en";
    setLang(next);
    await fetchNews(next); // fetch fresh news in new language
  };

  if (!isAppReady) return null;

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
