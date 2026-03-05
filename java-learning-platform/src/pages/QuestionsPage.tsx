import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { useTranslation } from 'react-i18next';
import { QuestionService } from '../services/questionService';
import { QuestionCard } from '../components/QuestionCard';
import { QuestionFilter } from '../components/QuestionFilter';
import type { Difficulty } from '../types';

export function QuestionsPage() {
  const { t } = useTranslation();
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty | ''>('');

  const questions = useLiveQuery(
    () => QuestionService.filter(category || undefined, difficulty || undefined),
    [category, difficulty]
  );

  const categoryCounts = useLiveQuery(() => QuestionService.getCategoryCounts());

  const categories = useLiveQuery(() => QuestionService.getCategories());

  if (!questions) {
    return <div className="loading">{t('common.loading')}</div>;
  }

  return (
    <div className="questions-page">
      <div className="page-header">
        <h1>{t('questions.title')}</h1>
        <p className="text-muted">
          {t('questions.subtitle')}
        </p>
      </div>

      {categoryCounts && (
        <div className="category-summary mb-lg">
          <div className="flex gap-sm" style={{ flexWrap: 'wrap' }}>
            <button
              className={`tag ${!category ? 'active' : ''}`}
              onClick={() => setCategory('')}
              style={{ cursor: 'pointer', border: category ? 'none' : '2px solid var(--color-primary)' }}
            >
              {t('common.all')} ({Object.values(categoryCounts).reduce((a, b) => a + b, 0)})
            </button>
            {categories?.map(cat => (
              <button
                key={cat}
                className={`tag ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
                style={{
                  cursor: 'pointer',
                  border: category === cat ? '2px solid var(--color-primary)' : 'none'
                }}
              >
                {cat} ({categoryCounts[cat] || 0})
              </button>
            ))}
          </div>
        </div>
      )}

      <QuestionFilter
        categories={categories || []}
        selectedCategory={category}
        selectedDifficulty={difficulty}
        onCategoryChange={setCategory}
        onDifficultyChange={setDifficulty}
      />

      {questions.length === 0 ? (
        <div className="empty-state">
          <p>{t('questions.noQuestions')}</p>
          <button
            className="btn-outline mt-md"
            onClick={() => { setCategory(''); setDifficulty(''); }}
          >
            {t('questions.clearFilters')}
          </button>
        </div>
      ) : (
        <div className="grid grid-2 mt-lg">
          {questions.map(question => (
            <QuestionCard key={question.id} question={question} />
          ))}
        </div>
      )}
    </div>
  );
}
