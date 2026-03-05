import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { Question } from '../types';

interface QuestionCardProps {
  question: Question;
}

export function QuestionCard({ question }: QuestionCardProps) {
  const { t } = useTranslation();

  return (
    <div className="card question-card">
      <div className="question-header">
        <span className={`tag tag-${question.difficulty}`}>
          {t(`questions.${question.difficulty}`)}
        </span>
        <span className="category">{question.category}</span>
      </div>
      <h3 className="question-title">{question.question}</h3>
      <div className="question-footer">
        <Link to={`/questions/${question.id}`} className="btn-primary">
          {t('common.view')}
        </Link>
      </div>
    </div>
  );
}
