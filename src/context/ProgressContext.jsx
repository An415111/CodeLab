import { createContext, useContext, useCallback, useEffect, useMemo, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/storage';
import { TOTAL_EXPERIMENTS, TOTAL_QUIZZES, TOTAL_SIMULATIONS } from '../data/labData';

const DEFAULT_PROGRESS = {
  completedSimulations: [], // e.g., ['bubble', 'selection', 'stack', 'queue', 'binary']
  completedExperiments: [], // e.g., ['sorting', 'structures', 'searching']
  quizStats: {
    sorting: { attempts: 0, bestScore: null, totalQuestions: 6, lastPlayedAt: null },
    structures: { attempts: 0, bestScore: null, totalQuestions: 6, lastPlayedAt: null },
    searching: { attempts: 0, bestScore: null, totalQuestions: 6, lastPlayedAt: null },
  },
  lastVisitedLab: null,
  lastActivityAt: null,
};

const DEFAULT_SETTINGS = {
  animationsEnabled: true,
  reducedMotion: 'system', // 'system' | 'on' | 'off'
};

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useLocalStorage(STORAGE_KEYS.PROGRESS, DEFAULT_PROGRESS);
  const [settings, setSettings] = useLocalStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
  const [osReducedMotion, setOsReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setOsReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const effectiveReducedMotion = useMemo(() => {
    if (settings.reducedMotion === 'on') return true;
    if (settings.reducedMotion === 'off') return false;
    return osReducedMotion;
  }, [settings.reducedMotion, osReducedMotion]);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-reduced-motion',
      effectiveReducedMotion || !settings.animationsEnabled ? 'true' : 'false'
    );
  }, [effectiveReducedMotion, settings.animationsEnabled]);

  const markSimulationCompleted = useCallback(
    (simId) => {
      setProgress((prev) => {
        const already = prev.completedSimulations.includes(simId);
        return {
          ...prev,
          completedSimulations: already
            ? prev.completedSimulations
            : [...prev.completedSimulations, simId],
          lastActivityAt: new Date().toISOString(),
        };
      });
    },
    [setProgress]
  );

  const markExperimentCompleted = useCallback(
    (labId) => {
      setProgress((prev) => {
        const already = prev.completedExperiments.includes(labId);
        return {
          ...prev,
          completedExperiments: already
            ? prev.completedExperiments
            : [...prev.completedExperiments, labId],
          lastActivityAt: new Date().toISOString(),
        };
      });
    },
    [setProgress]
  );

  const recordQuizAttempt = useCallback(
    (labId, score, totalQuestions) => {
      setProgress((prev) => {
        const current = prev.quizStats?.[labId] || {
          attempts: 0,
          bestScore: null,
          totalQuestions,
          lastPlayedAt: null,
        };
        const bestScore =
          current.bestScore === null ? score : Math.max(current.bestScore, score);
        return {
          ...prev,
          quizStats: {
            ...prev.quizStats,
            [labId]: {
              attempts: current.attempts + 1,
              bestScore,
              totalQuestions,
              lastPlayedAt: new Date().toISOString(),
            },
          },
          lastActivityAt: new Date().toISOString(),
        };
      });
    },
    [setProgress]
  );

  const setLastVisitedLab = useCallback(
    (labId) => {
      setProgress((prev) => {
        if (prev.lastVisitedLab === labId) return prev;
        return { ...prev, lastVisitedLab: labId };
      });
    },
    [setProgress]
  );

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, [setProgress]);

  const updateSettings = useCallback(
    (patch) => {
      setSettings((prev) => ({ ...prev, ...patch }));
    },
    [setSettings]
  );

  const metrics = useMemo(() => {
    const simulationsCompleted = progress.completedSimulations.length;
    const experimentsCompleted = progress.completedExperiments.length;
    const quizEntries = Object.values(progress.quizStats || {});
    const quizzesCompleted = quizEntries.filter((q) => q.attempts > 0).length;
    const totalQuizAttempts = quizEntries.reduce((acc, q) => acc + (q.attempts || 0), 0);

    const totalMilestones = TOTAL_SIMULATIONS + TOTAL_EXPERIMENTS + TOTAL_QUIZZES;
    const achievedMilestones =
      simulationsCompleted + experimentsCompleted + quizzesCompleted;
    const overallPercent = Math.round((achievedMilestones / totalMilestones) * 100);

    return {
      simulationsCompleted,
      totalSimulations: TOTAL_SIMULATIONS,
      experimentsCompleted,
      totalExperiments: TOTAL_EXPERIMENTS,
      quizzesCompleted,
      totalQuizzes: TOTAL_QUIZZES,
      totalQuizAttempts,
      overallPercent,
      hasStarted: achievedMilestones > 0 || totalQuizAttempts > 0 || Boolean(progress.lastVisitedLab),
    };
  }, [progress]);

  const value = useMemo(
    () => ({
      progress,
      settings,
      osReducedMotion,
      effectiveReducedMotion,
      metrics,
      markSimulationCompleted,
      markExperimentCompleted,
      recordQuizAttempt,
      setLastVisitedLab,
      resetProgress,
      updateSettings,
    }),
    [
      progress,
      settings,
      osReducedMotion,
      effectiveReducedMotion,
      metrics,
      markSimulationCompleted,
      markExperimentCompleted,
      recordQuizAttempt,
      setLastVisitedLab,
      resetProgress,
      updateSettings,
    ]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return ctx;
}
