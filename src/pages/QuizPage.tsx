import { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { QuizQuestion as QuizQuestionComponent } from '../components/QuizQuestion';
import { QuizQuestion, generateQuiz, generateGlobalQuiz } from '../utils/quiz';
import { vocabulary, getVocabularyByLesson } from '../data/vocabulary';
import { useStore } from '../store/useStore';

interface QuizPageProps {
  lesson?: number;
  onComplete: () => void;
}

export const QuizPage = ({ lesson, onComplete }: QuizPageProps) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const { addQuizScore, addXP, completeLesson } = useStore();
  
  const scoreRef = useRef(0);

  const isLessonQuiz = !!lesson;
  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (isLessonQuiz && lesson) {
      const lessonWords = getVocabularyByLesson(lesson);
      setQuestions(generateQuiz(lessonWords, 5));
    } else {
      setQuestions(generateGlobalQuiz(vocabulary, 10, 'medium'));
    }
  }, [lesson, isLessonQuiz]);

  const handleAnswer = (answer: string) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answer);
    let correct: boolean;
    
    if (currentQuestion.type === 'true-false') {
      correct = (answer === 'True') === (currentQuestion.correctAnswer as boolean);
    } else {
      correct = answer === currentQuestion.correctAnswer;
    }
    
    setIsCorrect(correct);
    scoreRef.current = correct ? score + 1 : score;

    if (correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleContinue = () => {
    const finalScore = scoreRef.current;
    
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(i => i + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
    } else {
      finishQuiz(finalScore);
    }
  };

  const finishQuiz = (finalScore: number) => {
    setIsFinished(true);
    const percentage = Math.round((finalScore / questions.length) * 100);

    if (isLessonQuiz && lesson) {
      addQuizScore(lesson, percentage);
      if (percentage >= 80) {
        completeLesson(lesson);
      }
    }

    if (percentage === 100) {
      addXP(100);
      setShowCelebration(true);
    } else {
      addXP(finalScore * 20);
    }
  };

  useEffect(() => {
    if (showCelebration) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#d946ef', '#f59e0b', '#10b981'],
      });
    }
  }, [showCelebration]);

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setIsFinished(false);
    setShowCelebration(false);
    setSelectedAnswer(null);
    setIsCorrect(null);
    scoreRef.current = 0;
    
    if (isLessonQuiz && lesson) {
      const lessonWords = getVocabularyByLesson(lesson);
      setQuestions(generateQuiz(lessonWords, 5));
    } else {
      setQuestions(generateGlobalQuiz(vocabulary, 10, 'medium'));
    }
  };

  if (questions.length === 0) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (isFinished) {
    const finalScore = Math.round((score / questions.length) * 100);
    const correctCount = score;
    const incorrectCount = questions.length - score;
    const xpEarned = finalScore === 100 ? 100 : score * 20;

    return (
      <div className="min-h-screen pt-16 pb-8 flex items-center justify-center">
        <div className="max-w-lg w-full mx-4">
          <div className="text-center p-6 md:p-8 rounded-3xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-primary-500/30">
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 md:mb-6 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg shadow-yellow-500/30">
              <svg className="w-8 h-8 md:w-10 md:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Quiz Complete!</h2>
            <p className="text-muted-foreground mb-4 md:mb-6">You scored</p>
            
            <div className="text-5xl md:text-6xl font-bold text-primary-400 mb-6 md:mb-8">
              {finalScore}%
            </div>
            
            <div className="grid grid-cols-3 gap-3 md:gap-4 mb-6 md:mb-8">
              <div className="p-3 md:p-4 rounded-xl bg-background/50">
                <div className="text-xl md:text-2xl font-bold text-green-400">{correctCount}</div>
                <div className="text-xs text-muted-foreground">Correct</div>
              </div>
              <div className="p-3 md:p-4 rounded-xl bg-background/50">
                <div className="text-xl md:text-2xl font-bold text-red-400">{incorrectCount}</div>
                <div className="text-xs text-muted-foreground">Incorrect</div>
              </div>
              <div className="p-3 md:p-4 rounded-xl bg-background/50">
                <div className="text-xl md:text-2xl font-bold text-yellow-400">+{xpEarned}</div>
                <div className="text-xs text-muted-foreground">XP Earned</div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={handleRestart}
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-medium bg-secondary hover:bg-muted transition-colors"
              >
                Retry
              </button>
              <button
                onClick={onComplete}
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-medium bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/30"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 pb-8 flex items-center justify-center">
      <div className="max-w-2xl w-full mx-4">
        {currentQuestion && (
          <QuizQuestionComponent
            question={currentQuestion}
            onAnswer={handleAnswer}
            onContinue={handleContinue}
            questionNumber={currentIndex + 1}
            totalQuestions={questions.length}
            selectedAnswer={selectedAnswer}
            isCorrect={isCorrect}
          />
        )}
      </div>
    </div>
  );
};
