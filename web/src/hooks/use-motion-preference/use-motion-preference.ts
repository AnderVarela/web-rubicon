import { useSyncExternalStore } from 'react';
import { motionStore } from './use-motion-preference.helper';

export const useMotionPreference = () => {
  const paused = useSyncExternalStore(motionStore.subscribe, motionStore.getPaused, motionStore.getPaused);
  return { paused, toggle: motionStore.toggle };
};
