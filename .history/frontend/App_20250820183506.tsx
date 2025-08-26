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
        // 1️⃣ Hydrate cache immediately
        await hydrateNewsStore();

        // 2️⃣ Mark app ready immediately after cache (user sees cached content)
        setIsAppReady(true);

        // 3️⃣ Hide native splash
        RNBootSplash.hide({ fade: true });

        // 4️⃣ Fetch latest news in background (no UI blocking)
        fetchNews().catch((e) => console.warn("❌ Background fetch failed:", e));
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
    // fetch fresh news for the new language
    fetchNews(next).catch((e) => console.warn("❌ Fetch failed on language switch:", e));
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
