// app/firebase/firebaseConfig.ts

import firestore from '@react-native-firebase/firestore';

// Firestore instance (auto-initialized)
export const db = firestore();

// Optional helper for fetching collections
export async function getCollectionData<T = any>(collectionName: string): Promise<T[]> {
  try {
    const snapshot = await db.collection(collectionName)
      .orderBy('publishedAt', 'desc')
      .limit(50)
      .get();

    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as T[];
  } catch (err) {
    console.error(`❌ Firestore fetch error from ${collectionName}:`, err);
    return [];
  }
}
