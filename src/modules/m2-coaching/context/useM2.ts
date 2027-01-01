import { useContext } from 'react';

import { M2Context, type M2ContextValue } from './m2ContextObject';

export function useM2(): M2ContextValue {
  const ctx = useContext(M2Context);
  if (!ctx) {
    throw new Error('useM2 must be used inside M2Provider');
  }
  return ctx;
}
