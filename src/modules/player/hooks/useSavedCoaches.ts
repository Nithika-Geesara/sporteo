import { useCallback, useEffect, useState } from "react";

import {
  getSavedCoachIds,
  toggleSavedCoach,
} from "../services/coachService";

const SAVED_COACHES_EVENT = "sporteo:saved-coaches-changed";

/**
 * Shared hook that keeps saved coach IDs synchronized across
 * PlayerDashboard, FindCoaches, SavedCoaches, and browser tabs.
 */
export function useSavedCoaches() {
  const [savedCoachIds, setSavedCoachIds] = useState<string[]>(() =>
    getSavedCoachIds(),
  );

  useEffect(() => {
    const syncSavedCoaches = () => {
      setSavedCoachIds(getSavedCoachIds());
    };

    window.addEventListener(SAVED_COACHES_EVENT, syncSavedCoaches);
    window.addEventListener("storage", syncSavedCoaches);

    return () => {
      window.removeEventListener(SAVED_COACHES_EVENT, syncSavedCoaches);
      window.removeEventListener("storage", syncSavedCoaches);
    };
  }, []);

  const toggleSave = useCallback((coachId: string) => {
    const updated = toggleSavedCoach(coachId);
    setSavedCoachIds(updated);
    window.dispatchEvent(new Event(SAVED_COACHES_EVENT));
    return updated;
  }, []);

  return { savedCoachIds, toggleSave };
}
