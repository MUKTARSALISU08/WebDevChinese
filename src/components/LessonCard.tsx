interface LessonCardProps {
  lesson: number;
  isCompleted: boolean;
  progress: number;
  onClick: () => void;
}

export const LessonCard = ({ lesson, isCompleted, progress, onClick }: LessonCardProps) => {
  const getLessonWords = () => {
    return lesson * 10;
  };

  return (
    <div
      onClick={onClick}
      className="relative rounded-2xl overflow-hidden cursor-pointer group transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${isCompleted ? 'from-green-500/20 to-emerald-500/20' : 'from-primary-500/20 to-accent-500/20'}`} />
      
      <div className="relative p-6 border border-border/50 rounded-2xl backdrop-blur-sm bg-background/80">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl font-bold ${isCompleted ? 'bg-green-500 text-white' : 'bg-gradient-to-br from-primary-500 to-accent-500 text-white'}`}>
            {lesson}
          </div>
          {isCompleted && (
            <div className="p-2 rounded-full bg-green-500/20">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </div>

        <h3 className="text-lg font-semibold text-foreground mb-2">第 {lesson} 课</h3>
        <p className="text-sm text-muted-foreground mb-4">学习 {getLessonWords() - 9} - {getLessonWords()} 个词汇</p>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>进度</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 rounded-full bg-secondary overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${isCompleted ? 'bg-green-500' : 'bg-gradient-to-r from-primary-500 to-accent-500'}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <button className={`mt-4 w-full py-2.5 rounded-xl font-medium transition-all ${isCompleted ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30' : 'bg-primary-500 hover:bg-primary-600 text-white shadow-lg shadow-primary-500/30'}`}>
          {isCompleted ? '复习课程' : '开始学习'}
        </button>
      </div>
    </div>
  );
};
