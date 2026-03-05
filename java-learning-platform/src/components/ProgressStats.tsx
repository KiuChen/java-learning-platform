interface ProgressStatsProps {
  stats: {
    questionsViewed: number;
    notesCreated: number;
    quizzesTaken: number;
    correctAnswers: number;
    totalAnswers: number;
    streak: number;
    averageScore: number;
  };
}

export function ProgressStats({ stats }: ProgressStatsProps) {
  return (
    <div className="progress-stats">
      <div className="stat-card">
        <span className="stat-value">{stats.streak}</span>
        <span className="stat-label">Day Streak</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{stats.questionsViewed}</span>
        <span className="stat-label">Questions Viewed</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{stats.notesCreated}</span>
        <span className="stat-label">Notes Created</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{stats.quizzesTaken}</span>
        <span className="stat-label">Quizzes Taken</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{stats.averageScore}%</span>
        <span className="stat-label">Average Score</span>
      </div>
    </div>
  );
}
