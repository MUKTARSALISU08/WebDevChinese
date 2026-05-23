import { useStore } from '../store/useStore';
import { ProgressBar } from '../components/ProgressBar';
import { getVocabularyByLesson } from '../data/vocabulary';

export const StatsPage = () => {
  const { progress, getProgressStats } = useStore();
  const stats = getProgressStats();

  const getAverageScore = () => {
    if (progress.quizScores.length === 0) return 0;
    const total = progress.quizScores.reduce((sum, score) => sum + score.score, 0);
    return Math.round(total / progress.quizScores.length);
  };

  const getLessonDetails = () => {
    const lessons = [];
    for (let i = 1; i <= 10; i++) {
      const words = getVocabularyByLesson(i);
      const masteredCount = words.filter(w => progress.masteredWords.includes(w.id)).length;
      const isCompleted = progress.completedLessons.includes(i);
      const lessonScore = progress.quizScores.find(s => s.lesson === i);
      
      lessons.push({
        lesson: i,
        totalWords: words.length,
        masteredCount,
        isCompleted,
        score: lessonScore?.score || 0,
      });
    }
    return lessons;
  };

  const averageScore = getAverageScore();
  const lessonDetails = getLessonDetails();

  const achievements = [
    { id: 1, title: 'Beginner', description: 'Complete your first lesson', unlocked: stats.completedLessonsCount >= 1, xp: 50 },
    { id: 2, title: 'Vocabulary Master', description: 'Master 50 vocabulary words', unlocked: stats.masteredCount >= 50, xp: 100 },
    { id: 3, title: 'Streak Starter', description: 'Study for 7 consecutive days', unlocked: progress.streak >= 7, xp: 150 },
    { id: 4, title: 'Graduate', description: 'Complete all lessons', unlocked: stats.completedLessonsCount >= 10, xp: 200 },
    { id: 5, title: 'Perfect Score', description: 'Get 100% on a quiz', unlocked: progress.quizScores.some(s => s.score === 100), xp: 150 },
    { id: 6, title: 'Legend', description: 'Master all 100 words', unlocked: stats.masteredCount >= 100, xp: 300 },
  ];

  return (
    <div className="space-y-6 lg:space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Statistics</h1>
        <p className="text-muted-foreground">Track your learning progress and achievements</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <div className="group p-6 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20 hover:border-primary-500/40 hover:shadow-lg hover:shadow-primary-500/20 transition-all duration-300 transform hover:scale-105 cursor-default">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-primary-500/20 group-hover:bg-primary-500/30 transition-all duration-300">
              <svg className="w-6 h-6 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-bold text-primary-400 mb-1">{progress.xp}</div>
          <div className="text-sm text-muted-foreground">Total XP</div>
        </div>

        <div className="group p-6 rounded-2xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 hover:border-green-500/40 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300 transform hover:scale-105 cursor-default">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-green-500/20 group-hover:bg-green-500/30 transition-all duration-300">
              <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-bold text-green-400 mb-1">{stats.masteredCount}</div>
          <div className="text-sm text-muted-foreground">Words Mastered</div>
        </div>

        <div className="group p-6 rounded-2xl bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/20 hover:border-orange-500/40 hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300 transform hover:scale-105 cursor-default">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-orange-500/20 group-hover:bg-orange-500/30 transition-all duration-300">
              <svg className="w-6 h-6 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.59-.591-.63-.718-.63-1.047V3.75a1 1 0 00-.975-.999c-.387.006-.717.01-.968.024z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-bold text-orange-400 mb-1">{progress.streak}</div>
          <div className="text-sm text-muted-foreground">Day Streak</div>
        </div>

        <div className="group p-6 rounded-2xl bg-gradient-to-br from-accent-500/10 to-purple-500/10 border border-accent-500/20 hover:border-accent-500/40 hover:shadow-lg hover:shadow-accent-500/20 transition-all duration-300 transform hover:scale-105 cursor-default">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-accent-500/20 group-hover:bg-accent-500/30 transition-all duration-300">
              <svg className="w-6 h-6 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-bold text-accent-400 mb-1">{averageScore}%</div>
          <div className="text-sm text-muted-foreground">Average Score</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
        <div className="group p-6 lg:p-8 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20 hover:border-primary-500/40 transition-all duration-300">
          <h2 className="text-xl font-bold text-foreground mb-6">Learning Progress</h2>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-foreground font-medium">Lessons Completed</span>
                <span className="text-primary-400 font-bold">{stats.completedLessonsCount}/{stats.totalLessons}</span>
              </div>
              <ProgressBar progress={stats.progressPercent} size="lg" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-foreground font-medium">Words Mastered</span>
                <span className="text-green-400 font-bold">{stats.masteredCount}/{stats.totalWords}</span>
              </div>
              <ProgressBar progress={stats.wordProgressPercent} size="lg" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-foreground font-medium">Average Quiz Score</span>
                <span className="text-accent-400 font-bold">{averageScore}%</span>
              </div>
              <ProgressBar progress={averageScore} size="lg" />
            </div>
          </div>
        </div>

        <div className="group p-6 lg:p-8 rounded-2xl bg-gradient-to-br from-accent-500/10 to-primary-500/10 border border-accent-500/20 hover:border-accent-500/40 transition-all duration-300">
          <h2 className="text-xl font-bold text-foreground mb-6">Achievements</h2>
          <div className="grid grid-cols-3 gap-4">
            {achievements.map(achievement => (
              <div
                key={achievement.id}
                className={`p-4 rounded-xl text-center transition-all duration-300 transform hover:scale-105 ${
                  achievement.unlocked
                    ? 'bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-primary-500/30 hover:border-primary-500/50'
                    : 'bg-secondary/50 border border-border opacity-50'
                }`}
              >
                <div className={`w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center transition-all duration-300 ${
                  achievement.unlocked 
                    ? 'bg-gradient-to-br from-primary-500 to-accent-500 shadow-lg shadow-primary-500/30' 
                    : 'bg-muted'
                }`}>
                  {achievement.unlocked ? (
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>
                <div className={`text-xs font-medium mb-1 ${achievement.unlocked ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {achievement.title}
                </div>
                <div className="text-xs text-muted-foreground">{achievement.xp} XP</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 lg:p-8 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20">
        <h2 className="text-xl font-bold text-foreground mb-6">Lesson Details</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-border">
                <th className="pb-4 font-medium text-foreground">Lesson</th>
                <th className="pb-4 font-medium text-foreground">Words Mastered</th>
                <th className="pb-4 font-medium text-foreground">Quiz Score</th>
                <th className="pb-4 font-medium text-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {lessonDetails.map(lesson => (
                <tr key={lesson.lesson} className="border-b border-border/50 last:border-b-0 hover:bg-secondary/30 transition-colors">
                  <td className="py-4">
                    <span className="font-medium text-foreground">Lesson {lesson.lesson}</span>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-32 h-2 rounded-full bg-secondary overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
                          style={{ width: `${(lesson.masteredCount / lesson.totalWords) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {lesson.masteredCount}/{lesson.totalWords}
                      </span>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className={`font-medium ${
                      lesson.score >= 80 ? 'text-green-400' :
                      lesson.score >= 60 ? 'text-yellow-400' :
                      lesson.score > 0 ? 'text-red-400' : 'text-muted-foreground'
                    }`}>
                      {lesson.score > 0 ? `${lesson.score}%` : '-'}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                      lesson.isCompleted 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-secondary text-muted-foreground'
                    }`}>
                      {lesson.isCompleted ? (
                        <>
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Completed
                        </>
                      ) : (
                        'In Progress'
                      )}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
