import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV();

export function useStorage() {
  const getString = (key: string) => storage.getString(key);
  const set = (key: string, value: string) => storage.set(key, value);
  const remove = (key: string) => storage.remove(key);

  return { storage, getString, set, remove };
}
