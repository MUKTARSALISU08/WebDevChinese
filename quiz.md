# Quiz System — How It Works

A deep-dive into how the lesson quiz and challenge quiz are built, so you can apply the same patterns to any quiz-based app.

---

## Overview

There is **one shared quiz engine** (`quiz.tsx`) that handles both modes. The only difference is *where the word pool comes from* and *how many questions are asked*.

```
/quiz/:lessonId        → Lesson Quiz   (10 words from one lesson, 5 questions)
/quiz/random           → Challenge     (all 100 words, 10 questions)
/quiz/timed            → Challenge     (all 100 words, 10 questions)
/quiz/full             → Challenge     (all 100 words, 10 questions)
```

The route parameter decides everything:

```typescript
const lessonId = parseInt(lessonIdStr, 10);
const isChallenge = lessonIdStr === "random" || isNaN(lessonId) || lessonId < 1;

const questionCount = isChallenge ? 10 : 5;
const wordPool = isChallenge ? vocabulary : getLessonWords(lessonId);
```

---

## Part 1 — Lesson Quiz

### Entry point

After a user finishes all 10 flashcards in a lesson (`lesson-detail.tsx`), the app calls `markLessonComplete(lessonId)` then navigates to `/quiz/:lessonId`. Only words from that lesson form the question pool.

### How questions are built — `buildQuestions()`

```typescript
function buildQuestions(wordPool, count): Question[] {
  const shuffled = shuffle(wordPool);          // randomise the pool
  const selected = shuffled.slice(0, count);   // take only what we need

  return selected.map(word => {
    // randomly pick one of three question types for every word
    const type = randomFrom(["multiple-choice", "match-pinyin", "true-false"]);
    return makeQuestion(type, word);
  });
}
```

Each call to `buildQuestions` produces a **fresh, randomised set** — so retrying a quiz gives different questions every time.

---

## Question Types

### 1. Multiple Choice — "What does this mean in English?"

```
Chinese character shown large on screen
┌─────────────┐ ┌─────────────┐
│  Browser    │ │  Database   │
├─────────────┤ ├─────────────┤
│  Network    │ │  Password   │
└─────────────┘ └─────────────┘
```

**How it's built:**
- Correct answer = the word's English translation
- 3 distractors = English translations picked randomly from the **full 100-word vocabulary** (never the correct answer)
- All 4 options are shuffled before display

```typescript
const allEnglish = vocabulary.map(w => w.english);
const distractors = pickDistractors(word.english, allEnglish, 3);
const options = shuffle([word.english, ...distractors]);
// answer = word.english
```

---

### 2. Match Pinyin — "Select the correct pinyin"

```
Chinese character shown large on screen
┌──────────────┐ ┌──────────────┐
│ liú lǎn qì  │ │  fú wù qì   │
├──────────────┤ ├──────────────┤
│  wǎng zhàn  │ │  dēng lù    │
└──────────────┘ └──────────────┘
```

**How it's built:**
- Same structure as multiple choice, but the pool is **pinyin strings** instead of English
- 3 distractor pinyins are pulled from the full vocabulary
- The user reads the Chinese character and picks the matching romanisation

```typescript
const allPinyin = vocabulary.map(w => w.pinyin);
const distractors = pickDistractors(word.pinyin, allPinyin, 3);
const options = shuffle([word.pinyin, ...distractors]);
// answer = word.pinyin
```

---

### 3. True / False — "Does it mean X?"

```
Chinese character shown large on screen

  Does it mean: "Browser"?

    ┌────────┐    ┌────────┐
    │  True  │    │ False  │
    └────────┘    └────────┘
```

**How it's built:**
- A coin flip (`Math.random() > 0.5`) decides whether the displayed meaning is correct or not
- If **true**: `displayedMeaning = word.english` (correct match)
- If **false**: pick *any other* word's English meaning (guaranteed wrong)
- `answer` is stored as `true` or `false` (boolean)
- The two buttons map `"True" → true` and `"False" → false` for comparison

```typescript
const isTrue = Math.random() > 0.5;
if (isTrue) {
  displayedMeaning = word.english;
} else {
  const others = vocabulary.filter(w => w.english !== word.english);
  displayedMeaning = shuffle(others)[0].english;
}
// answer = isTrue  (a boolean)
```

---

## The `pickDistractors()` Helper

Used by both multiple-choice and match-pinyin to build wrong answers:

```typescript
function pickDistractors(correct: string, pool: string[], count: number): string[] {
  const others = pool.filter(o => o !== correct);  // exclude correct answer
  return shuffle(others).slice(0, count);           // pick N random wrong answers
}
```

This ensures the correct answer is never accidentally included as a distractor.

---

## Answering a Question — `handleAnswer()`

```typescript
const handleAnswer = (answer: string | boolean) => {
  if (selectedAnswer !== null) return;   // prevent double-clicking

  setSelectedAnswer(answer);
  const correct = answer === currentQ.answer;
  setIsCorrect(correct);

  if (correct) {
    setScore(prev => prev + 1);
  } else {
    // add to "needs review" list in global state
    updateState(s => ({
      ...s,
      reviewMistakes: [...new Set([...s.reviewMistakes, word.id])],
    }));
  }
  scoreRef.current = newScore;   // ref prevents stale closure on Continue
};
```

Key points:
- **Once answered, all buttons are disabled** (`disabled={selectedAnswer !== null}`)
- Wrong answers are recorded in `state.reviewMistakes` for the Stats page
- A **ref** (`scoreRef`) is used alongside state because the `handleContinue` function would see a stale `score` value if it only read from state — the ref is always current

---

## Visual Feedback After Answering

Once `selectedAnswer` is set, a **feedback bar slides up from the bottom**:

```
┌─────────────────────────────────────────────────────┐
│  ✓  Correct!                              [ Next → ] │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│  ✗  Incorrect   Correct answer: Browser   [ Next → ] │
└─────────────────────────────────────────────────────┘
```

Button colours also change immediately:
- Selected correct answer → **green**
- Selected wrong answer → **red**
- The correct answer (if you were wrong) → also turns **green** so you learn it

```typescript
className={
  isSelected
    ? isCorrect
      ? "bg-emerald-500 ..."    // you picked this AND it was right
      : "bg-destructive ..."    // you picked this AND it was wrong
    : selectedAnswer !== null && isCorrectOption
      ? "bg-emerald-500 ..."    // you didn't pick this, but it was the right one
      : "bg-card ..."           // neutral / not yet answered
}
```

---

## Moving Between Questions — `handleContinue()`

```typescript
const handleContinue = () => {
  const finalScore = scoreRef.current;
  if (currentQIndex < questions.length - 1) {
    // more questions left — advance
    setCurrentQIndex(i => i + 1);
    setSelectedAnswer(null);    // reset selection
    setIsCorrect(null);         // reset feedback
  } else {
    finishQuiz(finalScore);     // last question — go to results
  }
};
```

---

## Finishing the Quiz — `finishQuiz()`

```typescript
const finishQuiz = (finalScore: number) => {
  setIsFinished(true);
  const percentage = Math.round((finalScore / questions.length) * 100);

  if (!isChallenge) saveQuizScore(lessonId, percentage);  // persist lesson score

  if (percentage === 100) {
    addXp(100);                   // perfect score bonus
    confetti({ ... });            // celebration animation
  } else {
    addXp(finalScore * 20);       // 20 XP per correct answer
  }
};
```

**XP formula:**
| Score | XP Earned |
|---|---|
| 0 / 5 | 0 XP |
| 1 / 5 | 20 XP |
| 2 / 5 | 40 XP |
| 3 / 5 | 60 XP |
| 4 / 5 | 80 XP |
| 5 / 5 (perfect) | 100 XP (bonus) |

---

## Results Screen

Shown when `isFinished === true`:

```
        [ Trophy icon ]
      Quiz Complete!
    You scored 80%

  ┌────────┬──────────┬──────────┐
  │   4    │    1     │   +80    │
  │Correct │Incorrect │ XP Earned│
  └────────┴──────────┴──────────┘

  [ Retry ]          [ Continue ]
```

**Retry** calls `buildQuestions()` again — a completely fresh randomised set.
**Continue** routes back to `/lessons` (lesson mode) or `/challenge` (challenge mode).

---

## Part 2 — Challenge Quiz

### The Challenge landing page (`challenge.tsx`)

The `Challenge` page is just a **menu screen** — it shows three cards and each card navigates to a different route when clicked:

```typescript
const modes = [
  { title: "Quick 10",    route: "/quiz/random",  questionCount: 10 },
  { title: "Time Attack", route: "/quiz/timed",   questionCount: 10 },
  { title: "Full Review", route: "/quiz/full",    questionCount: 10 },
];
```

All three routes pass through the same `Quiz` component. The shared detection logic:

```typescript
const isChallenge = lessonIdStr === "random" || isNaN(lessonId) || lessonId < 1;
```

Any non-numeric or out-of-range segment activates challenge mode.

### What changes in challenge mode

| | Lesson Quiz | Challenge Quiz |
|---|---|---|
| Word pool | 10 words from one lesson | All 100 words |
| Question count | 5 | 10 |
| Score saved | Yes (`saveQuizScore`) | No |
| After finishing | → `/lessons` | → `/challenge` |

Everything else — question types, feedback bar, XP, retry — is identical.

---

## State Management

All quiz-related state is local to the `Quiz` component (React `useState`). Nothing is stored in the global `AppStateContext` during a quiz session except:

| Action | Global state updated |
|---|---|
| Wrong answer | `reviewMistakes` array gets the word's id added |
| Quiz finished | `xp` increases via `addXp()` |
| Lesson quiz finished | `lessonQuizScores[lessonId]` updated via `saveQuizScore()` |

---

## Data Flow Diagram

```
User clicks "Start Quiz" on lesson-detail
        │
        ▼
  navigate to /quiz/:lessonId
        │
        ▼
  Quiz component mounts
  isChallenge = false
  wordPool = getLessonWords(lessonId)   ← 10 words
  questionCount = 5
        │
        ▼
  buildQuestions(wordPool, 5)
  ┌─ shuffle words
  ├─ pick 5 random words
  └─ for each: randomly pick question type
              ├─ multiple-choice → 1 correct + 3 distractor English options
              ├─ match-pinyin   → 1 correct + 3 distractor pinyin options
              └─ true-false     → coin flip correct/wrong meaning
        │
        ▼
  Render question 1 of 5
        │
   user picks answer
        │
        ├─ correct?  → score++, green feedback
        └─ wrong?    → red feedback, word added to reviewMistakes
        │
   user clicks Next → advance to question 2
        │
   ... repeat ...
        │
   Last question answered → finishQuiz()
        │
        ├─ saveQuizScore(lessonId, percentage)
        ├─ addXp(...)
        └─ if 100% → confetti()
        │
        ▼
  Results screen shown
  Retry → rebuild questions fresh
  Continue → navigate away
```

---

## Key Patterns to Reuse in Your Own App

### 1. Single engine, multiple modes
Route parameters decide the word pool and question count. One component handles everything.

### 2. `buildQuestions()` as a pure function
Takes a pool and count, returns a shuffled question array. Call it again for a free retry.

### 3. Score via ref + state
Use `useRef` to track running score in callbacks that would otherwise see stale closure values. Mirror it to `useState` for rendering only.

### 4. Disable after answer
Set `disabled={selectedAnswer !== null}` on all answer buttons immediately after the user picks — prevents double-submissions and accidental re-clicks.

### 5. Reveal the correct answer on wrong picks
When `selectedAnswer !== null && isCorrectOption`, highlight the right answer green. The user sees what the correct answer was without any extra UI.

### 6. Distractor pool = full dataset minus correct answer
`pool.filter(o => o !== correct)` then `shuffle + slice(0, N)`. Works for any property — English, pinyin, images, audio clips, etc.

### 7. Mistake tracking
On wrong answer, store the item's id in a persistent "needs review" list. Show it on a stats/progress page to close the learning loop.
