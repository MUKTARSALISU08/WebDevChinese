import { useState, useMemo } from 'react';
import { vocabulary } from '../data/vocabulary';
import { speakChinese, speakEnglish } from '../utils/speech';
import { VocabularyItem } from '../data/vocabulary';

export const SearchPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredWords = useMemo(() => {
    if (!searchTerm.trim()) return [];
    
    const term = searchTerm.toLowerCase();
    return vocabulary.filter(word => 
      word.chinese.includes(searchTerm) ||
      word.pinyin.toLowerCase().includes(term) ||
      word.english.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'hard': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'Easy';
      case 'medium': return 'Medium';
      case 'hard': return 'Hard';
      default: return difficulty;
    }
  };

  const renderWordCard = (word: VocabularyItem) => (
    <div 
      key={word.id} 
      className="group p-6 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20 hover:border-primary-500/40 hover:shadow-lg hover:shadow-primary-500/20 transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <span className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${getDifficultyColor(word.difficulty)}`}>
          {getDifficultyLabel(word.difficulty)}
        </span>
      </div>
      
      <div className="flex items-center gap-4 mb-4">
        <span className="text-4xl font-bold text-foreground">{word.chinese}</span>
      </div>
      
      <p className="text-lg text-primary-400 font-medium mb-2">{word.pinyin}</p>
      
      <p className="text-lg text-muted-foreground mb-4">{word.english}</p>
      
      <div className="flex items-center gap-3">
        <button
          onClick={() => speakChinese(word.chinese)}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary-500/20 hover:bg-primary-500/30 text-primary-400 font-medium transition-all duration-300"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
          Listen
        </button>
        <button
          onClick={() => speakEnglish(word.english)}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-secondary hover:bg-muted text-foreground font-medium transition-all duration-300"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
          English
        </button>
      </div>

      {word.sentences && word.sentences.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Examples</span>
          </div>
          <div className="space-y-2">
            {word.sentences.map((sentence, index) => (
              <div key={index} className="flex items-start justify-between gap-3 p-3 rounded-lg bg-background/50">
                <div className="flex-1">
                  <p className="text-sm text-foreground">{sentence.chinese}</p>
                  <p className="text-xs text-muted-foreground">{sentence.pinyin}</p>
                  <p className="text-xs text-primary-400">{sentence.english}</p>
                </div>
                <button
                  onClick={() => speakChinese(sentence.chinese)}
                  className="p-2 rounded-full bg-primary-500/10 hover:bg-primary-500/20 transition-all duration-300"
                >
                  <svg className="w-4 h-4 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Search</h1>
        <p className="text-muted-foreground">Search for vocabulary words in English, Pinyin, or Chinese</p>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="relative">
          <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search in English, Pinyin, or Chinese..."
            className="w-full pl-12 pr-4 py-4 rounded-xl bg-background border border-border focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-300 text-lg"
          />
        </div>
      </div>

      {searchTerm && (
        <div className="text-center mb-4">
          <p className="text-muted-foreground">
            Found <span className="text-primary-400 font-semibold">{filteredWords.length}</span> results
          </p>
        </div>
      )}

      {!searchTerm ? (
        <div className="text-center py-20">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary-500/10 flex items-center justify-center">
            <svg className="w-10 h-10 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Start Searching</h2>
          <p className="text-muted-foreground">Enter a word above to find vocabulary</p>
        </div>
      ) : filteredWords.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
            <svg className="w-10 h-10 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-2">No Results Found</h2>
          <p className="text-muted-foreground">Try searching with different keywords</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredWords.map(renderWordCard)}
        </div>
      )}
    </div>
  );
};
