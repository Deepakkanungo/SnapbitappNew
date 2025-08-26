import { Timestamp } from "@react-native-firebase/firestore";

export const toDateSafe = (value: any): Date => {
  if (!value) return new Date(0);
  if (value instanceof Timestamp) return value.toDate();
  if (value instanceof Date) return value;
  const parsed = new Date(value);
  return isNaN(parsed.getTime()) ? new Date(0) : parsed;
};
