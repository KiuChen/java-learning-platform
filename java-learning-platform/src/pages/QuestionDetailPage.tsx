import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { QuestionService } from '../services/questionService';
import { ProgressService } from '../services/progressService';
import type { Question } from '../types';

export function QuestionDetailPage() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const [question, setQuestion] = useState<Question | null>(null);
  const [relatedQuestions, setRelatedQuestions] = useState<Question[]>([]);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    if (id) {
      QuestionService.getById(id).then(q => {
        if (q) {
          setQuestion(q);
          ProgressService.incrementQuestionsViewed();
          ProgressService.updateStreak();
        }
      });

      // 加载关联问题
      QuestionService.getRelatedQuestions(id).then(related => {
        setRelatedQuestions(related);
      });
    }
  }, [id]);

  if (!question) {
    return <div className="loading">{t('common.loading')}</div>;
  }

  return (
    <div className="question-detail-page">
      <Link to="/" className="back-link">← {t('common.back')}</Link>

      <div className="card mt-md">
        <div className="question-meta">
          <span className={`tag tag-${question.difficulty}`}>
            {t(`questions.${question.difficulty}`)}
          </span>
          <span className="category">{question.category}</span>
        </div>

        <h2 className="question-text mt-md">{question.question}</h2>

        {question.options && question.options.length > 0 && (
          <div className="options mt-lg">
            <h4>{t('questions.options')}:</h4>
            <ul>
              {question.options.map((option, index) => (
                <li key={index}>{option}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="answer-section mt-lg">
          <button
            className="btn-primary"
            onClick={() => setShowAnswer(!showAnswer)}
          >
            {showAnswer ? t('questions.hideAnswer') : t('questions.showAnswer')}
          </button>

          {showAnswer && (
            <div className="answer-content mt-md">
              <h4>{t('questions.answer')}:</h4>
              <div className="answer-text">
                {question.answer.split('\n').map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>

              {relatedQuestions.length > 0 && (
                <div className="related-questions mt-lg">
                  <h4>{t('questions.relatedQuestions')}:</h4>
                  <ul className="related-list">
                    {relatedQuestions.map(rq => (
                      <li key={rq.id}>
                        <Link to={`/questions/${rq.id}`} className="related-link">
                          {rq.question}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {question.tags && question.tags.length > 0 && (
          <div className="tags mt-lg">
            {question.tags.map(tag => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
