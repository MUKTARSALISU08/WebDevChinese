import { VocabularyItem } from '../data/vocabulary';

export type QuizType = 'multiple-choice' | 'match-pinyin' | 'true-false';

export interface QuizQuestion {
  id: string;
  type: QuizType;
  question: string;
  options: string[];
  correctAnswer: string | boolean;
  word: VocabularyItem;
  displayedMeaning?: string;
}

const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const pickDistractors = (correct: string, pool: string[], count: number): string[] => {
  const others = pool.filter(o => o !== correct);
  return shuffleArray(others).slice(0, count);
};

export const buildQuestions = (wordPool: VocabularyItem[], count: number): QuizQuestion[] => {
  const shuffled = shuffleArray(wordPool);
  const selected = shuffled.slice(0, count);
  const allEnglish = wordPool.map(w => w.english);
  const allPinyin = wordPool.map(w => w.pinyin);

  return selected.map(word => {
    const types: QuizType[] = ['multiple-choice', 'match-pinyin', 'true-false'];
    const type = types[Math.floor(Math.random() * types.length)];
    
    switch (type) {
      case 'multiple-choice': {
        const distractors = pickDistractors(word.english, allEnglish, 3);
        const options = shuffleArray([word.english, ...distractors]);
        return {
          id: `${word.id}-mc`,
          type: 'multiple-choice',
          question: 'What does this mean in English?',
          options,
          correctAnswer: word.english,
          word,
        };
      }
      case 'match-pinyin': {
        const distractors = pickDistractors(word.pinyin, allPinyin, 3);
        const options = shuffleArray([word.pinyin, ...distractors]);
        return {
          id: `${word.id}-mp`,
          type: 'match-pinyin',
          question: 'Select the correct pinyin',
          options,
          correctAnswer: word.pinyin,
          word,
        };
      }
      case 'true-false': {
        const isTrue = Math.random() > 0.5;
        let displayedMeaning: string;
        if (isTrue) {
          displayedMeaning = word.english;
        } else {
          const others = wordPool.filter(w => w.english !== word.english);
          displayedMeaning = shuffleArray(others)[0].english;
        }
        return {
          id: `${word.id}-tf`,
          type: 'true-false',
          question: `Does it mean: "${displayedMeaning}"?`,
          options: ['True', 'False'],
          correctAnswer: isTrue,
          word,
          displayedMeaning,
        };
      }
      default: {
        const distractors = pickDistractors(word.english, allEnglish, 3);
        const options = shuffleArray([word.english, ...distractors]);
        return {
          id: `${word.id}-mc`,
          type: 'multiple-choice',
          question: 'What does this mean in English?',
          options,
          correctAnswer: word.english,
          word,
        };
      }
    }
  });
};

export const generateQuiz = (words: VocabularyItem[], questionCount: number = 5): QuizQuestion[] => {
  return buildQuestions(words, questionCount);
};

export const generateGlobalQuiz = (
  words: VocabularyItem[],
  questionCount: number = 10,
  difficulty: 'easy' | 'medium' | 'hard' = 'medium'
): QuizQuestion[] => {
  const filteredWords = words.filter(w => {
    if (difficulty === 'easy') return w.difficulty === 'easy';
    if (difficulty === 'hard') return w.difficulty === 'hard';
    return true;
  });
  
  return buildQuestions(filteredWords, questionCount);
};
