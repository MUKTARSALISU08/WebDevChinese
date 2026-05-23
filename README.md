# Chinese Web Dev Learning Hub 🎓

A modern, beautiful, and responsive web application for learning Chinese vocabulary. Built with React, TypeScript, and Tailwind CSS.

## 🌟 Features

- **Interactive Flashcards** - Learn Chinese characters with flip animations
- **Quiz Mode** - Test your knowledge with multiple-choice questions
- **Challenge Mode** - Complete timed challenges to earn XP
- **Progress Tracking** - Track your learning progress and streaks
- **Search Functionality** - Search vocabulary by English, Pinyin, or Chinese
- **Dark/Light Mode** - Toggle between themes for comfortable learning
- **Responsive Design** - Works seamlessly on mobile, tablet, and desktop

## 🛠️ Tech Stack

| Category         | Technology                         | Version |
| ---------------- | ---------------------------------- | ------- |
| Framework        | React                              | 18.x    |
| Language         | TypeScript                         | 5.x     |
| Styling          | Tailwind CSS                       | 3.x     |
| Build Tool       | Vite                               | 5.x     |
| Icons            | Lucide React                       | 0.x     |
| State Management | React Hooks (useState, useContext) | -       |
| Speech           | Web Speech API                     | -       |

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── LessonCard.tsx   # Lesson card component
│   ├── Navbar.tsx       # Navigation bar (desktop)
│   ├── ProgressBar.tsx  # Progress bar component
│   ├── QuizQuestion.tsx # Quiz question component
│   ├── Sidebar.tsx      # Sidebar navigation
│   └── WordCard.tsx     # Flashcard component
├── data/               # Static data
│   └── vocabulary.ts   # Chinese vocabulary database
├── hooks/              # Custom React hooks
│   └── useIsMobile.ts  # Responsive device detection
├── pages/              # Page components
│   ├── HomePage.tsx        # Home dashboard
│   ├── LessonsPage.tsx     # Lessons overview
│   ├── QuizChallengePage.tsx # Challenge mode
│   ├── QuizPage.tsx        # Quiz interface
│   ├── SearchPage.tsx      # Search functionality
│   └── StatsPage.tsx       # Statistics page
├── store/              # State management
│   └── useStore.ts     # Global state hook
├── utils/              # Utility functions
│   ├── quiz.ts         # Quiz generation logic
│   └── speech.ts       # Text-to-speech utilities
├── App.tsx             # Main application component
├── index.css           # Global styles
└── main.tsx            # Application entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd chinese-dev-hub
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

## 🎯 Usage

### Navigation

- **Home** - View your learning progress, daily streak, and recommended lessons
- **Lessons** - Browse all available lessons (1-10)
- **Challenge** - Take timed challenges to test your skills
- **Search** - Search vocabulary by English, Pinyin, or Chinese characters
- **Stats** - View detailed statistics on your learning journey

### Features

1. **Flashcards**: Click on cards to flip and reveal translations
2. **Quiz**: Answer multiple-choice questions to test your knowledge
3. **Speech**: Click the speaker icon to hear pronunciation
4. **Dark Mode**: Toggle between dark and light themes using the sun/moon icon

## 📊 Data Structure

### Vocabulary Item

```typescript
interface VocabularyItem {
  id: string;
  chinese: string;
  pinyin: string;
  english: string;
  difficulty: "easy" | "medium" | "hard";
  lesson: number;
  sentences?: {
    chinese: string;
    pinyin: string;
    english: string;
  }[];
}
```

### User Progress

```typescript
interface UserProgress {
  completedLessons: number[];
  masteredWords: string[];
  xp: number;
  streak: number;
  lastStudyDate: string;
  quizScores: { lesson: number; score: number; date: string }[];
  favorites: string[];
}
```

## 🎨 Design Principles

### Responsive Design

- **Mobile-First**: Base styles optimized for mobile devices
- **Breakpoints**:
  - `sm`: 640px (small tablets)
  - `md`: 768px (tablets, desktop sidebar appears)
  - `lg`: 1024px (large screens)
- **Flexible Layouts**: Grid and Flexbox for adaptive content

### Accessibility

- Semantic HTML structure
- Keyboard navigation support
- Screen reader compatible
- High contrast mode support

## 💡 Suggestions for Future Improvements

### Features to Add

1. **User Authentication**
   - Login/signup with Google/Facebook
   - Cloud synchronization of progress
   - Multi-device support

2. **Advanced Learning Features**
   - Spaced repetition algorithm
   - Personalized learning paths
   - AI-powered recommendations
   - Writing practice with stroke animation

3. **Social Features**
   - Leaderboards
   - Study groups
   - Friend challenges
   - Achievement badges

4. **Content Expansion**
   - More vocabulary (aim for 1000+ words)
   - Grammar lessons
   - Reading comprehension exercises
   - Listening comprehension with audio clips

5. **Gamification**
   - Badge system
   - Level progression
   - Daily rewards
   - Streak bonuses

6. **Performance Optimizations**
   - Lazy loading of components
   - Code splitting
   - Caching strategies
   - PWA support for offline use

7. **Internationalization**
   - Support for multiple languages
   - RTL language support

8. **Advanced Search**
   - Filter by difficulty, lesson, category
   - Advanced search operators
   - Save search queries

### Technical Improvements

1. **State Management**
   - Replace custom store with Redux Toolkit or Zustand
   - Add proper async state handling

2. **Testing**
   - Unit tests with Jest
   - Integration tests with React Testing Library
   - E2E tests with Cypress

3. **Type Safety**
   - Strict TypeScript configuration
   - Type guards for API responses
   - Schema validation with Zod

4. **CI/CD**
   - Automated testing pipeline
   - Continuous deployment
   - Performance monitoring

## 📝 License

This project is for educational purposes. Feel free to use and modify as needed.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

Author
Muktar Salisu Bulama

Happy Learning! 📚✨
