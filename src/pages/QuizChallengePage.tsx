import { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { QuizQuestion as QuizQuestionComponent } from '../components/QuizQuestion';
import { QuizQuestion, generateGlobalQuiz } from '../utils/quiz';
import { vocabulary } from '../data/vocabulary';
import { useStore } from '../store/useStore';

export const QuizChallengePage = () => {
  const [questionCount, setQuestionCount] = useState(10);
  const [difficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [isStarted, setIsStarted] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const { addXP, progress } = useStore();
  
  const scoreRef = useRef(0);

  const currentQuestion = questions[currentIndex];

  const handleStart = () => {
    setQuestions(generateGlobalQuiz(vocabulary, questionCount, difficulty));
    setIsStarted(true);
    setCurrentIndex(0);
    setScore(0);
    setIsFinished(false);
    setSelectedAnswer(null);
    setIsCorrect(null);
    scoreRef.current = 0;
  };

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
      addXP(15);
    }
  };

  const handleContinue = () => {
    const finalScore = scoreRef.current;
    
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
    } else {
      setIsFinished(true);
      addXP(finalScore * 3);
      
      if (Math.round((finalScore / questions.length) * 100) >= 80) {
        setShowCelebration(true);
      }
    }
  };

  const handleRestart = () => {
    setIsStarted(false);
    setIsFinished(false);
    setShowCelebration(false);
    setQuestions([]);
    setSelectedAnswer(null);
    setIsCorrect(null);
    scoreRef.current = 0;
  };

  useEffect(() => {
    if (showCelebration) {
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#d946ef', '#f59e0b', '#10b981', '#3b82f6'],
      });
    }
  }, [showCelebration]);

  if (!isStarted) {
    return (
      <div className="space-y-6 lg:space-y-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20">
              <svg className="w-8 h-8 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Global Challenge</h1>
              <p className="text-muted-foreground">Test your knowledge across all 100 web development terms</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {/* Quick 10 */}
          <div
            onClick={() => { setQuestionCount(10); handleStart(); }}
            className="group p-6 rounded-2xl bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 hover:border-yellow-500/40 hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300 cursor-pointer transform hover:scale-105"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-yellow-500/20 group-hover:bg-yellow-500/30 transition-all duration-300">
                <svg className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-foreground group-hover:text-yellow-400 transition-colors">Quick 10</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">10 random questions drawn from all 100 vocabulary words</p>
            <button className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Start
            </button>
          </div>

          {/* Time Attack */}
          <div
            onClick={() => { setQuestionCount(20); handleStart(); }}
            className="group p-6 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20 hover:border-primary-500/40 hover:shadow-lg hover:shadow-primary-500/20 transition-all duration-300 cursor-pointer transform hover:scale-105"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary-500/20 group-hover:bg-primary-500/30 transition-all duration-300">
                <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-foreground group-hover:text-primary-400 transition-colors">Time Attack</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">20 questions — race against the clock to test your reflexes</p>
            <button className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Start
            </button>
          </div>

          {/* Full Review */}
          <div
            onClick={() => { setQuestionCount(50); handleStart(); }}
            className="group p-6 rounded-2xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 hover:border-green-500/40 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300 cursor-pointer transform hover:scale-105"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-green-500/20 group-hover:bg-green-500/30 transition-all duration-300">
                <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-foreground group-hover:text-green-400 transition-colors">Full Review</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">Go through 50 words in one comprehensive session</p>
            <button className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Start
            </button>
          </div>
        </div>

        {/* Current Standing */}
        <div className="p-6 lg:p-8 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20">
          <h2 className="text-2xl font-bold text-foreground text-center mb-2">Current Standing</h2>
          <p className="text-muted-foreground text-center mb-8">
            You have reviewed {progress.masteredWords.length} word positions across all lessons
          </p>
          
          <div className="grid grid-cols-3 gap-4 lg:gap-6">
            <div className="text-center p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300">
              <div className="text-3xl lg:text-4xl font-bold text-primary-400 mb-2">{progress.xp}</div>
              <div className="text-xs lg:text-sm text-muted-foreground font-medium">TOTAL XP</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300">
              <div className="text-3xl lg:text-4xl font-bold text-orange-400 mb-2">{progress.streak}</div>
              <div className="text-xs lg:text-sm text-muted-foreground font-medium">DAY STREAK</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300">
              <div className="text-3xl lg:text-4xl font-bold text-green-400 mb-2">{progress.completedLessons.length}</div>
              <div className="text-xs lg:text-sm text-muted-foreground font-medium">LESSONS DONE</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isFinished) {
    const finalScore = Math.round((score / questions.length) * 100);
    const passed = finalScore >= 80;

    return (
      <div className="max-w-2xl mx-auto">
        <div className={`text-center p-8 rounded-3xl ${
          passed 
            ? 'bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30' 
            : 'bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/30'
        }`}>
          <div className={`w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center ${
            passed ? 'bg-green-500' : 'bg-orange-500'
          }`}>
            {passed ? (
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 15l-3-3m0 0l3-3m-3 3h8" />
              </svg>
            )}
          </div>
          
          <h2 className={`text-3xl font-bold mb-2 ${passed ? 'text-green-400' : 'text-orange-400'}`}>
            {passed ? 'Challenge Complete!' : 'Keep Practicing!'}
          </h2>
          
          <p className="text-muted-foreground mb-6">
            {passed 
              ? 'Your Chinese web development vocabulary knowledge is excellent!' 
              : 'Practice more and you will pass next time!'
            }
          </p>
          
          <div className="text-6xl font-bold text-foreground mb-8">
            {finalScore}%
          </div>
          
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="p-4 rounded-xl bg-background/50">
              <div className="text-2xl font-bold text-primary-400">{score}</div>
              <div className="text-sm text-muted-foreground">Correct</div>
            </div>
            <div className="p-4 rounded-xl bg-background/50">
              <div className="text-2xl font-bold text-accent-400">{questions.length - score}</div>
              <div className="text-sm text-muted-foreground">Incorrect</div>
            </div>
            <div className="p-4 rounded-xl bg-background/50">
              <div className="text-2xl font-bold text-orange-400">+{finalScore * 3}</div>
              <div className="text-sm text-muted-foreground">XP Earned</div>
            </div>
          </div>
          
          <button
            onClick={handleRestart}
            className="px-8 py-3 rounded-xl font-medium bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/30"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={handleRestart}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-muted transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Back to Settings</span>
        </button>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/20 border border-green-500/30">
            <span className="text-green-400 font-bold">{score}</span>
            <span className="text-sm text-muted-foreground">Correct</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-500/20 border border-primary-500/30">
            <span className="text-primary-400 font-bold">{questions.length - score}</span>
            <span className="text-sm text-muted-foreground">Incorrect</span>
          </div>
        </div>
      </div>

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

      <div>
        <div className="flex justify-between text-sm mb-2">
          <span className="text-foreground font-medium">Challenge Progress</span>
          <span className="text-primary-400 font-bold">{Math.round(((currentIndex + 1) / questions.length) * 100)}%</span>
        </div>
        <div className="h-3 rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};
