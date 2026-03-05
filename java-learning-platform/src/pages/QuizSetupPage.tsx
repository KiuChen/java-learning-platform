import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLiveQuery } from 'dexie-react-hooks';
import { QuizService, type QuizConfig } from '../services/quizService';
import { QuestionService } from '../services/questionService';
import type { Difficulty } from '../types';

export function QuizSetupPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [questionCount, setQuestionCount] = useState(5);
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty | ''>('');
  const [isLoading, setIsLoading] = useState(false);

  const categories = useLiveQuery(() => QuestionService.getCategories());

  const handleStartQuiz = async () => {
    setIsLoading(true);
    try {
      const config: QuizConfig = {
        questionCount,
        category: category || undefined,
        difficulty: difficulty || undefined
      };

      const quiz = await QuizService.createQuiz(config);
      navigate('/quiz/session', { state: { quizId: quiz.id } });
    } catch (error) {
      console.error('Failed to create quiz:', error);
      setIsLoading(false);
    }
  };

  return (
    <div className="quiz-setup-page">
      <div className="page-header">
        <h1>{t('quiz.title')}</h1>
        <p className="text-muted">{t('quiz.subtitle')}</p>
      </div>

      <div className="card mt-lg">
        <div className="form-group">
          <label htmlFor="questionCount">{t('quiz.questionCount')}</label>
          <select
            id="questionCount"
            value={questionCount}
            onChange={(e) => setQuestionCount(Number(e.target.value))}
          >
            <option value={5}>5 {t('quiz.question')}</option>
            <option value={10}>10 {t('quiz.question')}</option>
            <option value={15}>15 {t('quiz.question')}</option>
            <option value={20}>20 {t('quiz.question')}</option>
          </select>
        </div>

        <div className="form-group mt-md">
          <label htmlFor="category">{t('quiz.category')}</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">{t('questions.allCategories')}</option>
            {categories?.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="form-group mt-md">
          <label htmlFor="difficulty">{t('quiz.difficulty')}</label>
          <select
            id="difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as Difficulty | '')}
          >
            <option value="">{t('questions.allLevels')}</option>
            <option value="easy">{t('questions.easy')}</option>
            <option value="medium">{t('questions.medium')}</option>
            <option value="hard">{t('questions.hard')}</option>
          </select>
        </div>

        <div className="form-actions mt-lg">
          <button
            className="btn-primary"
            onClick={handleStartQuiz}
            disabled={isLoading}
          >
            {isLoading ? t('common.loading') : t('quiz.startQuiz')}
          </button>
          <Link to="/quiz/history" className="btn-outline">
            {t('quiz.history')}
          </Link>
        </div>
      </div>
    </div>
  );
}
