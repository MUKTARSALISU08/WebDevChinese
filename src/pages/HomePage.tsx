import { useStore } from '../store/useStore';
import { ProgressBar } from '../components/ProgressBar';

interface HomePageProps {
  onStartLearning: () => void;
}

export const HomePage = ({ onStartLearning }: HomePageProps) => {
  const { progress, getProgressStats } = useStore();
  const stats = getProgressStats();

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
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
          <div className="text-3xl font-bold text-green-400 mb-1">{stats.completedLessonsCount}</div>
          <div className="text-sm text-muted-foreground">Lessons Done</div>
        </div>

        <div className="group p-6 rounded-2xl bg-gradient-to-br from-accent-500/10 to-purple-500/10 border border-accent-500/20 hover:border-accent-500/40 hover:shadow-lg hover:shadow-accent-500/20 transition-all duration-300 transform hover:scale-105 cursor-default">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-accent-500/20 group-hover:bg-accent-500/30 transition-all duration-300">
              <svg className="w-6 h-6 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-bold text-accent-400 mb-1">{stats.masteredCount}</div>
          <div className="text-sm text-muted-foreground">Words Seen</div>
        </div>
      </div>

      {/* Your Progress Section */}
      <div className="group p-6 lg:p-8 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20 hover:border-primary-500/40 transition-all duration-300">
        <h2 className="text-2xl font-bold text-foreground mb-2">Your Progress</h2>
        <p className="text-muted-foreground mb-6">
          You've completed {stats.completedLessonsCount} out of {stats.totalLessons} lessons ({stats.masteredCount} words seen).
        </p>
        
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-foreground font-medium">Total Completion</span>
              <span className="text-primary-400 font-bold">{stats.progressPercent}%</span>
            </div>
            <ProgressBar progress={stats.progressPercent} size="lg" />
          </div>
        </div>

        <div className="mt-6">
          <button
            onClick={onStartLearning}
            className="group px-8 py-4 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-300 transform hover:scale-105"
          >
            Continue Learning
            <svg className="inline-block w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>

      {/* Word of the Day */}
      <div className="group p-6 lg:p-8 rounded-2xl bg-gradient-to-br from-accent-500/10 to-primary-500/10 border border-accent-500/20 hover:border-accent-500/40 transition-all duration-300">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-accent-500/20">
            <svg className="w-6 h-6 text-accent-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Word of the Day</h2>
            <p className="text-sm text-muted-foreground">Start your day with a new word</p>
          </div>
        </div>
        
        <div className="text-center py-8">
          <div className="text-6xl sm:text-7xl font-bold text-foreground mb-4 animate-fade-in hover:text-primary-400 transition-colors duration-300 cursor-default">网站</div>
          <div className="text-xl sm:text-2xl text-primary-400 mb-2 font-medium">wǎng zhàn</div>
          <div className="text-lg text-muted-foreground">Website</div>
        </div>
      </div>
    </div>
  );
};
