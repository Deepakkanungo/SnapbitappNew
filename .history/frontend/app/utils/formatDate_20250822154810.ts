import { Timestamp } from '@react-native-firebase/firestore';

export const formatPublishedAt = (
  publishedAt: string | Date | Timestamp | undefined
): string => {
  if (!publishedAt) return 'Unknown date';

  let date: Date;

  if (publishedAt instanceof Timestamp) {
    date = publishedAt.toDate();
  } else if (publishedAt instanceof Date) {
    date = publishedAt;
  } else {
    date = new Date(publishedAt);
  }

  if (isNaN(date.getTime())) return 'Invalid date'; // ✅ safety net

  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 1000 / 60);
  const diffHr = Math.floor(diffMin / 60);

  if (diffHr < 24) {
    if (diffMin < 1) return 'Just now';
    if (diffMin < 60) return `${diffMin}m ago`;
    return `${diffHr}h ago`;
  }

  return date.toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
};
