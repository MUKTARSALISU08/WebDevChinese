
import { QuizQuestion as QuizQuestionType } from '../utils/quiz';

interface QuizQuestionProps {
  question: QuizQuestionType;
  onAnswer: (answer: string) => void;
  onContinue: () => void;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: string | null;
  isCorrect: boolean | null;
}

export const QuizQuestion = ({ 
  question, 
  onAnswer, 
  onContinue,
  questionNumber, 
  totalQuestions,
  selectedAnswer,
  isCorrect
}: QuizQuestionProps) => {
  const showFeedback = selectedAnswer !== null;

  const handleSelectAnswer = (answer: string) => {
    if (showFeedback) return;
    onAnswer(answer);
  };

  const getOptionClass = (option: string) => {
    const base = 'p-4 rounded-xl font-medium text-center transition-all duration-300 border-2';
    
    if (!showFeedback) {
      return `${base} border-border bg-secondary hover:border-primary-500 hover:bg-primary-500/10`;
    }

    let isCorrectOption = false;
    if (question.type === 'true-false') {
      isCorrectOption = (option === 'True') === (question.correctAnswer as boolean);
    } else {
      isCorrectOption = option === question.correctAnswer;
    }

    if (option === selectedAnswer && isCorrectOption) {
      return `${base} border-green-500 bg-green-500/20 text-green-400`;
    }

    if (option === selectedAnswer && !isCorrectOption) {
      return `${base} border-red-500 bg-red-500/20 text-red-400`;
    }

    if (isCorrectOption && option !== selectedAnswer) {
      return `${base} border-green-500 bg-green-500/20 text-green-400`;
    }

    return `${base} border-border opacity-50`;
  };

  return (
    <div className="animate-slide-up">
      {/* Close button and progress */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => {}}
          className="p-2 rounded-full hover:bg-secondary transition-colors"
        >
          <svg className="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <span className="text-sm text-muted-foreground font-medium">
          {questionNumber} / {totalQuestions}
        </span>
      </div>

      {/* Progress bar */}
      <div className="mb-8">
        <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-300"
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* Main question area */}
      <div className="text-center mb-8">
        {/* Question text */}
        <p className="text-sm text-muted-foreground mb-6 uppercase tracking-wider">
          {question.question}
        </p>
        
        {/* Large Chinese character */}
        <h2 className="text-6xl lg:text-7xl font-bold text-foreground mb-4">
          {question.word.chinese}
        </h2>
        
        {/* Pinyin (only hide for match-pinyin questions) */}
        {question.type !== 'match-pinyin' && (
          <p className="text-lg text-primary-400">{question.word.pinyin}</p>
        )}
      </div>

      {/* Answer options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleSelectAnswer(option)}
            disabled={showFeedback}
            className={`${getOptionClass(option)} h-auto py-4 whitespace-normal`}
          >
            <span className="text-lg">{option}</span>
          </button>
        ))}
      </div>

      {/* Feedback bar */}
      {showFeedback && (
        <div className={`mt-6 p-4 md:p-6 rounded-xl ${
          isCorrect
            ? 'bg-green-500/10 border-l-4 border-green-500' 
            : 'bg-red-500/10 border-l-4 border-red-500'
        } animate-slide-up`}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {isCorrect ? (
                <>
                  <svg className="w-6 h-6 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-green-400 font-semibold">Correct!</span>
                </>
              ) : (
                <>
                  <svg className="w-6 h-6 text-red-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                    <span className="text-red-400 font-semibold">Incorrect</span>
                    <span className="text-muted-foreground text-sm">
                      Correct: {question.type === 'true-false' ? (question.correctAnswer ? 'True' : 'False') : question.correctAnswer}
                    </span>
                  </div>
                </>
              )}
            </div>
            <button
              onClick={onContinue}
              className={`w-full md:w-auto px-6 py-3 rounded-lg font-semibold text-lg ${
                isCorrect
                  ? 'bg-green-500 text-white hover:bg-green-600' 
                  : 'bg-red-500 text-white hover:bg-red-600'
              }`}
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
