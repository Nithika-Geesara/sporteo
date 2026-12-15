import { type ReactNode, createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_ALERTS } from '../data/mockCoaches';
import type { CrossModuleAlert } from '../types';

interface FeedbackRecord {
  messageId: string;
  rating: 'up' | 'down';
  timestamp: string;
}

interface M4ContextValue {
  savedCoachIds: string[];
  toggleSaveCoach: (coachId: string) => void;
  isCoachSaved: (coachId: string) => boolean;
  alerts: CrossModuleAlert[];
  unreadAlertCount: number;
  markAlertRead: (alertId: string) => void;
  markAllAlertsRead: () => void;
  feedbackLogs: FeedbackRecord[];
  recordAiFeedback: (messageId: string, rating: 'up' | 'down') => void;
  globalSearchQuery: string;
  setGlobalSearchQuery: (q: string) => void;
}

const M4StateContext = createContext<M4ContextValue | null>(null);

const SAVED_STORAGE_KEY = 'sporteo_m4_saved_coaches';
const ALERTS_STORAGE_KEY = 'sporteo_m4_alerts';

export function M4StateProvider({ children }: { children: ReactNode }) {
  const [savedCoachIds, setSavedCoachIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read failures in restricted contexts
    }
    return ['coach-michael', 'coach-sarah-cricket'];
  });

  const [alerts, setAlerts] = useState<CrossModuleAlert[]>(() => {
    try {
      const raw = localStorage.getItem(ALERTS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read failures
    }
    return INITIAL_ALERTS;
  });

  const [feedbackLogs, setFeedbackLogs] = useState<FeedbackRecord[]>([]);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedCoachIds));
    } catch {
      // Ignore storage write errors
    }
  }, [savedCoachIds]);

  useEffect(() => {
    try {
      localStorage.setItem(ALERTS_STORAGE_KEY, JSON.stringify(alerts));
    } catch {
      // Ignore storage write errors
    }
  }, [alerts]);

  const toggleSaveCoach = (coachId: string) => {
    setSavedCoachIds((prev) =>
      prev.includes(coachId)
        ? prev.filter((id) => id !== coachId)
        : [...prev, coachId],
    );
  };

  const isCoachSaved = (coachId: string) => savedCoachIds.includes(coachId);

  const markAlertRead = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, read: true } : a)),
    );
  };

  const markAllAlertsRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, read: true })));
  };

  const recordAiFeedback = (messageId: string, rating: 'up' | 'down') => {
    setFeedbackLogs((prev) => [
      ...prev.filter((item) => item.messageId !== messageId),
      { messageId, rating, timestamp: new Date().toISOString() },
    ]);
  };

  const unreadAlertCount = alerts.filter((a) => !a.read).length;

  return (
    <M4StateContext.Provider
      value={{
        savedCoachIds,
        toggleSaveCoach,
        isCoachSaved,
        alerts,
        unreadAlertCount,
        markAlertRead,
        markAllAlertsRead,
        feedbackLogs,
        recordAiFeedback,
        globalSearchQuery,
        setGlobalSearchQuery,
      }}
    >
      {children}
    </M4StateContext.Provider>
  );
}

export function useM4State(): M4ContextValue {
  const ctx = useContext(M4StateContext);
  if (!ctx) {
    throw new Error('useM4State must be used within M4StateProvider');
  }
  return ctx;
}
