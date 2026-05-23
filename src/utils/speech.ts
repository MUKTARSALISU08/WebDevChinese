export const speak = (text: string, lang: string = 'zh-CN', rate: number = 0.8) => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    // Try to get a better Chinese voice
    const voices = window.speechSynthesis.getVoices();
    const chineseVoice = voices.find(voice => 
      voice.lang.includes('zh-CN') || 
      voice.lang.includes('zh-HK') || 
      voice.lang.includes('zh-TW')
    );
    
    if (chineseVoice) {
      utterance.voice = chineseVoice;
    }
    
    window.speechSynthesis.speak(utterance);
  }
};

export const speakPinyin = (pinyin: string) => {
  speak(pinyin, 'zh-CN', 0.7);
};

export const speakChinese = (chinese: string) => {
  speak(chinese, 'zh-CN', 0.85);
};

export const speakEnglish = (english: string) => {
  speak(english, 'en-US', 0.9);
};

export const speakSentence = (text: string, lang: 'chinese' | 'pinyin' | 'english') => {
  switch (lang) {
    case 'chinese':
      speakChinese(text);
      break;
    case 'pinyin':
      speakPinyin(text);
      break;
    case 'english':
      speakEnglish(text);
      break;
  }
};
