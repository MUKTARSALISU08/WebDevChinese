import { useState, useEffect, useCallback } from 'react';
import { vocabulary, VocabularyItem } from '../data/vocabulary';

export interface UserProgress {
  completedLessons: number[];
  masteredWords: string[];
  xp: number;
  streak: number;
  lastStudyDate: string;
  quizScores: { lesson: number; score: number; date: string }[];
  favorites: string[];
}

const STORAGE_KEY = 'chineseDevHub';

const defaultProgress: UserProgress = {
  completedLessons: [],
  masteredWords: [],
  xp: 0,
  streak: 0,
  lastStudyDate: '',
  quizScores: [],
  favorites: [],
};

const loadProgress = (): UserProgress => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...defaultProgress, ...JSON.parse(saved) };
    }
  } catch {
    console.error('Failed to load progress');
  }
  return defaultProgress;
};

const saveProgress = (progress: UserProgress) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
};

export const useStore = () => {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    if (!darkMode) {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode(prev => !prev);
  }, []);

  const completeLesson = useCallback((lesson: number) => {
    setProgress(prev => {
      if (prev.completedLessons.includes(lesson)) return prev;
      const newProgress = {
        ...prev,
        completedLessons: [...prev.completedLessons, lesson],
        xp: prev.xp + 100,
      };
      updateStreak(newProgress);
      return newProgress;
    });
  }, []);

  const updateStreak = (currentProgress: UserProgress) => {
    const today = new Date().toDateString();
    const lastDate = currentProgress.lastStudyDate;
    
    if (lastDate !== today) {
      const lastStudy = new Date(lastDate);
      const todayDate = new Date(today);
      const diffDays = Math.round((todayDate.getTime() - lastStudy.getTime()) / (1000 * 60 * 60 * 24));
      
      let newStreak = currentProgress.streak;
      if (diffDays === 1) {
        newStreak += 1;
      } else if (diffDays > 1) {
        newStreak = 1;
      }
      
      setProgress(prev => ({
        ...prev,
        streak: newStreak,
        lastStudyDate: today,
      }));
    }
  };

  const addXP = useCallback((amount: number) => {
    setProgress(prev => ({ ...prev, xp: prev.xp + amount }));
  }, []);

  const addMasteredWord = useCallback((wordId: string) => {
    setProgress(prev => {
      if (prev.masteredWords.includes(wordId)) return prev;
      return {
        ...prev,
        masteredWords: [...prev.masteredWords, wordId],
        xp: prev.xp + 10,
      };
    });
  }, []);

  const addQuizScore = useCallback((lesson: number, score: number) => {
    const today = new Date().toISOString();
    setProgress(prev => ({
      ...prev,
      quizScores: [...prev.quizScores, { lesson, score, date: today }],
    }));
  }, []);

  const toggleFavorite = useCallback((wordId: string) => {
    setProgress(prev => ({
      ...prev,
      favorites: prev.favorites.includes(wordId)
        ? prev.favorites.filter(id => id !== wordId)
        : [...prev.favorites, wordId],
    }));
  }, []);

  const getFavoriteWords = useCallback((): VocabularyItem[] => {
    return vocabulary.filter(item => progress.favorites.includes(item.id));
  }, [progress.favorites]);

  const getProgressStats = useCallback(() => {
    const totalWords = vocabulary.length;
    const masteredCount = progress.masteredWords.length;
    const completedLessonsCount = progress.completedLessons.length;
    const totalLessons = 10;
    
    return {
      totalWords,
      masteredCount,
      completedLessonsCount,
      totalLessons,
      progressPercent: Math.round((completedLessonsCount / totalLessons) * 100),
      wordProgressPercent: Math.round((masteredCount / totalWords) * 100),
    };
  }, [progress.masteredWords.length, progress.completedLessons.length]);

  return {
    progress,
    darkMode,
    toggleDarkMode,
    completeLesson,
    addXP,
    addMasteredWord,
    addQuizScore,
    toggleFavorite,
    getFavoriteWords,
    getProgressStats,
  };
};
