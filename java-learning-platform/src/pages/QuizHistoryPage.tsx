import { useLiveQuery } from 'dexie-react-hooks';
import { useTranslation } from 'react-i18next';
import { QuizResultService } from '../services/quizResultService';
import { Link } from 'react-router-dom';

export function QuizHistoryPage() {
  const { t } = useTranslation();
  const results = useLiveQuery(() => QuizResultService.getRecentResults(20));

  if (!results) {
    return <div className="loading">{t('common.loading')}</div>;
  }

  return (
    <div className="quiz-history-page">
      <div className="page-header">
        <h1>{t('quiz.history')}</h1>
        <p className="text-muted">Your past quiz attempts</p>
      </div>

      {results.length === 0 ? (
        <div className="empty-state mt-lg">
          <p>{t('quiz.noHistory')}</p>
          <Link to="/quiz" className="btn-primary mt-md">{t('quiz.firstQuiz')}</Link>
        </div>
      ) : (
        <div className="history-list mt-lg">
          {results.map(result => {
            const percentage = Math.round((result.score / result.totalQuestions) * 100);
            return (
              <div key={result.id} className="card history-item">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="history-date">
                      {new Date(result.completedAt).toLocaleString()}
                    </p>
                    <p className="text-muted">
                      {result.score}/{result.totalQuestions} {t('quiz.correctAnswers')}
                      {result.timeSpent && ` • ${Math.floor(result.timeSpent / 60)}m ${result.timeSpent % 60}s`}
                    </p>
                  </div>
                  <div className={`score-badge ${percentage >= 70 ? 'success' : percentage >= 50 ? 'warning' : 'danger'}`}>
                    {percentage}%
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
