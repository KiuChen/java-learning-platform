import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { QuizResultService } from '../services/quizResultService';
import { QuestionService } from '../services/questionService';
import type { QuizResult, Question } from '../types';

export function QuizResultPage() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const [result, setResult] = useState<QuizResult | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);

  useEffect(() => {
    if (id) {
      QuizResultService.getResult(id).then(async r => {
        if (r) {
          setResult(r);
          const questionPromises = r.answers.map(a => QuestionService.getById(a.questionId));
          const loadedQuestions = (await Promise.all(questionPromises)).filter(Boolean) as Question[];
          setQuestions(loadedQuestions);
        }
      });
    }
  }, [id]);

  if (!result) {
    return <div className="loading">{t('common.loading')}</div>;
  }

  const percentage = Math.round((result.score / result.totalQuestions) * 100);

  const getResultMessage = () => {
    if (percentage >= 80) return t('quiz.excellent');
    if (percentage >= 70) return t('quiz.goodJob');
    if (percentage >= 50) return t('quiz.keepPracticing');
    return t('quiz.needMoreStudy');
  };

  return (
    <div className="quiz-result-page">
      <div className="page-header text-center">
        <h1>{t('quiz.quizComplete')}</h1>
      </div>

      <div className="result-summary card mt-lg text-center">
        <div className="score-circle">
          <span className="score-number">{percentage}%</span>
        </div>
        <p className="score-text mt-md">
          {t('quiz.yourScore')} {result.score} {t('quiz.of')} {result.totalQuestions}
        </p>
        {result.timeSpent && (
          <p className="text-muted">{t('quiz.time')}: {Math.floor(result.timeSpent / 60)}m {result.timeSpent % 60}s</p>
        )}
        <p className={`result-message mt-md ${percentage >= 70 ? 'text-success' : 'text-danger'}`}>
          {getResultMessage()}
        </p>
      </div>

      <div className="result-breakdown mt-lg">
        <h3>{t('quiz.questionBreakdown')}</h3>
        {questions.map((question, index) => {
          const answer = result.answers.find(a => a.questionId === question.id);
          return (
            <div key={question.id} className="card mt-sm">
              <div className="flex justify-between items-center">
                <span>Q{index + 1}: {question.question.substring(0, 50)}...</span>
                <span className={answer?.isCorrect ? 'text-success' : 'text-danger'}>
                  {answer?.isCorrect ? '✓ ' + t('quiz.correct') : '✗ ' + t('quiz.incorrect')}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="form-actions mt-lg text-center">
        <Link to="/quiz" className="btn-primary">{t('quiz.takeAnotherQuiz')}</Link>
        <Link to="/quiz/history" className="btn-outline">{t('quiz.history')}</Link>
      </div>
    </div>
  );
}
