import { useState } from 'react';
import { VocabularyItem } from '../data/vocabulary';
import { speakChinese } from '../utils/speech';

interface WordCardProps {
  word: VocabularyItem;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onMastered: () => void;
  isMastered?: boolean;
}

export const WordCard = ({ word, isFavorite, onToggleFavorite, onMastered, isMastered }: WordCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'hard': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const handleCardClick = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="rounded-2xl overflow-hidden">
      {/* Audio Button and Favorite - outside the flip card */}
      <div className="bg-background border border-border rounded-t-2xl flex items-center justify-end gap-3 p-4">
        <button
          onClick={() => speakChinese(word.chinese)}
          className="p-2 rounded-full bg-primary-500/10 hover:bg-primary-500/20 transition-all duration-300"
          title="Play pronunciation"
        >
          <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          className={`p-2 rounded-lg transition-all ${
            isFavorite
              ? 'bg-red-500/20 text-red-400'
              : 'bg-secondary hover:bg-muted'
          }`}
        >
          <svg className="w-5 h-5" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* 3D Flip Card Container */}
      <div 
        className="relative w-full h-[350px] sm:h-[400px] cursor-pointer perspective-1000"
        onClick={handleCardClick}
      >
        {/* Card Inner - handles the flip */}
        <div 
          className={`relative w-full h-full transition-transform duration-500 transform-style-preserve-3d ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front of Card */}
          <div className="absolute inset-0 bg-background border border-t-0 border-border rounded-b-2xl p-8 lg:p-12 flex flex-col items-center justify-center backface-hidden">
            <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-semibold border ${getDifficultyColor(word.difficulty)}`}>
              {word.difficulty.charAt(0).toUpperCase() + word.difficulty.slice(1)}
            </div>
            
            <h2 className="text-6xl lg:text-7xl font-bold text-foreground mb-4 tracking-wide">
              {word.chinese}
            </h2>
            <p className="text-xl lg:text-2xl text-primary-400 font-medium mb-8">
              {word.pinyin}
            </p>
            
            {/* Click to flip hint (not a button) */}
            <span className="text-sm text-muted-foreground flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Click to flip
            </span>
          </div>

          {/* Back of Card */}
          <div className="absolute inset-0 bg-background border border-t-0 border-border rounded-b-2xl p-8 lg:p-12 backface-hidden rotate-y-180 overflow-y-auto">
            {/* English Translation and Pinyin */}
            <div className="text-center mb-8">
              <h3 className="text-3xl lg:text-4xl font-bold text-primary-400 mb-2">
                {word.english}
              </h3>
              <p className="text-lg text-foreground">{word.pinyin}</p>
            </div>

            {/* Examples Section */}
            {word.sentences && word.sentences.length > 0 && (
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Examples</span>
                </div>
                
                <div className="space-y-4">
                  {word.sentences.map((sentence, index) => (
                    <div key={index} className="p-4 rounded-xl bg-secondary/30 border border-border">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 space-y-2">
                          <p className="text-foreground font-medium">{sentence.chinese}</p>
                          <p className="text-sm text-muted-foreground">{sentence.pinyin}</p>
                          <p className="text-sm text-primary-400">{sentence.english}</p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            speakChinese(sentence.chinese);
                          }}
                          className="p-2 rounded-full bg-primary-500/10 hover:bg-primary-500/20 transition-all duration-300 flex-shrink-0"
                        >
                          <svg className="w-4 h-4 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Word + Pinyin at Bottom */}
            <div className="text-center pt-6 border-t border-border">
              <span className="text-2xl font-bold text-foreground mr-2">{word.chinese}</span>
              <span className="text-lg text-primary-400">{word.pinyin}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mark as Mastered Button - outside the flip card */}
      <div className="bg-background border border-t-0 border-border rounded-b-2xl px-8 py-4">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onMastered();
          }}
          disabled={isMastered}
          className={`w-full py-3 rounded-xl font-semibold transition-all ${
            isMastered
              ? 'bg-green-500/20 text-green-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/30 hover:shadow-xl'
          }`}
        >
          {isMastered ? 'Mastered' : 'Mark as Mastered'}
        </button>
      </div>
    </div>
  );
};
