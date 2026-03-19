import { useEffect } from 'react';

import { useRetailStore } from '@/src/store/use-retail-store';

export function useRetailBootstrap() {
  const initialize = useRetailStore((state) => state.initialize);

  useEffect(() => {
    initialize();
  }, [initialize]);
}
