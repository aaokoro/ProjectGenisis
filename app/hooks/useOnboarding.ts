import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'hasSeenOnboarding';

export function useOnboarding() {
  const [loading, setLoading] = useState(true);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState<boolean | null>(
    null
  );

  useEffect(() => {
    const check = async () => {
      try {
        const v = await AsyncStorage.getItem(KEY);
        setHasSeenOnboarding(v === 'true');
      } catch {
        setHasSeenOnboarding(false);
      } finally {
        setLoading(false);
      }
    };
    check();
  }, []);

  const markSeen = async () => {
    await AsyncStorage.setItem(KEY, 'true');
    setHasSeenOnboarding(true);
  };

  return { loading, hasSeenOnboarding, markSeen };
}
