// app/lib/pushHandler.ts
import messaging from "@react-native-firebase/messaging";
import notifee from "@notifee/react-native"; // better notifications
import { useNewsStore } from "../store/useNewsStore";

export const registerPushHandlers = () => {
  // Foreground
  messaging().onMessage(async (remoteMessage) => {
    console.log("🔔 Foreground push:", remoteMessage.data);

    // Fetch new news silently
    await useNewsStore.getState().fetchNews(undefined, 20, true);

    // Show heads-up notification
    await notifee.displayNotification({
      title: "📰 New headlines available",
      body: "Tap to read the latest news",
      android: { channelId: "default" },
    });
  });

  // Background / Quit
  messaging().setBackgroundMessageHandler(async (remoteMessage) => {
    console.log("🔔 Background push:", remoteMessage.data);
    await useNewsStore.getState().fetchNews(undefined, 20, true);
  });
};
