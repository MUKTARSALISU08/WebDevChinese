import { useState } from "react";
import { WordCard } from "../components/WordCard";
import { getVocabularyByLesson } from "../data/vocabulary";
import { useStore } from "../store/useStore";

interface LessonsPageProps {
  onStartQuiz: (lesson: number) => void;
}

export const LessonsPage = ({ onStartQuiz }: LessonsPageProps) => {
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const { progress, toggleFavorite, addMasteredWord, getProgressStats } =
    useStore();

  const words = selectedLesson ? getVocabularyByLesson(selectedLesson) : [];
  const currentWord = words[currentWordIndex];
  const stats = getProgressStats();

  const handlePrevWord = () => {
    if (currentWordIndex > 0) {
      setCurrentWordIndex((prev) => prev - 1);
    }
  };

  const handleNextWord = () => {
    if (currentWordIndex < words.length - 1) {
      setCurrentWordIndex((prev) => prev + 1);
    } else {
      onStartQuiz(selectedLesson!);
    }
  };

  const lessonTitles: Record<number, { title: string; level: string }> = {
    1: { title: "Websites & Authentication", level: "BEGINNER" },
    2: { title: "Media & File Management", level: "BEGINNER" },
    3: { title: "Programming Fundamentals", level: "BEGINNER" },
    4: { title: "Data, Security & Testing", level: "INTERMEDIATE" },
    5: { title: "Development & Deployment", level: "INTERMEDIATE" },
    6: { title: "UI Components & Navigation", level: "INTERMEDIATE" },
    7: { title: "State Management & Routing", level: "INTERMEDIATE" },
    8: { title: "APIs & Databases", level: "ADVANCED" },
    9: { title: "Performance & Optimization", level: "ADVANCED" },
    10: { title: "Architecture & Best Practices", level: "ADVANCED" },
  };

  if (!selectedLesson) {
    return (
      <div className="space-y-6 lg:space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Curriculum
          </h1>
          <p className="text-muted-foreground">
            Master 100 essential web development terms across 10 lessons.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((lesson) => (
            <div
              key={lesson}
              onClick={() => setSelectedLesson(lesson)}
              className="group p-6 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20 hover:border-primary-500/40 hover:shadow-lg hover:shadow-primary-500/20 transition-all duration-300 cursor-pointer transform hover:scale-105"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary-400 transition-colors">
                    Lesson {lesson}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    {lessonTitles[lesson]?.title}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-1 rounded-full bg-primary-500/20 text-primary-400 font-medium">
                      {lessonTitles[lesson]?.level}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      10 WORDS
                    </span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-primary-500/30 flex items-center justify-center group-hover:border-primary-500/60 transition-colors">
                  {progress.completedLessons.includes(lesson) ? (
                    <svg
                      className="w-5 h-5 text-green-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    <div className="w-3 h-3 rounded-full border-2 border-primary-500/30 group-hover:border-primary-500/60 transition-colors" />
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Completed</span>
                  <span
                    className={
                      progress.completedLessons.includes(lesson)
                        ? "text-green-400 font-bold"
                        : "text-muted-foreground"
                    }
                  >
                    {progress.completedLessons.includes(lesson) ? "100%" : "0%"}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      progress.completedLessons.includes(lesson)
                        ? "bg-gradient-to-r from-green-500 to-emerald-500"
                        : "bg-gradient-to-r from-primary-500 to-accent-500"
                    }`}
                    style={{
                      width: progress.completedLessons.includes(lesson)
                        ? "100%"
                        : "0%",
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 lg:p-8 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20">
          <h2 className="text-xl font-semibold text-foreground mb-6">
            Learning Statistics
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <div className="text-center p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300">
              <div className="text-3xl font-bold text-primary-400 mb-2">
                {stats.completedLessonsCount}
              </div>
              <div className="text-sm text-muted-foreground">
                Lessons Completed
              </div>
            </div>
            <div className="text-center p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300">
              <div className="text-3xl font-bold text-accent-400 mb-2">
                {stats.totalLessons - stats.completedLessonsCount}
              </div>
              <div className="text-sm text-muted-foreground">To Learn</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300">
              <div className="text-3xl font-bold text-green-400 mb-2">
                {stats.masteredCount}
              </div>
              <div className="text-sm text-muted-foreground">
                Words Mastered
              </div>
            </div>
            <div className="text-center p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300">
              <div className="text-3xl font-bold text-orange-400 mb-2">
                {stats.wordProgressPercent}%
              </div>
              <div className="text-sm text-muted-foreground">
                Overall Progress
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <button
          onClick={() => {
            setSelectedLesson(null);
            setCurrentWordIndex(0);
          }}
          className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-muted transition-all duration-300 transform hover:scale-105"
        >
          <svg
            className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          <span>Back to Lessons</span>
        </button>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-foreground px-3 py-1 rounded-lg bg-secondary/50">
            {currentWordIndex + 1} / {words.length}
          </span>
          <div className="text-xs px-3 py-1 rounded-full bg-primary-500/20 text-primary-400 font-medium">
            {lessonTitles[selectedLesson]?.title}
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-between text-sm mb-2">
          <span className="text-foreground font-medium">Learning Progress</span>
          <span className="text-primary-400 font-bold">
            {Math.round(((currentWordIndex + 1) / words.length) * 100)}%
          </span>
        </div>
        <div className="h-3 rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-500"
            style={{
              width: `${((currentWordIndex + 1) / words.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {currentWord && (
        <div>
          <WordCard
            word={currentWord}
            isFavorite={progress.favorites.includes(currentWord.id)}
            onToggleFavorite={() => toggleFavorite(currentWord.id)}
            onMastered={() => addMasteredWord(currentWord.id)}
            isMastered={progress.masteredWords.includes(currentWord.id)}
          />
        </div>
      )}

      <div className="flex items-center justify-between gap-4">
        <button
          onClick={handlePrevWord}
          disabled={currentWordIndex === 0}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed bg-secondary hover:bg-muted transform hover:scale-105 disabled:transform-none"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          <span>Previous</span>
        </button>
        <button
          onClick={handleNextWord}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-medium transition-all duration-300 bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 transform hover:scale-105"
        >
          <span>
            {currentWordIndex === words.length - 1 ? "Start Quiz" : "Next"}
          </span>
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};
