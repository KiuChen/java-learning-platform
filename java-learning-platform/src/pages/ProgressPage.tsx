import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ProgressService } from '../services/progressService';
import { ProgressStats } from '../components/ProgressStats';

export function ProgressPage() {
  const { t } = useTranslation();
  const [stats, setStats] = useState({
    questionsViewed: 0,
    notesCreated: 0,
    quizzesTaken: 0,
    correctAnswers: 0,
    totalAnswers: 0,
    streak: 0,
    averageScore: 0
  });

  useEffect(() => {
    ProgressService.getStats().then(setStats);
  }, []);

  return (
    <div className="progress-page">
      <div className="page-header">
        <h1>{t('progress.title')}</h1>
        <p className="text-muted">{t('progress.subtitle')}</p>
      </div>

      <div className="streak-banner mt-lg">
        <div className="streak-flame">🔥</div>
        <div className="streak-info">
          <span className="streak-count">{stats.streak}</span>
          <span className="streak-label">{t('progress.dayStreak')}</span>
        </div>
        <p className="text-muted mt-sm">{t('progress.streakMessage')}</p>
      </div>

      <ProgressStats stats={stats} />

      {stats.totalAnswers > 0 && (
        <div className="performance-card card mt-lg">
          <h3>{t('progress.quizPerformance')}</h3>
          <div className="performance-bar mt-md">
            <div
              className="performance-fill"
              style={{ width: `${stats.averageScore}%` }}
            />
          </div>
          <div className="flex justify-between mt-sm text-muted">
            <span>0%</span>
            <span>{stats.averageScore}%</span>
            <span>100%</span>
          </div>
          <div className="mt-lg">
            <p><strong>{t('progress.totalQuestions')}:</strong> {stats.totalAnswers}</p>
            <p><strong>{t('progress.correctAnswers')}:</strong> {stats.correctAnswers}</p>
            <p><strong>{t('progress.incorrectAnswers')}:</strong> {stats.totalAnswers - stats.correctAnswers}</p>
          </div>
        </div>
      )}

      <div className="achievements mt-lg">
        <h3>{t('progress.achievements')}</h3>
        <div className="achievement-grid mt-md">
          <div className={`achievement ${stats.questionsViewed > 0 ? 'unlocked' : ''}`}>
            <span className="achievement-icon">📖</span>
            <span>{t('progress.firstQuestion')}</span>
          </div>
          <div className={`achievement ${stats.streak >= 3 ? 'unlocked' : ''}`}>
            <span className="achievement-icon">🔥</span>
            <span>{t('progress.threeDayStreak')}</span>
          </div>
          <div className={`achievement ${stats.notesCreated >= 5 ? 'unlocked' : ''}`}>
            <span className="achievement-icon">📝</span>
            <span>{t('progress.fiveNotes')}</span>
          </div>
          <div className={`achievement ${stats.quizzesTaken >= 5 ? 'unlocked' : ''}`}>
            <span className="achievement-icon">🧠</span>
            <span>{t('progress.fiveQuizzes')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
